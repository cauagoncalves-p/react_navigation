import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer} from "@react-navigation/native";
import { StyleSheet } from "react-native";
import Splash from "./components/Splash";
import Login from "./components/Login";
import MenuPrincipal from "./components/MenuPrincipal";

const Stack = createNativeStackNavigator();

export default props =>{
    return(
        <SafeAreaView style={styles.container}>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen name="MenuPrincipal" component={MenuPrincipal}></Stack.Screen>
                    <Stack.Screen name="Login" component={Login}></Stack.Screen>
                    <Stack.Screen name="Splash" component={Splash}></Stack.Screen>
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1
    }
})