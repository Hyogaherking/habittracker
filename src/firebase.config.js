// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGBXIzc5n9mi6DKDhwjRI6FD0xs2asojw",
  authDomain: "habittracker-9da08.firebaseapp.com",
  projectId: "habittracker-9da08",
  storageBucket: "habittracker-9da08.firebasestorage.app",
  messagingSenderId: "422232740722",
  appId: "1:422232740722:web:ab08901949829e2ceb83eb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);