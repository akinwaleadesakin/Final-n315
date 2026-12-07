import { auth, isConfigured } from "../firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

export default class AuthModel {
  constructor() {
    this.auth = auth;
    this.isConfigured = isConfigured;
  }

  observe(callback) {
    if (!this.isConfigured) {
      callback(null);
      return () => {};
    }
    return onAuthStateChanged(this.auth, callback);
  }

  async register(firstName, lastName, email, password) {
    if (!this.isConfigured) throw new Error("Add your Firebase configuration in js/firebase-config.js first.");
    const credential = await createUserWithEmailAndPassword(this.auth, email, password);
    await updateProfile(credential.user, { displayName: `${firstName} ${lastName}`.trim() });
    return credential.user;
  }

  async login(email, password) {
    if (!this.isConfigured) throw new Error("Add your Firebase configuration in js/firebase-config.js first.");
    const credential = await signInWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  async logout() {
    if (this.isConfigured && this.auth.currentUser) await signOut(this.auth);
  }
}