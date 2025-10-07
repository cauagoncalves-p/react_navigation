import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
 
function logoTitle(){
  <Image source={require("../assets/logolove.png")}/>  
}

export default props => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.txtFonte}>Menu Principal</Text>
      <Button onPressIn={() => navigation.push('MenuPrincipal')}>
        Ir para o Menu Principal
      </Button>
     
      <Button onPressIn={() => navigation.goBack()}>
        Voltar
      </Button>
 
      <Button onPressIn={() => navigation.popTo("Login")}>
        Voltar para o login
      </Button>
 
      <Button onPressIn={() => navigation.popToTop()}>
        Retorna para o Splash.
      </Button>
 
      <Button onPressIn={() => navigation.setOptions({
        title: "Update"
      })}>
        Update
      </Button>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
 
  txtFonte: {
    fontSize: 30,
  },
});
 