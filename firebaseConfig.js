// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwzrFmXTKwe6Iu8B-vOMqE1gXBWh-e7SQ",
  authDomain: "atividade8-a0e40.firebaseapp.com",
  projectId: "atividade8-a0e40",
  storageBucket: "atividade8-a0e40.firebasestorage.app",
  messagingSenderId: "828375936155",
  appId: "1:828375936155:web:865c9c6225e3fd6061aa3e",
  measurementId: "G-SD8GGW8W70"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);