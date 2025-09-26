import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAE0kKuTLl4XtN0ZtV7Qd0ALjkRHQkGOro",
  authDomain: "cardiogram-2fd58.firebaseapp.com",
  projectId: "cardiogram-2fd58",
  storageBucket: "cardiogram-2fd58.firebasestorage.app",
  messagingSenderId: "1086821285435",
  appId: "1:1086821285435:web:fb1eeda543b9459e8be61e",
  measurementId: "G-S9SKZ9N95L"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
  container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
  container.classList.remove("active");
});