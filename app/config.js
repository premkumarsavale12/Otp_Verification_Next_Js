
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth}  from'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBSjEzBscKAgBB50hQm0Bf6S0pfEuKQ_vE",
  authDomain: "authapp-bfe2b.firebaseapp.com",
  projectId: "authapp-bfe2b",
  storageBucket: "authapp-bfe2b.firebasestorage.app",
  messagingSenderId: "331862197477",
  appId: "1:331862197477:web:8a4784010fb9a6f3a5000c",
  measurementId: "G-E7GBP5ZL8Q"
};


const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

 export {app, auth}