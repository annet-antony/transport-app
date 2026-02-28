import { useNavigation } from '@react-navigation/core'
import React, { useEffect, useState, useRef } from 'react'
import { Image, ScrollView, StatusBar, StyleSheet,TouchableOpacity, View } from 'react-native'
import { Tile ,Text } from '@rneui/themed';
import { useFonts} from 'expo-font';

const AdminDashboard = () => {
  const navigation = useNavigation();
  let [fontsLoaded] = useFonts({
    'Body':require('../assets/fonts/Alkalami-Regular.ttf'), 
    'Heading':require('../assets/fonts/AveriaSerifLibre-Regular.ttf'), 
  });
  if (!fontsLoaded) {
    return null;
  }
    return(
        
        <View style={styles.container}>
          <StatusBar hidden />
          <ScrollView>
          <Tile
          imageSrc={require('../assets/cover.jpg') } 
          titleStyle={{ fontSize: 30 }}
          featured
          activeOpacity={2}
          width={420}
          height={320}
          />
        
        <View
        style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical:20,
        }}>

        <View style={styles.foodCon}>
        <TouchableOpacity
        style={styles.ClickArea}
        onPress={() => {navigation.navigate('DriverList')}}>
        <View style={{position: 'absolute', right: 0}}>
        <Text style={styles.foodPrice}></Text>
        </View>           
        <Text style={styles.cardName}>Drivers List</Text>  
        <Image source={require('../assets/driver.png')} style={styles.cardIcon} />                 
        </TouchableOpacity>
        </View>   

        <View style={styles.foodCon}>
        <TouchableOpacity
        style={styles.ClickArea}
        onPress={() => {navigation.navigate('RouteMap')}}>
        <View style={{position: 'absolute', right: 0}}>
        <Text style={styles.foodPrice}></Text>
        </View>           
        <Text style={styles.cardName}>Request List</Text>  
        <Image source={require('../assets/request.png')} style={styles.cardIcon} />                 
        </TouchableOpacity>
        </View>   
        
        <View style={styles.foodCon}>
        <TouchableOpacity
        style={styles.ClickArea}
        onPress={() => {navigation.navigate('RouteMap')}}>
        <View style={{position: 'absolute', right: 0}}>
        <Text style={styles.foodPrice}></Text>
        </View>           
        <Text style={styles.cardName}>Settings</Text> 
        <Image source={require('../assets/setting.png')} style={styles.cardIcon} />                  
        </TouchableOpacity>
        </View>   

        </View>            
        </ScrollView>
       
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#E1F4F2',
    },
    foodCon: {
      paddingVertical: 10,
      width: '98%',   
    },
    ClickArea: {
      backgroundColor: '#fff',
      paddingHorizontal: 20,
      paddingVertical: 5,
      borderTopLeftRadius: 25,
      borderBottomLeftRadius:25,
      borderBottomRightRadius:25,
      marginTop:5,
      borderWidth:3,
      borderColor:'#22B09F',
      shadowColor: 'green',
      shadowOffset: {width: -2, height: 4},
      shadowOpacity: 0.4,
      shadowRadius: 3,   
    },   
    foodPrice: {
      backgroundColor: '#22B09F',
      width: 50,
      padding: 5,
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 20,
      textAlign: 'center',
      color: '#e0659f',
    },
    cardName: {
      textAlign: 'center',
      fontSize:18,
      fontFamily:"Heading",
      color: '#000',
      marginTop:10,
    },    
    cardIcon: {
      width: 70,
      height: 70,
      alignSelf: 'center',
      marginTop:10,
    },   
  })  
  export default AdminDashboard
