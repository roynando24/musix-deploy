
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDPbI_NdDfV3zKX5dz8A9aSd_-SFrRBKok",
  authDomain: "musix-de45e.firebaseapp.com",
  projectId: "musix-de45e",
  storageBucket: "musix-de45e.firebasestorage.app",
  messagingSenderId: "729386267193",
  appId: "1:729386267193:web:0dadb46628882a863cd3e8",
  measurementId: "G-51D21RB4QH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
