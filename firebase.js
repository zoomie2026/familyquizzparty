// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    limit
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAF7tpPto10H_wKCD0KYebbZhw9bM7jxvs",
    authDomain: "family-quiz-party.firebaseapp.com",
    projectId: "family-quiz-party",
    storageBucket: "family-quiz-party.firebasestorage.app",
    messagingSenderId: "454845626288",
    appId: "1:454845626288:web:e25dd3b217ca13bd16c875",
    measurementId: "G-RBY12MDYQT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// Make these available to script.js
window.db = db;
window.collection = collection;
window.addDoc = addDoc;
window.getDocs = getDocs;
window.query = query;
window.orderBy = orderBy;
window.limit = limit;

console.log("Firebase Connected!");