// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBEnWRo1uzDClLmN5_HplOK3vHZCPysjM8",
  authDomain: "pennal-15ccf.firebaseapp.com",
  databaseURL: "https://pennal-15ccf-default-rtdb.firebaseio.com",
  projectId: "pennal-15ccf",
  storageBucket: "pennal-15ccf.firebasestorage.app",
  messagingSenderId: "273943685774",
  appId: "1:273943685774:web:25995af73e17e79c36b7df",
  measurementId: "G-5SLY9LNTSP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db }; = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };