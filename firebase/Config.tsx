
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDH0t2icBgqNn1uEJuLNsuVU4BQXllt0Dc",
  authDomain: "app-deploy-abrsep-2025.firebaseapp.com",
  databaseURL: "https://app-deploy-abrsep-2025-default-rtdb.firebaseio.com",
  projectId: "app-deploy-abrsep-2025",
  storageBucket: "app-deploy-abrsep-2025.firebasestorage.app",
  messagingSenderId: "199494710188",
  appId: "1:199494710188:web:51d1d832d200f28e108009"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth()
export const db = getDatabase(app);