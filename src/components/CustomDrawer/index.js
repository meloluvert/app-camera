import React, { useContext } from 'react';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Container, DrawerHeader, LogoImage, WelcomeText, UserName, Divider } from './style';
import { AuthContext } from '../../contexts/auth';

export default function CustomDrawer(props) {
    const { user } = useContext(AuthContext);

    return (
        <DrawerContentScrollView {...props}>
            <Container>
                <DrawerHeader>
                    <LogoImage source={require('../../assets/Logo.png')} />
                    <WelcomeText>Bem-vindo,</WelcomeText>
                    <UserName>{user?.name}</UserName>
                </DrawerHeader>
                <Divider />
            </Container>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    )
}