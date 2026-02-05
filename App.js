
import React, { useEffect, useState, useRef, use } from 'react'
import { View, Text, Image, Switch, StyleSheet, Animated } from 'react-native'

export default function App() {

  const larguraAnimada = useRef(new Animated.Value(0)).current
  const alturaAnimada = useRef(new Animated.Value(0)).current
  const opacidadeAnimada = useRef(new Animated.Value(1)).current
  useEffect(() => {
    Animated.parallel([
      Animated.timing(larguraAnimada, {
        toValue: 100,
        duration: 1000,
        useNativeDriver: false
      },
      ),
      Animated.timing(alturaAnimada, {
        toValue: 100,
        duration: 400,
        useNativeDriver: false
      })]
    ).start(() => {
      alert("animação cabou-se")
    })
  }, [])


  let porcentagemLargura = larguraAnimada.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%']
  })

  let porcentagemAltura = alturaAnimada.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%']
  })
  return (
    <View style={styles.container}>
      <Animated.View style={{
        width: porcentagemLargura,
        height: porcentagemAltura,
        opacity: opacidadeAnimada,
        backgroundColor: "#4169e1",
        justifyContent: "center"
      }}>

      </Animated.View>
    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: "center",
  },


})
