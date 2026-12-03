import firebase from "firebase/compat/app";
import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBtpwSaDH56WZV1sWphYIKuvrYBREPR6ck",
  authDomain: "clone-4462c.firebaseapp.com",
  projectId: "clone-4462c",
  storageBucket: "clone-4462c.firebasestorage.app",
  messagingSenderId: "422878839043",
  appId: "1:422878839043:web:5b5a4998336a9b88896936",
};

const app = firebase.initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = app.firestore();
