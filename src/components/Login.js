import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import  Icon  from "react-native-vector-icons/FontAwesome";
export default props => {
    const navigation = useNavigation();
    return(
        <View style={styles.container}>
            <Text style={styles.textFont}>Login</Text>
                <Icon name="user" size={300}></Icon>
                <Button onPress={()=> navigation.navigate('MenuPrincipal')}>
                    Go to Menu Principal
                </Button>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    textFont:{
        fontSize:30
    }
})