import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA9iT6Ybn1VCilEyM6RWmHZpM0RkORx36c",
  authDomain: "skill-swap-b05d1.firebaseapp.com",
  projectId: "skill-swap-b05d1",
  storageBucket: "skill-swap-b05d1.appspot.com",
  messagingSenderId: "665979449989",
  appId: "1:665979449989:web:1423689d64389b6f4aafec",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
