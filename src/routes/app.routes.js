import { createDrawerNavigator } from '@react-navigation/drawer';

import React from "react";
import Home from "../pages/Home";
import New from '../pages/New';
import Profile from '../pages/Profile';
import CustomDrawer from '../components/CustomDrawer';
const AppDrawer = createDrawerNavigator();


export default function AppRoutes() {
    return (
        <AppDrawer.Navigator 
        
        drawerContent={(props) => <CustomDrawer {...props}/>}
        screenOptions={{
            headerShown: false,
            drawerStyle: {
                backgroundColor: '#f0f4ff',
                paddingTop: 20,
            },
            drawerActiveTintColor: '#fff',
            drawerInactiveTintColor: '#555',    
            drawerActiveBackgroundColor:'#4700c3'
        }}>
            <AppDrawer.Screen name="Home" component={Home} />
            <AppDrawer.Screen name="Registrar" component={New} />
            <AppDrawer.Screen name="Perfil" component={Profile} />
        </AppDrawer.Navigator>
    )
}