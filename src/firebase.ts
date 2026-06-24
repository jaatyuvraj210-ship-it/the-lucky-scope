import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  addDoc, 
  setDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  limit,
  orderBy,
  onSnapshot
} from 'firebase/firestore';

// Standard Firebase Applet configuration
const firebaseConfig = {
  projectId: "core-gamma-pf4nj",
  appId: "1:985051728608:web:72132eb7290023c9021e85",
  apiKey: "AIzaSyDVmacsFsVBCxPTCW_gS18V6VzP2nwZLWU",
  authDomain: "core-gamma-pf4nj.firebaseapp.com",
  storageBucket: "core-gamma-pf4nj.firebasestorage.app",
  messagingSenderId: "985051728608",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);

// Export collections helpers
export { 
  collection, 
  getDocs, 
  addDoc, 
  setDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  limit, 
  orderBy,
  onSnapshot 
};
