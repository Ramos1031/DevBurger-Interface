import styled from 'styled-components';
import BannerHome from '../../assets/banner-home.svg';
import Background from "../../assets/background.svg";


export const Banner = styled.div`
background: url('${BannerHome}');
background-size: cover;
background-position: center;
height: 480px;

h1{
    font-family: 'Road Rage', sans-serif;
    color: #f4f4f4;
    font-size: 80px;
    position: absolute;
    right: 20%;
    top: 10%;
}
`;

export const Container = styled.section`
background: linear-gradient(
    rgba(255, 255, 255, 0.5),
    rgba(255, 255, 255, 0.5)
),
     url('${Background}');
     
        .react-multiple-carousel__arrow--left{
     left: 2px;
     top: 2px;
       } 
     
        .react-multiple-carousel__arrow--right{
     right: 42px;
     top: 2px;
       } 

`;



