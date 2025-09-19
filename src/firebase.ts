
import admin from "firebase-admin";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import dotenv from "dotenv";
dotenv.config();
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCDVccmtZJItPvYdtzhNm5tGI3HOFWnEw4",
  authDomain: "ecoacai-37e46.firebaseapp.com",
  projectId: "ecoacai-37e46",
  storageBucket: "ecoacai-37e46.firebasestorage.app",
  messagingSenderId: "222587728263",
  appId: "1:222587728263:web:1677ba6809c4a7fe8ca322",
  measurementId: "G-DE4YKW5EHC"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { admin, app };
