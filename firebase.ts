// src/firebase.ts
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJK6BkugeunX2YSLuDUkvLR1XZEGYQnb4",
  authDomain: "peepos.firebaseapp.com",
  projectId: "peepos",
  storageBucket: "peepos.appspot.com",
  messagingSenderId: "571957177721",
  appId: "1:571957177721:web:014fbe01b8f503764153a8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
