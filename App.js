import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignInscreen from "./screens/signin";
import AdminDashboard from "./screens/dashboard";
import DriverListScreen from "./screens/driverlist";
import CategoryListScreen from "./screens/category";
import DocumentScreen from "./screens/document";
import PersonalScreen from "./screens/personal";
import ContactScreen from "./screens/contact";
import VehicleScreen from "./screens/vehicle";
import ServiceScreen from "./screens/service";
import VerifyScreen from "./screens/verify";
const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          options={{ headerShown: false }}
          name="SignIn"
          component={SignInscreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Dashboard"
          component={AdminDashboard}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="DriverList"
          component={DriverListScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Category"
          component={CategoryListScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Document"
          component={DocumentScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Personal"
          component={PersonalScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Contact"
          component={ContactScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Vehicle"
          component={VehicleScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Service"
          component={ServiceScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Verify"
          component={VerifyScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
