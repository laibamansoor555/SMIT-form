import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyAhujj_SpZ01GopUuyWL1o-50n0fAEPEYs",
  authDomain: "student-form55555.firebaseapp.com",
  projectId: "student-form55555",
  storageBucket: "student-form55555.firebasestorage.app",
  messagingSenderId: "371914052987",
  appId: "1:371914052987:web:77930a32a055a16316d9de"
};
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app)