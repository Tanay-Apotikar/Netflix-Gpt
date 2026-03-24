// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_lvSzZSX02CaaikpUvn4QXLOD7wnyI50",
  authDomain: "netflixgpt-77fca.firebaseapp.com",
  projectId: "netflixgpt-77fca",
  storageBucket: "netflixgpt-77fca.firebasestorage.app",
  messagingSenderId: "272310317564",
  appId: "1:272310317564:web:eafee9759679cb38b88279",
  measurementId: "G-L6J00BZH2S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); 

export const auth = getAuth();