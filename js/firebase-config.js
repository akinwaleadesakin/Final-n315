
import {
  initializeApp,
  getApps,
  getApp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqLtsUUPigoTRC-SRHbiHFWKSYCYrOzDs",
  authDomain: "n315-364fe.firebaseapp.com",
  projectId: "n315-364fe",
  storageBucket: "n315-364fe.firebasestorage.app",
  messagingSenderId: "401695805118",
  appId: "1:401695805118:web:95426502b90456bfcd58ef",
  measurementId: "G-8N6MNKQBDE"
};

// Initialize Firebase only once
const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

const isConfigured = true;

export { auth, isConfigured };
