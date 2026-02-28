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

const PersonalScreen = ({ route }) => {
  const navigation = useNavigation();
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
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

  const retrieveStudents = () => {
    try {
      firebase
        .firestore()
        .collection("driver")
        .doc(route.params.driverid)
        .collection("personal")
        .doc(route.params.driverid)
        .get()
        .then(function (doc) {
          setFname(doc.data().firstname);
          setLname(doc.data().lastname);
          setNic(doc.data().nic);
          setDob(doc.data().dob);
          setGender(doc.data().gender);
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
                  First Name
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
                  {fname}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Last Name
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
                  {lname}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  NIC Number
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
                  {nic}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Gender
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
                  {gender}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Date of Birth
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
                  {dob}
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

export default PersonalScreen;
