import React, { useContext } from "react";
import AuthRoutes from "./authRoutes";
import AppRoutes from "./app.routes";

import { View, ActivityIndicator } from "react-native";
import { AuthContext } from "../contexts/auth";

export default function Routes() {
    const { signed, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: "white" }}>
                <ActivityIndicator size="large" color="#000" />
            </View>
        )
    }

    return (
        signed ? <AppRoutes /> : <AuthRoutes />
    )
}