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

const DocumentScreen = ({ route }) => {
  const navigation = useNavigation();
  const [fNicUri, setfNicUri] = useState("");
  const [rNicUri, setrNicUri] = useState("");
  const [fLicenseUri, setfLicenseUri] = useState("");
  const [rLicenseUri, setrLicenseUri] = useState("");
  const [InsuranceUri, setInsuranceUri] = useState("");
  const [RevenueUri, setRevenueUri] = useState("");
  const [MedicalUri, setMedicalUri] = useState("");
  const [RegisterationUri, setRegisterationUri] = useState("");
  const [BillingUri, setBillingUri] = useState("");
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

  //retrieve document details
  const retrieveStudents = () => {
    try {
      firebase
        .firestore()
        .collection("driver")
        .doc(route.params.driverid)
        .collection("document")
        .doc(route.params.driverid)
        .get()
        .then(function (doc) {
          setfNicUri(doc.data().FnicURI);
          setrNicUri(doc.data().RnicURI);
          setfLicenseUri(doc.data().FlicenseURI);
          setrLicenseUri(doc.data().RLicenseURI);
          setInsuranceUri(doc.data().insuranceURI);
          setBillingUri(doc.data().billingURI);
          setMedicalUri(doc.data().medicalURI);
          setRegisterationUri(doc.data().registerURI);
          setRevenueUri(doc.data().revenueURI);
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
                  National Identity Card
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(fNicUri)}
                >
                  Front NIC Card
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  License
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(fLicenseUri)}
                >
                  Front License
                </Text>
              </DataTable.Cell>
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(fLicenseUri)}
                >
                  Rear License
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Insurance Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(InsuranceUri)}
                >
                  Insurance Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Medical Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(MedicalUri)}
                >
                  Medical Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Billing Proof
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(BillingUri)}
                >
                  Billing Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Vehicle Registeration Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(RegisterationUri)}
                >
                  Vehicle Registeration Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Vehicle Maintenance Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(RegisterationUri)}
                >
                  Maintenance Certificate
                </Text>
              </DataTable.Cell>
            </DataTable.Row>

            <DataTable.Row style={{ borderBottomWidth: 0, marginTop: 15 }}>
              <DataTable.Cell>
                <Text style={{ fontSize: 16, fontFamily: "Heading" }}>
                  Revenue License
                </Text>
              </DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row
              style={{ borderBottomWidth: 0, marginVertical: -15 }}
            >
              <DataTable.Cell>
                <Text
                  style={{ fontSize: 16, fontFamily: "Heading", color: "blue" }}
                  onPress={() => Linking.openURL(RevenueUri)}
                >
                  Revenue License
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

export default DocumentScreen;
