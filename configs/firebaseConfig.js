// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "car-market-12187.firebaseapp.com",
  projectId: "car-market-12187",
  storageBucket: "car-market-12187.appspot.com",
  messagingSenderId: "829402937609",
  appId: "1:829402937609:web:0e5dd092ad359f0a0cfbd8",
  measurementId: "G-EC26RGF9MT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);