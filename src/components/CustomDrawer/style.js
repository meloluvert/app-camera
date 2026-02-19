import styled from 'styled-components';

export const Container = styled.View`
    flex: 1;
`;

export const DrawerHeader = styled.View`
    align-items: center;
    padding: 20px 0;
    background-color: #f0f4ff;
`;

export const LogoImage = styled.Image`
    width: 100px;
    height: 100px;
    margin-bottom: 15px;
    resize-mode: contain;
`;

export const WelcomeText = styled.Text`
    font-size: 16px;
    color: #666;
    margin-bottom: 5px;
`;

export const UserName = styled.Text`
    font-size: 20px;
    font-weight: bold;
    color: #121212;
`;

export const Divider = styled.View`
    height: 1px;
    background-color: #ccc;
    margin: 10px 0;
`;