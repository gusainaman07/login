import { auth, db } from "./script.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const form = document.getElementById('login-form');
const error = document.getElementById('error');

if (!form) console.error('Login form not found!');
if (!error) console.error('Error element not found!');

form.addEventListener('submit', async e => {
  e.preventDefault();
  console.log('Form submitted!');
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  console.log('Email:', email, 'Password length:', password.length);

  try {
    console.log('Attempting Firebase sign-in...');
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('Sign-in successful for user:', user.email);

    // Store user data in Firestore using the imported db instance
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      loginTime: new Date().toISOString(),
    }, { merge: true });
    console.log('Data stored in Firestore!');

    // Redirect to vakalat.html
    window.location.href = "vakalat.html";
  } catch (err) {
    console.error("Firebase signIn error:", err.code, err.message);
    let friendly;
    switch (err.code) {
      case 'auth/invalid-email':
        friendly = "Please enter a valid email address.";
        break;
      case 'auth/user-disabled':
        friendly = "This user account has been disabled.";
        break;
      case 'auth/user-not-found':
        friendly = "No account found with this email.";
        break;
      case 'auth/wrong-password':
        friendly = "Incorrect password. Please try again.";
        break;
      case 'auth/invalid-login-credentials':
        friendly = "Invalid email or password. Please try again.";
        break;
      default:
        friendly = "Login failed. Please check your credentials and try again.";
    }
    error.style.display = 'block';
    error.style.color = 'red';
    error.textContent = friendly;
  }
});