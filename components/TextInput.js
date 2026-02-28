import * as React from 'react';
import { Fumi } from 'react-native-textinput-effects';
import { useFonts} from 'expo-font';
import { FontAwesome } from '@expo/vector-icons';

const MyTextInput = ({labelText, value, onchangeText}) => {
    let [fontsLoaded] = useFonts({
        'Body':require('../assets/fonts/Alkalami-Regular.ttf'), 
        'Heading':require('../assets/fonts/AveriaSerifLibre-Regular.ttf'), 
      });
      if (!fontsLoaded) {
        return null;
      }
    return (
        <Fumi 
        label={labelText}
        labelStyle= {{ marginBottom: -10,marginLeft:10, marginRight:-10, marginTop:-10, paddingTop:0, fontSize:16}}
        labelContainerStyle={{ padding: 0  }}
        inputStyle = {{paddingBottom:5 , fontSize:16 }}
        iconClass={FontAwesome}
        iconContainerStyle={{ padding:10 }}
        iconName={'pencil'}
        iconColor={'#22B09F'}
        iconSize={20}
        iconWidth={40}     
        style={{borderRadius:35, paddingLeft:10, width:380, marginLeft:14,marginRight:14, marginBottom:15, flex:1, maxHeight:50}}
        value = {value}
        onChangeText = {onchangeText}
        
        />  
    );
}

export default MyTextInput;


