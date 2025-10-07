import React, { use } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
export default props => {
    const navigation = useNavigation();
    return(
        <View style={styles.container}>
            <Text style={styles.textFont}>Splash</Text>
            <Button onPress={()=> navigation.navigate('Login')}>
                Go to login 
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