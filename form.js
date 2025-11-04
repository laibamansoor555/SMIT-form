import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAhujj_SpZ01GopUuyWL1o-50n0fAEPEYs",
  authDomain: "student-form55555.firebaseapp.com",
  projectId: "student-form55555",
  storageBucket: "student-form55555.firebasestorage.app",
  messagingSenderId: "371914052987",
  appId: "1:371914052987:web:77930a32a055a16316d9de"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ✅ Form submit event
const form = document.getElementById("myForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    console.log("Data sending to Firestore...");

    await addDoc(collection(db, "students"), {
      fullName: form["fullName"].value,
      fatherName: form["fatherName"].value,
      email: form["email"].value,
      phone: form["phone"].value,
      cnic: form["cnic"].value,
      fatherCnic: form["fatherCnic"].value,
      dob: form["dob"].value,
      gender: form["gender"].value,
      city: form["city"].value,
      country: form["country"].value,
      course: form["course"].value,
      classPref: form["classPref"].value,
      qualification: form["qualification"].value,
      computer: form["computer"].value,
      laptop: form["laptop"].value,
      address: form["address"].value,
    });


    console.log("Data successfully added!");
    alert("🎉 Student data added successfully!");
    form.reset();

  } catch (error) {
    console.error("❌ Error adding document: ", error);
    alert("Error adding student data. Check console.");
  }
});
