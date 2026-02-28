import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  createBottomTabNavigator,
  useBottomTabBarHeight,
} from "@react-navigation/bottom-tabs";
import LottieView from "lottie-react-native";
const Tabs = createBottomTabNavigator();

const NavigationBar = () => {
  const Home = () => {
    return (
      <View
        style={{ flex: 1, backgroundColor: "skyblue", alignItems: "center" }}
      ></View>
    );
  };

  const Notification = () => {
    return (
      <View
        style={{ flex: 1, backgroundColor: "tomato", alignItems: "center" }}
      ></View>
    );
  };

  const Message = () => {
    return (
      <View
        style={{ flex: 1, backgroundColor: "green", alignItems: "center" }}
      ></View>
    );
  };

  const Profile = () => {
    return (
      <View
        style={{ flex: 1, backgroundColor: "grey", alignItems: "center" }}
      ></View>
    );
  };
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: { position: "relative" },
        tabBarIcon: ({ focused, color, size }) => {
          let filePath;

          switch (route.name) {
            case "Home":
              filePath = require("../assets/Lottie/home.json");
              size = 900;
              color = "green";
              break;
            case "Notification":
              filePath = require("../assets/Lottie/notification.json");
              size = 900;
              break;
            case "Message":
              filePath = require("../assets/Lottie/mes.json");
              size = 900;
              break;
            case "Profile":
              filePath = require("../assets/Lottie/profile.json");
              size = 900;
              break;
            default:
              iconName = focused
                ? "ios-information-circle"
                : "ios-information-circle-outline";
          }
          //return <Ionicons name={iconName} size={size} color={color} />;
          return (
            <LottieView source={filePath} autoPlay={focused} size={size} />
          );
        },
      })}
    >
      <Tabs.Screen name="Home" component={Home} />
      <Tabs.Screen name="Notification" component={Notification} />
      <Tabs.Screen name="Message" component={Message} />
      <Tabs.Screen name="Profile" component={Profile} />
    </Tabs.Navigator>
  );
};
export default NavigationBar;
