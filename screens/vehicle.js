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

const VehicleScreen = ({ route }) => {
  const navigation = useNavigation();
  const [fvehicle, setfvehicle] = useState("");
  const [rvehicle, setrvehicle] = useState("");
  const [ivehicle, setivehicle] = useState("");
  const [seat, setseat] = useState("");
  const [category, setcategory] = useState("");
  const [number, setnumber] = useState("");
  const [model, setmodel] = useState("");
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
        .collection("vehicle")
        .doc(route.params.driverid)
        .get()
        .then(function (doc) {
          setfvehicle(doc.data().FvehicleURI);
          setrvehicle(doc.data().IvehicleURI);
          setivehicle(doc.data().RvehicleURI);
          setseat(doc.data().seat);
          setmodel(doc.data().vehicleModel);
          setcategory(doc.data().vehicleCategory);
          setnumber(doc.data().vehicleNumber);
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
                  Vehicle Images
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(fvehicle)}
                >
                  Front Side Image
                </Text>
              </DataTable.Cell>
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(rvehicle)}
                >
                  Rear Side Image
                </Text>
              </DataTable.Cell>
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(ivehicle)}
                >
                  Inner Side Image
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Seat Capacity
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
                  {seat}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Model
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
                  {model}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Vehicle Number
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
                  {number}
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Category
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

export default VehicleScreen;
