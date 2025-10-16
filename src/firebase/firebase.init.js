// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBa3n4J67SX_HKwet9TvN-EqF_s2tQUGTQ",
  authDomain: "simple-firebase-auth2-acb3e.firebaseapp.com",
  projectId: "simple-firebase-auth2-acb3e",
  storageBucket: "simple-firebase-auth2-acb3e.firebasestorage.app",
  messagingSenderId: "50022870919",
  appId: "1:50022870919:web:7a7272995091b1447c2d22"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth= getAuth(app)