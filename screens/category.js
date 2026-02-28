import { useNavigation } from "@react-navigation/core";
import React, { PropTypes, useEffect, useState } from "react";
import {
  ScrollView,
  Image,
  StyleSheet,
  Text,
  Alert,
  View,
  Dimensions,
} from "react-native";
import Header from "../components/Header";
import { useFonts } from "expo-font";
import { ListItem, Overlay } from "@rneui/themed";
import { Button } from "@rneui/base";

const CategoryListScreen = ({ route }) => {
  //declare navigation variable
  const navigation = useNavigation();

  //font declaration
  let [fontsLoaded] = useFonts({
    Body: require("../assets/fonts/Alkalami-Regular.ttf"),
    Heading: require("../assets/fonts/AveriaSerifLibre-Regular.ttf"),
  });

  //list category array
  const category = [
    {
      name: "Documents ",
      screen: "Document",
    },
    {
      name: "Personal Details",
      screen: "Personal",
    },
    {
      name: "Contact Details",
      screen: "Contact",
    },
    {
      name: "Service Details",
      screen: "Service",
    },
    {
      name: "Vehicle Details",
      screen: "Vehicle",
    },
    {
      name: "Owenrship Details",
      screen: "Vehicle",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.inputsContainer}>
        <Header backBtn={true} titleText="Details Category" />
        {category.map((l, i) => (
          <ListItem.Swipeable
            key={i}
            onPress={() =>
              navigation.navigate(l.screen, {
                driverid: route.params.paramKey,
              })
            }
            bottomDivider
            rightContent={
              <Button
                title="Details"
                icon={{ name: "star", color: "white" }}
                buttonStyle={{ minHeight: "100%", backgroundColor: "red" }}
              />
            }
          >
            <Image
              source={require("../assets/detail.png")}
              style={{
                width: 70,
                height: 70,
                borderRadius: 100,
                marginLeft: 10,
              }}
            ></Image>
            <ListItem.Content>
              <ListItem.Title style={styles.titleStyle}>
                {l.name}
              </ListItem.Title>
            </ListItem.Content>
          </ListItem.Swipeable>
        ))}
        <Button
          title="Change Verify Status"
          buttonStyle={{
            backgroundColor: "#35D2BF",
            borderColor: "transparent",
            borderWidth: 0,
            borderRadius: 30,
            paddingVertical: 20,
          }}
          containerStyle={{
            width: 500,
            marginHorizontal: 60,
            marginLeft: -20,
            marginBottom: 20,
          }}
          onPress={() =>
            navigation.navigate("Verify", {
              driverid: route.params.paramKey,
            })
          }
        />
      </ScrollView>
    </View>
  );
};

export default CategoryListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E1F4F2",
  },
  inputsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "lightgray",
  },
  titleStyle: {
    fontFamily: "Heading",
    fontSize: 18,
    marginTop: 10,
    marginBottom: 10,

    fontWeight: "200",
  },
});
