
import React, { useEffect, useState, useRef, use } from 'react'
import { View, Text, Image, Switch, StyleSheet, Animated, TouchableOpacity } from 'react-native'
import * as Animatable from "react-native-animatable"




export default function App() {
  const buttonRef = useRef(null)
  const ButtonAnimated = Animatable.createAnimatableComponent(TouchableOpacity)

  function handleClick() {
    buttonRef.current.shake()
  }
  return (
    <View style={styles.container}>
      <Animatable.Text

        style={styles.title}
        animation={"lightSpeedOut"}
        iterationCount={Infinity}
        duration={20000}
      >Eu mesmo</Animatable.Text>

      <ButtonAnimated style={styles.button} animation={"slideInUp"} ref={buttonRef}
      
      onPress={
        handleClick
      }>
        <Text style={{ color: "#fff" }}>Animar</Text>
      </ButtonAnimated>
    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: "center",
  },
  title: {
    fontSize: 25,
  },
  button: {
    width: '70%',
    height: 30,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    borderRadius: 10
  }
})
