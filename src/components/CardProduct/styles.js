import styled from "styled-components";

export const Container = styled.div`
display: flex;
flex-direction: column;
align-items: center;
gap: 40px;
padding: 20px;
border: 8px;
background-color: #ffffff;
border-radius: 20px;
position: relative;
cursor: grab;


box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.35);

div {
    width: 100%;
    height: 130px;  
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-radius: 16px;
    gap: -10px;
    p {
        font-size: 18px;
        color: #ff8c05;
        font-weight: 700;
        margin-top: 30px;
    }

    strong {
        font-size: 22px;
        color: #363636;
        font-weight: 800;
        line-height: 20px;
    }
  }
`;
export const CardImage = styled.img`
height: 100px;
position: absolute;
top: -50px;
`;

