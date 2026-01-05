import { ShoppingCartIcon, UserCircleIcon } from "@phosphor-icons/react";
import { useNavigate, useResolvedPath } from "react-router-dom";
import { useUser } from "../../hooks/UseContext";

import {
    Container,
    Navigation,
    HeaderLink,
    LinkContainer,
    Logout,
    Options,
    Profile,
    Content
} from "./styles";


export function Header() {
    const navigate = useNavigate();
    const { logout, userInfo } = useUser();

    const { pathname } = useResolvedPath();

    function logoutUser() {

        logout();
        navigate("/login");
    }
    return (
        <Container>
            <Content>
                <Navigation>
                    <div>
                        <HeaderLink to="/" $isActive={pathname === "/"}>
                            Home
                        </HeaderLink>
                        <hr></hr>
                        <HeaderLink to="/cardapio" $isActive={pathname === "/cardapio"}>
                            Cardápio
                        </HeaderLink>

                    </div>
                </Navigation>
                <Options>
                    <Profile>
                        <UserCircleIcon size={32} color="#fff" />
                        <div>
                            <p>Olá, <span>{userInfo.name}</span></p>
                            <Logout onClick={logoutUser}>Sair</Logout>
                        </div>
                    </Profile>
                    <LinkContainer>
                        <ShoppingCartIcon size={32} color="white" />
                        <HeaderLink to="/carrinho">Carrinho</HeaderLink>
                    </LinkContainer>
                </Options>

            </Content>
        </Container>
    );
}