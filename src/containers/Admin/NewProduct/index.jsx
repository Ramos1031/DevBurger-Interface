import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Container, Form, InputGroup, Label, Input, LabelUpload, Select, ErrorMessage } from "./styles"
import { ImageIcon } from "@phosphor-icons/react"
import { SubmitButton } from "./styles"
import { useEffect, useState } from "react"
import { api } from "../../../services/api"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { ContainerCheckbox } from "../EditProduct/styles"

const schema = yup
    .object({
        name: yup.string().required('O nome é obrigatório'),
        price: yup.number().positive().required('O preço é obrigatório').typeError('O preço é obrigatório'),
        category: yup.object().required('A categoria é obrigatória'),
        offer: yup.boolean(),
        file: yup.mixed().test('required', 'A imagem é obrigatória', (value) => {
            return value && value.length > 0;
        }).test('fileSize', 'O arquivo é muito grande(max. 5mb)', (value) => {
            return value && value[0] && value[0].size <= 5000000;
        }).test('fileType', 'Tipo de arquivo não suportado', (value) => {
            return value && value[0] && ['image/jpeg', 'image/png'].includes(value[0].type);
        }),
    })


export function NewProduct() {
    const [fileName, setFileName] = useState(null);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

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
    });
    const onSubmit = async (data) => {
        const productFormData = new FormData();
        productFormData.append('name', data.name);
        productFormData.append('price', data.price * 100);
        productFormData.append('category_id', data.category.value);
        productFormData.append('file', data.file[0]);
        productFormData.append('offer', data.offer);

        await toast.promise(
            api.post('/products', productFormData),
            {
                pending: 'Adicionando produto...',
                success: 'Produto adicionado com sucesso!',
                error: 'Erro ao adicionar produto'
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
                    <Input type="text" {...register("name")} />
                    <ErrorMessage>{errors.name?.message}</ErrorMessage>
                </ InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input type="number" {...register("price")} />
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
                        render={({ field }) => (

                            <Select
                                {...field}
                                options={categories.map((category) => ({
                                    value: category.id,
                                    label: category.name,
                                }))}

                                placeholder="Selecione a categoria"
                                menuPortalTarget={document.body}
                            />
                        )}

                    />
                    <ErrorMessage>{errors.category?.message}</ErrorMessage>
                </InputGroup>
                <InputGroup>
                    <ContainerCheckbox>
                        <input type="checkbox"
                            {...register("offer")}
                        />

                        <Label>Produto em Oferta ?</Label>

                    </ContainerCheckbox>
                </InputGroup>

                <SubmitButton>Adicionar Produto</SubmitButton>

            </Form>
        </Container>
    );
};
