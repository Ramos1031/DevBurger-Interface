import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import * as yup from "yup";
import { Button } from '../../components/Button';
import Logo from '../../assets/logo.svg';
import { api } from '../../services/api';
import { useNavigate } from "react-router-dom";
import { useUser } from "../../hooks/UseContext";

import {
    Container,
    Form,
    InputContainer,
    LeftContainer,
    RightContainer,
    Title,
    Link
} from "./styles";

export function Login() {
    const navigate = useNavigate();
    const { putUserData } = useUser();
    const schema = yup
        .object({
            email: yup.string().email('Digite um e-mail válido').required('O e-mail é obrigatório'),
            password: yup.string().min(6, 'A senha tem que ter pelo menos 6 caracteres').required('A senha é obrigatória'),
        })
        .required();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });


    const onSubmit = async (data) => {
        try {
            const { data: userData } = await toast.promise(
                api.post('/session', {
                    email: data.email,
                    password: data.password
                }),
                {
                    pending: 'Verificando seus dados...🧐',
                    success: {
                        render() {
                            setTimeout(() => {
                                if (userData?.admin) {
                                    navigate('/admin/pedidos');
                                } else {
                                    navigate('/');
                                }

                            }, 2000);
                            return 'Login realizado com sucesso!😃';
                        },
                    },
                    error: 'Erro ao realizar o login, verifique seus dados!🥴',
                }
            );

            putUserData(userData);


        } catch (error) {
            console.error("Erro inesperado:", error);
            toast.error('Ocorreu um erro inesperado!🥴');
        }
    };

    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo-devburger" />
            </LeftContainer>
            <RightContainer>
                <Title>
                    Olá, seja bem vindo ao <span>Dev Burguer!</span>
                    <br />
                    Acesse com seu <span>Login e senha.</span>
                </Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label>E-mail</label>
                        <input type="email" {...register("email")} />
                        <p>{errors?.email?.message}</p>

                    </InputContainer>
                    <InputContainer>
                        <label>Senha</label>
                        <input type="password" {...register("password")} />
                        <p>{errors?.password?.message}</p>
                    </InputContainer>

                    <Button type="submit">Entrar</Button>
                </Form>
                <p>
                    Não possui conta? <Link to="/cadastro">Clique aqui.</Link>
                </p>

            </RightContainer>
        </Container>
    );
}

