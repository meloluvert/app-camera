import styled from "styled-components";

export const Container = styled.SafeAreaView`
    flex: 1;
    background-color: #f0f4ff;
    padding-left:20px;
padding-right:20px;
`;

export const Message = styled.Text`
    font-size: 18px;
    color: #666;
    text-align: center;
    margin-top: 30px;
`;

export const Nome = styled.Text`
    font-size: 32px;
    font-weight: bold;
    color: #121212;
    text-align: center;
    margin-bottom: 40px;
`;

export const Button = styled.TouchableOpacity`
    background-color: #4700c3;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 20px;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
`;

export const ButtonText = styled.Text`
    color: #fff;
    font-size: 18px;
    font-weight: bold;
`;

export const LogoutButton = styled.TouchableOpacity`
    background-color: #e74c3c;
    border-radius: 8px;
    padding: 16px;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
`;

export const LogoutButtonText = styled.Text`
    color: #fff;
    font-size: 18px;
    font-weight: bold;
`;