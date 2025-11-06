// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyASa3hn0XmQykmzLD6e0NQCwue_pkDodGU",
  authDomain: "sufi-786.firebaseapp.com",
  projectId: "sufi-786",
  storageBucket: "sufi-786.firebasestorage.app",
  messagingSenderId: "223304389387",
  appId: "1:223304389387:web:6759ff49a577f5f971080e",
  measurementId: "G-C42ZZ76PY3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAhNY0gT8jWQXfJw5F1s7dW7M7fF_8MZ2E",
  authDomain: "sfmobileacessories.firebaseapp.com",
  projectId: "sfmobileacessories",
  storageBucket: "sfmobileacessories.firebasestorage.app",
  messagingSenderId: "1003942106195",
  appId: "1:1003942106195:web:9a7f6cde47d211bb03e2a6"
};

const frb = firebase.initializeApp(firebaseConfig);
