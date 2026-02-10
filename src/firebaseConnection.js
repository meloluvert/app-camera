// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage"
import {initializeAuth, getReactNativePersistence} from "firebase/auth"
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBB7ivEH04wR_k2qfj19BRY4CR93BG9fRM",
  authDomain: "capacitacao-mobile.firebaseapp.com",
  projectId: "capacitacao-mobile",
  storageBucket: "capacitacao-mobile.firebasestorage.app",
  messagingSenderId: "594460605324",
  appId: "1:594460605324:web:ae17784d01c4f14b1a34a9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const db =  getFirestore(app)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
})
