import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC3qVmO4dhIaMmnYhk10g8xTLlYUtQySBk",
  authDomain: "movie-app-ca3b2.firebaseapp.com",
  projectId: "movie-app-ca3b2",
  storageBucket: "movie-app-ca3b2.appspot.com",
  messagingSenderId: "985647660651",
  appId: "1:985647660651:web:ad8f8650636725cf223b2e",
  measurementId: "G-G4SFZZ6PZ0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
