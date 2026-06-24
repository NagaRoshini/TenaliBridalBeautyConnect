// Firebase Imports

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// Firebase Configuration

const firebaseConfig = {
    apiKey: "AIzaSyAMjUc4kVnkBK9q4oDRVh4kmybUypst_eo",
    authDomain: "tenalibridalbeautyconnect.firebaseapp.com",
    projectId: "tenalibridalbeautyconnect",
    storageBucket: "tenalibridalbeautyconnect.firebasestorage.app",
    messagingSenderId: "547933450601",
    appId: "1:547933450601:web:22651131aade5ba8144df8",
    measurementId: "G-ZMZLBXD4ZW"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db, collection, addDoc };