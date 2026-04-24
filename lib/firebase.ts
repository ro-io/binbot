// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app"
import { getDatabase } from "firebase/database"

const firebaseConfig = {
  apiKey: "AIzaSyAyH1MOm28WVPSlVNeLAkRkvlsbPSJJKA8",
  authDomain: "binbot-8017e.firebaseapp.com",
  databaseURL: "https://binbot-8017e-default-rtdb.firebaseio.com",
  projectId: "binbot-8017e",
  storageBucket: "binbot-8017e.firebasestorage.app",
  messagingSenderId: "121320170609",
  appId: "1:121320170609:web:f6244a82fcbfed15e727d0",
  measurementId: "G-NHZK64L211"
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp()
export const database = getDatabase(app)