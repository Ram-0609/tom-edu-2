// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "tomed-gdvvk",
  "appId": "1:493596255114:web:9feef4f9ac7eada7e91e73",
  "storageBucket": "tomed-gdvvk.firebasestorage.app",
  "apiKey": "AIzaSyBdnoJjHO8OBn1e52wvnFHEQ7r6cmYkxfo",
  "authDomain": "tomed-gdvvk.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "493596255114"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
