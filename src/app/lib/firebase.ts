import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBOnlEwRq8iWTbFXdou-V35L7CJcbq9XeQ",
  authDomain: "petzaade-style-web.firebaseapp.com",
  projectId: "petzaade-style-web",
  storageBucket: "petzaade-style-web.firebasestorage.app",
  messagingSenderId: "896263469083",
  appId: "1:896263469083:web:22949c4ad662893b83e0be"
};

// Next.js mein ye check lagana zaroori hota hai taaki engine 2 baar start na ho
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };