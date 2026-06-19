import {initializeApp} from "firebase/app";
import {getAuth} from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyBfHmQQbkwNuq6PdZGf3VU2toFucJZraK4",
    authDomain: "react-app-498c9.firebaseapp.com",
    databaseURL: "https://react-app-498c9-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "react-app-498c9",
    storageBucket: "react-app-498c9.firebasestorage.app",
    messagingSenderId: "342568296975",
    appId: "1:342568296975:web:4511e21948831e825c797a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);