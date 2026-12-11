import { FontAwesome } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { colors } from "../constants/theme";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: colors.rojo },
        headerTintColor: "white",
        headerTitleStyle: { fontWeight: "bold" },
        drawerActiveTintColor: colors.rojo,
      }}
    >

      <Drawer.Screen
        name="index"
        options={{ headerShown: false, swipeEnabled: false, drawerItemStyle: { display: "none" } }}
      />

      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: "Inicio",
          title: "INICIO",
          drawerIcon: () => <FontAwesome name="home" size={24} color={colors.rojo} />,
        }}
      />

      <Drawer.Screen
        name="nosotros"
        options={{
          drawerLabel: "Nosotros",
          title: "NOSOTROS",
          drawerIcon: () => <FontAwesome name="users" size={24} color={colors.azul} />,
        }}
      />

      <Drawer.Screen
        name="productos"
        options={{
          drawerLabel: "Productos",
          title: "PRODUCTOS",
          drawerIcon: () => <FontAwesome name="cutlery" size={24} color={colors.rojo} />,
        }}
      />

      <Drawer.Screen
        name="contactos"
        options={{
          drawerLabel: "Contactos",
          title: "CONTACTOS",
          drawerIcon: () => <FontAwesome name="envelope" size={24} color={colors.plomo} />,
        }}
      />

      <Drawer.Screen
        name="login"
        options={{
          drawerLabel: "Login",
          title: "LOGIN",
          drawerIcon: () => <FontAwesome name="sign-in" size={24} color={colors.rojo} />,
        }}
      />

      <Drawer.Screen
        name="signup"
        options={{ drawerLabel: "Registro", title: "REGISTRO", drawerItemStyle: { display: "none" } }}
      />

    </Drawer>
  );
}
