import React, { useState} from 'react'
import {View} from 'react-native'
import ModalSelector from 'react-native-modal-selector'

const MyDropdown =  ({dataText, value, onchange, initial}) =>{
    const [textValue, setTextValue] = useState();
     
        return (
            <View style={{flex:1, justifyContent:'space-around', paddingLeft:20, paddingBottom:5, width:390, color:'#FFFFFF'}}>           
            <ModalSelector
                    data={dataText}
                    initValue={initial}
                    onChange={(option)=>{ setTextValue(option.label)}}
                    style={{backgroundColor:'#22B09F'}}
                    selectTextStyle={{color:'#FFFFFF'}}
                    cancelTextStyle= {{color:'#FF0000'}}>           
            </ModalSelector>                         
            </View>
        );   
}
export default MyDropdown;
