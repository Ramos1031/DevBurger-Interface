import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Container, Form, InputGroup, Label, Input, LabelUpload, Select, ErrorMessage, ContainerCheckbox } from "./styles"
import { ImageIcon } from "@phosphor-icons/react"
import { SubmitButton } from "./styles"
import { useEffect, useState } from "react"
import { api } from "../../../services/api"
import { toast } from "react-toastify"
import { useLocation, useNavigate } from "react-router-dom"

const schema = yup
    .object({
        name: yup.string().required('O nome é obrigatório'),
        price: yup.number().positive().required('O preço é obrigatório').typeError('O preço é obrigatório'),
        category: yup.object().required('A categoria é obrigatória'),
        offer: yup.boolean(),

    });


export function EditProduct() {
    const [fileName, setFileName] = useState(null);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    const { state: { product } } = useLocation();

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get('/categories');

            setCategories(data);

        }
        loadCategories();

    }, []);
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = async (data) => {
        const productFormData = new FormData();
        productFormData.append('name', data.name);
        productFormData.append('price', data.price * 100);
        productFormData.append('category_id', data.category.value);
        productFormData.append('file', data.file[0]);
        productFormData.append('offer', data.offer);

        await toast.promise(
            api.put(`/products/${product.id}`, productFormData),
            {
                pending: 'Atualizando produto...',
                success: 'Produto atualizado com sucesso!',
                error: 'Erro ao atualizar produto'
            }
        );
        setTimeout(() => {
            navigate('/admin/produtos');
        }, 2000);
    };
    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>

                    <Label>Nome</Label>
                    <Input type="text" {...register("name")} defaultValue={product.name} />
                    <ErrorMessage>{errors.name?.message}</ErrorMessage>
                </ InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input type="number" {...register("price")}
                        defaultValue={product.price / 100} />
                    <ErrorMessage>{errors.price?.message}</ErrorMessage>
                </ InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <ImageIcon />
                        <input
                            type="file"
                            accept="image/png, image/jpeg"
                            {...register("file", {
                                onChange: (e) => {
                                    setFileName(e.target.files[0]?.name)
                                },
                            })}
                        />
                        {fileName ? fileName : "Selecione uma imagem"}
                        <ErrorMessage>{errors.file?.message}</ErrorMessage>
                    </LabelUpload>
                </ InputGroup>

                <InputGroup>
                    <Label>Categoria</Label>
                    <Controller
                        name="category"
                        control={control}
                        defaultValue={product.category}
                        render={({ field }) => (

                            <Select
                                {...field}
                                options={categories.map((category) => ({
                                    value: category.id,
                                    label: category.name,
                                }))}

                                placeholder="Selecione a categoria"
                                menuPortalTarget={document.body}
                                defaultValue={product.category}
                            />
                        )}

                    />
                    <ErrorMessage>{errors.category?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <ContainerCheckbox>
                        <input type="checkbox"
                            {...register("offer")}
                            defaultChecked={product.offer} />

                        <Label>Produto em Oferta ?</Label>

                    </ContainerCheckbox>
                </InputGroup>

                <SubmitButton>Editar Produto</SubmitButton>

            </Form>
        </Container>
    );
}
