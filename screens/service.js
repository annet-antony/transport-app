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

const ServiceScreen = ({ route }) => {
  const navigation = useNavigation();
  const [eMobile, seteMobile] = useState("");
  const [eName, seteName] = useState("");
  const [eVehicle, seteVehicle] = useState("");
  const [endArea, setendArea] = useState("");
  const [endingTime, setendingTime] = useState("");
  const [category, setcategory] = useState("");
  const [name, setname] = useState("");
  const [startArea, setstartArea] = useState("");
  const [startTime, setstartTime] = useState("");
  const [city, setcity] = useState("");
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
        .collection("service")
        .doc(route.params.driverid)
        .get()
        .then(function (doc) {
          seteMobile(doc.data().emergencyMobile);
          seteName(doc.data().emergencyName);
          seteVehicle(doc.data().emergencyVehicle);
          setendArea(doc.data().endArea);
          setendingTime(doc.data().endingTime);
          setcategory(doc.data().serviceCategory);
          setname(doc.data().serviceName);
          setstartArea(doc.data().startArea);
          setstartTime(doc.data().startTime);
          setcity(doc.data().workingCity);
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
          <Header backBtn={true} titleText="Vehicle Details" />
          <View style={{ alignItems: "center" }}>
            <Text
              style={{ fontSize: 23, padding: 10, fontFamily: "Heading" }}
            ></Text>
          </View>

          <DataTable style={{ marginTop: 20, marginLeft: 10 }}>
            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Service Name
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
                  {name}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Working City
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
                  {city}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Service Category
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
                  {category}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Service Start Time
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
                  {startTime}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Service Start Area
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
                  {startArea}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Service End Time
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
                  {endingTime}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Service End Area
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
                  {endArea}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Emergency vehicle number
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
                  {eVehicle}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Emergency Contact Name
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
                  {eName}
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

export default ServiceScreen;
