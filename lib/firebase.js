// lib/firebase.js
// ONE file does everything:
// 1. Sets up the Firebase connection
// 2. Contains all fetch functions for every collection
//
// Your pages import directly from here:
// import { getAllApartments, getApartmentById } from '@/lib/firebase';
// import { getAllEvents, getEventById } from '@/lib/firebase';

import { initializeApp, getApps } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  getDoc,
} from 'firebase/firestore';

// ── Firebase connection ──────────────────────────────────────────────
// Keys come from .env.local — never hardcode them here
const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Prevents "app already exists" error during hot reload in development
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

const db = getFirestore(app);

// ── Serializer ───────────────────────────────────────────────────────
// Firestore Timestamp objects have a .toJSON() method, which Next.js 15
// refuses to pass from Server Components to Client Components.
// This converts them to plain Unix seconds (numbers) so they are safe to pass.

function serializeDoc(data) {
  const result = {};
  for (const [key, value] of Object.entries(data)) {
    if (value && typeof value === 'object' && typeof value.toDate === 'function') {
      // It's a Firestore Timestamp — convert to plain number (seconds since epoch)
      result[key] = value.seconds;
    } else {
      result[key] = value;
    }
  }
  return result;
}

// ── Apartments ───────────────────────────────────────────────────────
// Firestore collection name: 'apartments'

export async function getAllApartments() {
  const snapshot = await getDocs(collection(db, 'apartments'));
  return snapshot.docs.map(d => serializeDoc({ id: d.id, ...d.data() }));
}

export async function getApartmentById(id) {
  const snapshot = await getDoc(doc(db, 'apartments', id));
  if (!snapshot.exists()) return null;
  return serializeDoc({ id: snapshot.id, ...snapshot.data() });
}

// ── Events ───────────────────────────────────────────────────────────
// Firestore collection name: 'events'

export async function getAllEvents() {
  const snapshot = await getDocs(collection(db, 'events'));
  return snapshot.docs.map(d => serializeDoc({ id: d.id, ...d.data() }));
}

export async function getEventById(id) {
  const snapshot = await getDoc(doc(db, 'events', id));
  if (!snapshot.exists()) return null;
   return serializeDoc({ id: snapshot.id, ...snapshot.data() });
}

// ── When you add a new category e.g. Hotels ──────────────────────────
// Copy the two functions above, rename them, change the collection name:
//
// export async function getAllHotels() {
//   const snapshot = await getDocs(collection(db, 'hotels'));
//   return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
// }
//
// export async function getHotelById(id) {
//   const snapshot = await getDoc(doc(db, 'hotels', id));
//   if (!snapshot.exists()) return null;
//   return { id: snapshot.id, ...snapshot.data() };
// }
