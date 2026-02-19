import styled from "styled-components";


export const Container = styled.View`
flex:1;
justify-content:center;
align-items:center;
background-color:#121212;
`;

export const Title = styled.Text`
color: ${(props) => props.cor ? "#fff" :  props.cor};
font-size:25px;
`
export const Nome =  styled.Text`
color: #fff;
font-size:20px
`