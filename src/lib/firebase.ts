// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "dispatch-dynamics-3vasa",
  "appId": "1:345076302482:web:54122105aee2f708585c4b",
  "storageBucket": "dispatch-dynamics-3vasa.firebasestorage.app",
  "apiKey": "AIzaSyBufBWzd6vr3TB_I8K-PXT1eOFhrn-fyZ8",
  "authDomain": "dispatch-dynamics-3vasa.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "345076302482"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);