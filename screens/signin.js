import { useNavigation } from "@react-navigation/core";
import React, { useEffect, useState, useRef } from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import firebase from "../firebase";
import { useFonts } from "expo-font";
import AwesomeButton from "react-native-really-awesome-button";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { TextInput } from "react-native-paper";

const SignInscreen = () => {
  const navigation = useNavigation();
  const recaptchaVerifier = useRef(null);
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(false);
  const [txtemail, setEmail] = useState("");
  const [txtPassword, setPassword] = useState("");

  let [fontsLoaded] = useFonts({
    Body: require("../assets/fonts/Alkalami-Regular.ttf"),
    Heading: require("../assets/fonts/AveriaSerifLibre-Regular.ttf"),
  });

  async function loadFonts() {
    if (!fontsLoaded) {
      return null;
    }
  }
  const signIn = () => {
    let email = txtemail.toString().trim();
    firebase
      .auth()
      .signInWithEmailAndPassword(email, txtPassword)
      .then((userCredential) => {
        alert("Signed in as " + txtemail);
        navigation.navigate("Dashboard");
      })
      .catch((error) => {
        const errorMessage = error.message;
        alert(errorMessage);
      });
  };
  useEffect(() => {
    loadFonts();
  }, []);
  return (
    <View style={styles.container}>
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebase.app().options}
        androidHardwareAccelerationDisabled
        attemptInvisibleVerification={true}
      />
      <ImageBackground
        source={require("../assets/SignInScreen.png")}
        resizeMode="cover"
        style={styles.image}
      >
        <View style={{ flex: 1 }}>
          <KeyboardAwareScrollView>
            <View>
              <Text
                style={{
                  fontFamily: "Heading",
                  fontSize: 35,
                  marginTop: 520,
                  marginLeft: 15,
                  marginRight: 15,
                  textAlign: "center",
                  lineHeight: 35,
                  color: "white",
                }}
              ></Text>

              <TextInput
                placeholder="abcd@gmail.com"
                mode="outlined"
                label="Email"
                value={txtemail}
                onChangeText={(email) => setEmail(email)}
                style={styles.textbox}
              />
              <TextInput
                label="Password"
                value={txtPassword}
                onChangeText={(txtPassword) => setPassword(txtPassword)}
                mode="outlined"
                style={styles.textbox}
                secureTextEntry={true}
              />

              <View style={{ alignItems: "center" }}>
                <AwesomeButton
                  backgroundShadow="#67F3E3"
                  borderRadius={50}
                  width={250}
                  springRelease
                  textSize={18}
                  backgroundColor="#35D2BF"
                  backgroundProgress="#67F3E3"
                  onPress={signIn}
                  textFontFamily="Body"
                  raiseLevel={5}
                >
                  Next
                </AwesomeButton>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </View>
      </ImageBackground>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
  ImageStyle: {
    padding: 10,
    margin: 10,
    height: 25,
    width: 25,
    resizeMode: "stretch",
    alignItems: "flex-start",
    marginLeft: 10,
  },
  phoneContainer: {
    width: "85%",
    height: 50,
    marginLeft: 30,
    marginTop: 15,
    marginBottom: 40,
  },
  button: {
    marginTop: 50,
    width: "75%",
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  textInput: {
    paddingVertical: 0,
  },
  text: {
    color: "white",
    fontWeight: "600",
  },
  errorMsg: {
    paddingLeft: 10,
    paddingBottom: 10,
    marginLeft: 10,
    fontSize: 14,
    color: "red",
  },
  textbox: {
    marginLeft: 30,
    marginRight: 30,
    marginBottom: 20,
    borderRadius: 20,
    borderColor: "#22B09F",
  },
});
export default SignInscreen;
