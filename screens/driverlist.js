import { useNavigation } from "@react-navigation/core";
import React, { PropTypes, useEffect, useState, useCallback } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  ActivityIndicator,
  Image,
  View,
  RefreshControl,
} from "react-native";
import firebase from "../firebase";
import Header from "../components/Header";
import { useFonts } from "expo-font";
import MySearchbar from "../components/searchBar";
import { Button } from "@rneui/base";
import { ListItem, Text } from "@rneui/themed";
import * as Notifications from "expo-notifications";
import moment from "moment";
import ModalSelector from "react-native-modal-selector";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const DriverListScreen = () => {
  const [statusValue, setSchool] = useState("Filter Status");
  const navigation = useNavigation();
  let index = 0;
  const [expoPushToken, setExpoPushToken] = useState("");
  const [parentID, setParentID] = useState("");
  const [FullData, setFullData] = useState([]);

  let [fontsLoaded] = useFonts({
    Body: require("../assets/fonts/Alkalami-Regular.ttf"),
    Heading: require("../assets/fonts/AveriaSerifLibre-Regular.ttf"),
  });
  const status = [
    { key: index++, section: true, label: "Filter Drivers" },
    { key: index++, label: "Verified" },
    { key: index++, label: "Not Verified" },
    { key: index++, label: "Pending" },
    { key: index++, label: "View All" },
  ];

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  async function loadFonts() {
    if (!fontsLoaded) {
      return null;
    }
  }

  //filter drivers method
  /* const filterDrivers = (label) => {
    let status = {
      Status: label,
    };
    AsyncStorage.setItem("Status", JSON.stringify(status));
  };

  //reload list after filter
  const onRefresh = useCallback(async () => {
    let statusData = await AsyncStorage.getItem("Status");
    let parsedStatus = JSON.parse(statusData);

    while (FullData.length > 0) {
      FullData.pop();
    }
    setRefreshing(true);
    if (parsedStatus.Status == "View All") {
      retrieveDrivers();
    } else {
      firebase
        .firestore()
        .collection("driver")
        .get()
        .then((snapshot) => {
          if (snapshot.empty) {
            console.log("Empty");
            return;
          }
          snapshot.forEach((doc) => {
            firebase
              .firestore()
              .collection("driver")
              .doc(doc.id)
              .collection("personal")
              .where("status", "==", parsedStatus.Status)
              .get()
              .then((snapshot) => {
                if (snapshot.empty) {
                  alert("Nothing To Show");
                  return;
                }
                snapshot.forEach((doc) => {
                  FullData.push({
                    id: doc.id,
                    firstName: doc.data().firstname,
                    lastName: doc.data().lastname,
                    status: doc.data().status,
                  });
                });
                setTimeout(() => {
                  setLoading(false);
                  setRefreshing(false);
                }, 1000);
              })
              .catch((err) => {
                console.log("Error getting documents", err);
              });
          });
        })
        .catch((err) => {
          console.log("Error getting documents", err);
        });
    }
  }, []);*/

  async function sendPushNotification(id) {
    try {
      firebase
        .firestore()
        .collection("driver")
        .doc("p4VtgOeth5cahFGQgUraTk0eVyU2")
        .collection("students")
        .doc(id)
        .get()
        .then(function (doc) {
          setParentID(doc.data().studentParent);
        })
        .catch((err) => {
          console.log("Error getting documents", err);
        });
    } catch (error) {
      alert("Something went terri wrong");
    }

    try {
      firebase
        .firestore()
        .collection("parent")
        .doc(parentID)
        .get()
        .then(function (doc) {
          setExpoPushToken(doc.data().token);
        })
        .catch((err) => {
          console.log("Error getting documents", err);
        });
    } catch (error) {
      alert("Something went wrong");
    }

    const message = {
      to: expoPushToken,
      sound: "default",
      title: "Emergency",
      body: "Your child is missing",
      data: { someData: "Your child did not take van" },
    };

    await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-encoding": "gzip, deflate",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    });

    try {
      firebase
        .firestore()
        .collection("parent")
        .doc(parentID)
        .collection("notifications")
        .add({
          title: "Emergency",
          body: "Your Child Missed Van",
          date: moment().utcOffset("+05:30").format("YYYY-MM-DD hh:mm a"),
        })
        .catch((err) => {
          console.log("Error getting documents", err);
        });
    } catch (error) {
      alert("Something went wrong");
    }
  }

  const retrieveDrivers = () => {
    firebase
      .firestore()
      .collection("driver")
      .get()
      .then((snapshot) => {
        if (snapshot.empty) {
          console.log("Empty");
          return;
        }
        snapshot.forEach((doc) => {
          firebase
            .firestore()
            .collection("driver")
            .doc(doc.id)
            .collection("personal")
            .get()
            .then((snapshot) => {
              if (snapshot.empty) {
                alert("Nothing To Show");
                return;
              }
              snapshot.forEach((doc) => {
                FullData.push({
                  id: doc.id,
                  firstName: doc.data().firstname,
                  lastName: doc.data().lastname,
                  status: doc.data().status,
                });
              });
              setTimeout(() => {
                setLoading(false);
                setRefreshing(false);
              }, 1000);
            })
            .catch((err) => {
              console.log("Error getting documents", err);
            });
        });
      })
      .catch((err) => {
        console.log("Error getting documents", err);
      });
  };

  useEffect(() => {
    loadFonts();
    retrieveDrivers();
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
        <ScrollView
          style={styles.inputsContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <Header backBtn={true} titleText="Driver List" />
          <MySearchbar />
          <ModalSelector
            data={status}
            initValue={statusValue}
            onChange={(option) => {
              filterDrivers(option.label);
            }}
            style={{ backgroundColor: "#22B09F", width: 410, marginBottom: 20 }}
            selectTextStyle={{ color: "#FFFFFF" }}
            cancelTextStyle={{ color: "#FF0000" }}
          ></ModalSelector>
          {FullData
            ? FullData.map((point) => (
                <ListItem.Swipeable
                  bottomDivider
                  leftContent={
                    <Button
                      title="Contact"
                      icon={{ name: "info", color: "white" }}
                      buttonStyle={{
                        minHeight: "100%",
                        backgroundColor: "#22B09F",
                      }}
                      onPress={() =>
                        navigation.navigate("Student", { paramKey: point.id })
                      }
                    />
                  }
                  rightContent={
                    <Button
                      title="Alert"
                      icon={{ name: "star", color: "white" }}
                      buttonStyle={{
                        minHeight: "100%",
                        backgroundColor: "red",
                      }}
                      onPress={async () => {
                        await sendPushNotification(point.id);
                      }}
                    />
                  }
                >
                  <Image
                    source={require("../assets/driverProfile.jpg")}
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 100,
                      marginLeft: 10,
                    }}
                  ></Image>
                  <ListItem.Content>
                    <ListItem.Title style={styles.titleStyle}>
                      {point.firstName} {point.lastName}
                    </ListItem.Title>
                    <Text style={styles.textStyle}>{point.status}</Text>
                  </ListItem.Content>
                  <Button
                    icon="login"
                    buttonStyle={{
                      marginTop: 5,
                      paddingTop: 5,
                      paddingBottom: 5,
                      backgroundColor: "#22B09F",
                    }}
                    mode="contained"
                    uppercase={false}
                    onPress={() =>
                      navigation.navigate("Category", { paramKey: point.id })
                    }
                  >
                    View Details
                  </Button>
                </ListItem.Swipeable>
              ))
            : null}
        </ScrollView>
      </View>
    );
  }
};
export default DriverListScreen;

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
    fontSize: 20,
    marginTop: 10,
    marginBottom: 10,
    fontWeight: "200",
  },
  textStyle: {
    fontSize: 15,
    fontFamily: "Heading",
    color: "green",
  },
});
