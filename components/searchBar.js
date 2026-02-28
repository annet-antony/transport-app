import * as React from "react";
import { Searchbar } from "react-native-paper";
import { useFonts } from "expo-font";

const MySearchbar = (props) => {
  const [searchQuery, setSearchQuery] = React.useState("");
  const onChangeSearch = (query) => setSearchQuery(query);

  let [fontsLoaded] = useFonts({
    Body: require("../assets/fonts/Alkalami-Regular.ttf"),
    Heading: require("../assets/fonts/AveriaSerifLibre-Regular.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }

  return (
    <Searchbar
      placeholder="Search Driver"
      onChangeText={onChangeSearch}
      value={searchQuery}
      style={{ borderRadius: 20, margin: 10, marginTop: 20 }}
      inputStyle={{ fontFamily: "Heading", fontSize: 18 }}
    />
  );
};

export default MySearchbar;
