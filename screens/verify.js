import React, { useEffect, useState, useRef } from "react";
import {
  ImageBackground,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  View,
  Platform,
} from "react-native";
import Header from "../components/Header";
import { useFonts } from "expo-font";
import firebase from "../firebase";
import ModalSelector from "react-native-modal-selector";
import { Fumi } from "react-native-textinput-effects";
import { FontAwesome } from "@expo/vector-icons";
import { Button } from "@rneui/base";
import * as DocumentPicker from "expo-document-picker";

const VerifyScreen = ({ route }) => {
  let index = 0;
  const status = [
    { key: index++, section: true, label: "Filter Drivers" },
    { key: index++, label: "Verified" },
    { key: index++, label: "Not Verified" },
    { key: index++, label: "Pending" },
  ];
  const [statusValue, setStatus] = useState("Change Status");
  const [review, setReview] = useState("Optional");
  const [documentUri, setdocumentUri] = useState("");
  const [documentName, setdocumentName] = useState("");
  const [documentbuttonname, setdocumentButtonName] = useState(
    "Upload Verification Document"
  );

  const verificationUpdate = async () => {
    try {
      firebase
        .firestore()
        .collection("driver")
        .doc(route.params.driverid)
        .collection("personal")
        .doc(route.params.driverid)
        .set(
          {
            status: statusValue,
            review: review,
          },
          { merge: true }
        )
        .then(() => {
          alert("Successfully updated");
        })
        .catch((err) => {
          console.log("Error getting documents", err);
        });
    } catch (error) {
      alert("Something went wrong");
    }
  };
  const pickDocument = async () => {
    try {
      var Document = await DocumentPicker.getDocumentAsync({});
      setdocumentName(Document.name);
      setdocumentUri(Document.uri);
      setdocumentButtonName(Document.name);
    } catch (err) {
      alert("Unknown Error: " + JSON.stringify(err));
      throw err;
    }
  };
  let [fontsLoaded] = useFonts({
    Body: require("../assets/fonts/Alkalami-Regular.ttf"),
    Heading: require("../assets/fonts/AveriaSerifLibre-Regular.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <ScrollView>
        <Header backBtn={true} titleText="Verification Update" />
        <SafeAreaView style={{ minHeight: 800, padding: 20 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.subHeading}>Change Status Here</Text>
            <Image
              source={require("../assets/requestconfirm.jpg")}
              style={styles.image}
            ></Image>
            <ModalSelector
              data={status}
              initValue={statusValue}
              onChange={(option) => {
                setStatus(option.label);
              }}
              style={{
                backgroundColor: "#22B09F",
                width: 360,
                marginBottom: 0,
                marginLeft: 10,
                marginRight: 10,
              }}
              selectTextStyle={{ color: "#FFFFFF" }}
              cancelTextStyle={{ color: "#FF0000" }}
            ></ModalSelector>

            <Button
              title={documentbuttonname}
              icon={{
                type: "font-awesome",
                name: "upload",
                size: 15,
                color: "white",
              }}
              iconContainerStyle={{ marginRight: 10 }}
              titleStyle={{ fontWeight: "700" }}
              buttonStyle={{
                backgroundColor: "#22B09F",
                borderColor: "transparent",
                borderWidth: 0,
              }}
              containerStyle={{
                width: 360,
                marginHorizontal: 60,
                marginVertical: 10,
                marginLeft: 10,
              }}
              onPress={pickDocument}
            />
            <Fumi
              label={"Review (Optional)"}
              iconClass={FontAwesome}
              iconName={"university"}
              iconColor={"#22B09F"}
              iconSize={20}
              iconWidth={50}
              inputPadding={50}
              value={review}
              onChangeText={(review) => setReview(review)}
              style={{
                marginLeft: 10,
                marginRight: 5,
                marginTop: 10,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: "green",
                paddingVertical: -20,
                paddingLeft: 0,
              }}
            />

            <Button
              title="Confirm Changes"
              buttonStyle={{
                backgroundColor: "#35D2BF",
                borderColor: "transparent",
                borderWidth: 0,
                paddingVertical: 20,
              }}
              containerStyle={{
                width: 500,
                marginLeft: -70,
                marginTop: 30,
              }}
              onPress={verificationUpdate}
            />
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  subHeading: {
    fontFamily: "Heading",
    fontSize: 25,
    marginTop: 40,
    marginLeft: 15,
    marginRight: 15,
    textAlign: "center",
    lineHeight: 35,
    color: "black",
  },
  image: {
    width: 300,
    height: 300,
    marginLeft: 30,
    marginBottom: 30,
  },
});

export default VerifyScreen;
