import React, { Component } from 'react';
import { StyleSheet, View } from 'react-native';
import { FloatingAction } from "react-native-floating-action";
import { useNavigation } from '@react-navigation/core'

const FloatingMenu = (props) => {
  const navigation =useNavigation();
 
    const actions = [
        {
         buttonSize: 45,
         color : "rgba(231,76,60,1)",
          name: "bt_accessibility",
          position: 2,
          icon: require("../assets/icons/notification.png"),
        },
        {
          buttonSize: 45, 
          color : "rgba(231,76,60,1)",
          name: "bt_language",
          position: 1,
          icon: require("../assets/icons/account.png"),
        },
        {
          color : "rgba(231,76,60,1)",
          buttonSize: 45,
          icon: require("../assets/icons/chat.png"),
          name: "bt_room",
          position: 3,
          
        },
        {
            color : "rgba(231,76,60,1)",
            buttonSize: 45,
            icon: require("../assets/icons/home.png"),
            name: "bt_videocam",
            position: 4
        }
      ];

      const navigationScreens  = (name) => { 
      if (name == 'bt_room'){
        navigation.navigate('Chat')
      }
      }
    return(
   
    <FloatingAction 
    actions={actions}
    onPressItem={name => {navigationScreens(name)}}
    color = {'#22B09F'}
    iconWidth={30}
    iconHeight={30}
    buttonSize={70}
    distanceToEdge={{vertical:0, horizontal:20}}
    position={'right'}    
    />
    );
}
export default FloatingMenu;
const styles = StyleSheet.create({
    
}
);
