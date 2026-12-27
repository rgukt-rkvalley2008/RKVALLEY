import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA-ymbFOI_y3nPMnC2y-8Orh5lVLY4BTVY",
  authDomain: "rkvalley-fb632.firebaseapp.com",
  projectId: "rkvalley-fb632",
  storageBucket: "rkvalley-fb632.firebasestorage.app",
  messagingSenderId: "462105564001",
  appId: "1:462105564001:web:94a7935215a56b059d6b20",
  measurementId: "G-5WMF13DPG1",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, db, auth, storage, analytics, firebaseConfig };
