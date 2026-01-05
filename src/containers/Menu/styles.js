import styled from "styled-components";
import BannerMenu from '../../assets/banner-menu.svg';
import Background from "../../assets/background.svg";
import { Link } from "react-router-dom";

export const Container = styled.section`

background: linear-gradient(
    rgba(255, 255, 255, 0.5),
    rgba(255, 255, 255, 0.5)
),
     url('${Background}');

width: 100%;
min-height: 100vh;
background-color: #f0f0f0;

h1 {
    font-family: 'Road Rage', sans-serif;   
    font-size: 80px;
    line-height:  65px;
    color: white;
    position: absolute;
    right: 20%;
    top: 30%;
}

span {
    display: block;
    font-size: 13px; 
    color: white;  
}

`;


export const Banner = styled.div`
display: flex;
justify-content: center;
align-items: center;
height: 480px;
width: 100%;
background: url('${BannerMenu}') no-repeat;
background-color: mainBlack;
background-size: cover;
background-position: center;
position: relative;


`;
export const CategoryMenu = styled.div`
display: flex;
gap: 50px;
justify-content: center;
margin-top: 30px;
`;

export const CategoryButton = styled(Link)`
text-decoration: none;
cursor: pointer;
background: none;
color: ${props => props.$isActiveCategory ? '${(props) => props.theme.purple}' : '#100dd4ff'};
font-size: 24px;
font-weight: 500;
padding-bottom: 5px;
line-height: 20px;
border: none;
border-bottom: ${(props) => props.$isActiveCategory && `3px solid ${(props) => props.theme.purple}`};



`;

export const ProductsContainer = styled.div`
   
display: grid;
grid-template-columns: repeat(3, 1fr);
padding: 40px;
gap: 60px;
justify-content: center;
max-width: 1280px;
margin: 50px auto;

`;



