import {getFirestore} from "firebase/firestore";
import {initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAYdVJNFCLwaMDnnH02v3689Z9GZMfbF0o",
  authDomain: "quizgameweb3qui.firebaseapp.com",
  projectId: "quizgameweb3qui",
  storageBucket: "quizgameweb3qui.firebasestorage.app",
  messagingSenderId: "906983765478",
  appId: "1:906983765478:web:9e25c38425371dc8b95227"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//exporta banco de dados
export const db = getFirestore(app);