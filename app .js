alert("JavaScript loaded");
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBew5qViWn9n5op7PvmqCeMfjjuA58JsbI",
  authDomain: "mental-health-checkin-749fa.firebaseapp.com",
  projectId: "mental-health-checkin-749fa",
  storageBucket: "mental-health-checkin-749fa.firebasestorage.app",
  messagingSenderId: "858201034356",
  appId: "1:858201034356:web:f6017efff409fbce7c0b21"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase services
const auth = firebase.auth();
const db = firebase.firestore();
// SIGN UP
function signUp() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("Signup successful 🎉");
      document.getElementById("auth").style.display = "none";
      document.getElementById("moodSection").style.display = "block";
    })
    .catch(error => {
      alert(error.message);
    });
}

// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("Login successful ✅");
      document.getElementById("auth").style.display = "none";
      document.getElementById("moodSection").style.display = "block";
    })
    .catch(error => {
      alert(error.message);
    });
}
