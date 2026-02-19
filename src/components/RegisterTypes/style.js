import styled from "styled-components";
export const RegisterContainer = styled.View`
    flex-direction: row;
    justify-content: space-between;
    width: 90%;
    margin: 10px 0;
    padding: 10px 0;
`
export const RegisterTypeButton = styled.TouchableOpacity`
background-color: ${props => props.checked ? "#969CB2" : "#fff"};
border: 1px solid #969CB2;
width: 48%;
border-radius: 5px;
align-items: center;
border-width: ${props => props.checked ? "1px" : "0px"};
justify-content: center;
padding: 10px 0;
height:60px;
flex-direction: row;
`
export const RegisterLabel = styled.Text`
font-size: 14px;
margin:5px 0 0 0;`