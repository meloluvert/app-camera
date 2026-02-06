import React, { useEffect } from 'react';
import { ceateDrawerNavigator, createDrawerNavigator } from "@react-navigation/drawer"
import Home from '../pages/Home';
import Sobre from '../pages/Sobre';
import Contato from '../pages/Contato';

import StackRoutes from "./stackRoutes"
import CustomDrawer from '../components/CustomDrawer';
const Drawer = createDrawerNavigator()

export default function Routes() {


    return (
        <Drawer.Navigator

            drawerContent={CustomDrawer}
            screenOptions={
                {
                    headerShown: false,
                    drawerActiveBackgroundColor: "#000044   ",
                    drawerActiveTintColor: "#fff",
                    drawerInactiveBackgroundColor: "#eee",
                    drawerInactiveTintColor: "#333",
                    drawerItemStyle:{
                        borderRadius:3
                    }

                }
            }>
            <Drawer.Screen

                name={"Home"}
                component={StackRoutes}

            />
            <Drawer.Screen

                name={"Sobre"}
                component={Sobre}

            />
            <Drawer.Screen

                name={"Conatto"}
                component={Contato}

            />
        </Drawer.Navigator>
    )
}