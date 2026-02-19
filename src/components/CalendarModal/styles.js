import styled from "styled-components";

export const Container = styled.View`   
flex:1;
	justify-content: center;
    background-color: rgba(34, 34, 34, 0.5);
`;

export const ButtonFilterText = styled.Text`
	font-size: 16px;
    width:90%;
    text-align: center;
	color: #fff;
`;

export const ButtonFilter = styled.TouchableOpacity`
    background-color: #4900c2;
    border-radius: 8px;
    padding: 10px 20px;
    align-self: center;
    margin-top: 20px;
    width:90%;
`;
export const ModalContent = styled.View`
flex:2;
	font-size: 16px;
    padding: 20px;
	background-color: #fff;
    justify-content: center;
`;