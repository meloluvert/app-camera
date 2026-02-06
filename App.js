
import "react-native-gesture-handler"
import React, { useEffect } from 'react'; 
import {NavigationContainer} from "@react-navigation/native"
import Routes from './src/routes';


export default function App(){

  return(
    <NavigationContainer>
      <Routes/>
    </NavigationContainer>
  )
}