import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// Default Firebase configuration template
// It uses environment variables if available, and falls back to placeholder values
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyFakeKeyPlaceholderChantosX2026",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "chantos-x.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "chantos-x",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "chantos-x.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "000000000000",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:000000000000:web:0000000000000000000000"
};

// Initialize Firebase safely (avoiding double initialization on Next.js HMR)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export interface InquiryData {
  name: string;
  email: string;
  category: "studio" | "creative" | "development" | "multi";
  message: string;
  multiplierResult?: string;
  timestamp?: any;
}

/**
 * Saves a customer lead / inquiry to Firestore.
 * If the API key is a placeholder or connection fails, it falls back to LocalStorage
 * to ensure the portfolio never crashes and remains fully testable!
 */
export async function submitInquiry(data: InquiryData): Promise<{ success: boolean; mode: "firestore" | "local"; id?: string }> {
  const payload = {
    ...data,
    timestamp: serverTimestamp(),
    userAgent: typeof window !== "undefined" ? window.navigator.userAgent : "SSR",
    urlReferrer: typeof window !== "undefined" ? window.document.referrer : ""
  };

  // Check if we are running in placeholder mode
  const isPlaceholderKey = firebaseConfig.apiKey.includes("Placeholder");

  if (isPlaceholderKey) {
    console.warn("Chantos X Portfolio: Firebase API key is a placeholder. Falling back to LocalStorage.");
    saveToLocalBackup(data);
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate networking
    return { success: true, mode: "local", id: `mock-${Date.now()}` };
  }

  try {
    const docRef = await addDoc(collection(db, "inquiries"), payload);
    console.log("Chantos X Portfolio: Lead saved to Firestore successfully! Doc ID:", docRef.id);
    return { success: true, mode: "firestore", id: docRef.id };
  } catch (error) {
    console.error("Chantos X Portfolio: Firestore save failed, falling back to LocalStorage:", error);
    saveToLocalBackup(data);
    return { success: true, mode: "local", id: `fallback-${Date.now()}` };
  }
}

// LocalStorage fallback helper
function saveToLocalBackup(data: InquiryData) {
  if (typeof window === "undefined") return;
  try {
    const existing = localStorage.getItem("chantos_x_inquiries");
    const list = existing ? JSON.parse(existing) : [];
    list.push({ ...data, id: Date.now(), localTimestamp: new Date().toISOString() });
    localStorage.setItem("chantos_x_inquiries", JSON.stringify(list));
  } catch (e) {
    console.error("LocalStorage write failed:", e);
  }
}
