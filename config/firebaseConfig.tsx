// app/config/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyB-cLuPScIfO-GqsBMbL9G1a0xmtmSsuSg",
  authDomain: "vecinos-peludos.firebaseapp.com",
  projectId: "vecinos-peludos",
  storageBucket: "vecinos-peludos.firebasestorage.app",
  messagingSenderId: "667644673034",
  appId: "1:667644673034:web:0ae84ec161bfad6e6f33f3",
  measurementId: "G-YYVN87J81L",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta las instancias
export const auth = getAuth(app);
export const db = getFirestore(app);
