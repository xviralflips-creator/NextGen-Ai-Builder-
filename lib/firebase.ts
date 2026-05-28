"use client";

import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.firebase,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "arbitrage-trading-39373.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "arbitrage-trading-39373",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "arbitrage-trading-39373.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "422147684897",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:422147684897:web:edb654b835871baea9c160",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-KVSV25R0YZ"
};

let app: FirebaseApp | null = null;
function getFirebaseApp(): FirebaseApp {
  if (typeof window === "undefined") {
    // SSR: return a minimal app stub. Real auth happens client-side.
    if (!getApps().length) {
      return initializeApp(firebaseConfig as any);
    }
    return getApp();
  }
  if (app) return app;
  app = getApps().length ? getApp() : initializeApp(firebaseConfig as any);
  return app;
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

export function getDb() {
  return getFirestore(getFirebaseApp());
}

export async function signInWithGoogle() {
  const auth = getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
}

export async function signInWithGithub() {
  const auth = getFirebaseAuth();
  const provider = new GithubAuthProvider();
  provider.addScope("repo");
  return signInWithPopup(auth, provider);
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(getFirebaseAuth(), email, password);
}

export async function signUpWithEmail(email: string, password: string) {
  return createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
}

export async function signOut() {
  return fbSignOut(getFirebaseAuth());
}

export function onAuthChange(cb: (user: User | null) => void) {
  return onAuthStateChanged(getFirebaseAuth(), cb);
}

export type { User };
