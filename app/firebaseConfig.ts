import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:  process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: "authapp-7c74e.firebasestorage.app",
  messagingSenderId: "275953866336",
  appId: "1:275953866336:web:2ea9618ab714319a8d9505",
  measurementId: "G-2CVHQ4YNV3"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);