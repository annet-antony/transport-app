import { useNavigation } from "@react-navigation/core";
import React, { useEffect, useState, useCallback } from "react";
import {
  StatusBar,
  Linking,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
} from "react-native";
import firebase from "../firebase";
import { useFonts } from "expo-font";
import { DataTable, Button, ToggleButton } from "react-native-paper";
import Header from "../components/Header";

const ContactScreen = ({ route }) => {
  const navigation = useNavigation();
  const [email, setemail] = useState("");
  const [address, setaddress] = useState("");
  const [primaryNum, setprimaryNum] = useState("");
  const [secondaryNum, setsecondaryNum] = useState("");
  const [loading, setLoading] = useState(true);
  let [fontsLoaded] = useFonts({
    Body: require("../assets/fonts/Alkalami-Regular.ttf"),
    Heading: require("../assets/fonts/AveriaSerifLibre-Regular.ttf"),
  });

  async function loadFonts() {
    if (!fontsLoaded) {
      return null;
    }
  }

  //retrive contact details of drivers
  const retrieveStudents = () => {
    try {
      firebase
        .firestore()
        .collection("driver")
        .doc(route.params.driverid)
        .collection("contact")
        .doc(route.params.driverid)
        .get()
        .then(function (doc) {
          setemail(doc.data().email);
          setaddress(doc.data().homeaddress);
          setprimaryNum(doc.data().primaryNumber);
          setsecondaryNum(doc.data().secondNumber);
        })
        .catch((err) => {
          console.log("Error getting documents", err);
        });
    } catch (error) {
      alert("Something went wrong");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadFonts();
    retrieveStudents();
  }, []);
  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#00ff00"
        justifyContent="center"
        style={{ marginTop: 500 }}
      />
    );
  } else {
    return (
      <View style={styles.container}>
        <StatusBar hidden></StatusBar>
        <ScrollView>
          <Header backBtn={true} titleText="Documents" />
          <View style={{ alignItems: "center" }}>
            <Text
              style={{ fontSize: 23, padding: 10, fontFamily: "Heading" }}
            ></Text>
          </View>

          <DataTable style={{ marginTop: 20, marginLeft: 10 }}>
            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Email Address
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: "Heading",
                    color: "#22B09F",
                  }}
                >
                  {email}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Home Address
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: "Heading",
                    color: "#22B09F",
                  }}
                >
                  {address}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Primary Contact
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: "Heading",
                    color: "#22B09F",
                  }}
                >
                  {primaryNum}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Secondary Contact
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: "Heading",
                    color: "#22B09F",
                  }}
                >
                  {secondaryNum}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
          </DataTable>
        </ScrollView>
      </View>
    );
  }
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
});

export default ContactScreen;
