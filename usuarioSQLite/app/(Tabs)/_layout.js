import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="alta"
                options={{
                    title: "Formulario",
                    tabBarIcon: ({ size }) => (
                        <Ionicons name="person" size={size} color="red" />
                    ),
                }}
            />
            <Tabs.Screen
                name="consulta"
                options={{
                    title: "Listado usuarios",
                    tabBarIcon: ({ size }) => (
                        <Ionicons name="search" size={size} color="green" />
                    ),
                }}
            />
            <Tabs.Screen
                name="index"
                options={{
                    href: null,
                }}
            />
        </Tabs>
    );
}
