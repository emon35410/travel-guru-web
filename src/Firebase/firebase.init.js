// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// 🔹 Firebase config (your real keys)
const firebaseConfig = {
  apiKey: "AIzaSyBo6Kmz57rCpDrjd1YNnUzKNDaw_bXT0a4",
  authDomain: "travel-guru-web-38b72.firebaseapp.com",
  projectId: "travel-guru-web-38b72",
  storageBucket: "travel-guru-web-38b72.appspot.com",
  messagingSenderId: "707020974853",
  appId: "1:707020974853:web:bcdc3e861bd2768f11656c",
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Export Auth and Google Provider
export const auth = getAuth(app);

