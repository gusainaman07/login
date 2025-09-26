import { auth, db } from "./script.js";
   import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
   import { doc, setDoc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

   const form = document.getElementById('signup-form');
   const error = document.getElementById('signup-error');

   if (!form) console.error('Sign-up form not found!');
   if (!error) console.error('Sign-up error element not found!');

   form.addEventListener('submit', async e => {
     e.preventDefault();
     console.log('Sign-up form submitted!');
     const name = document.getElementById('name').value.trim();
     const email = document.getElementById('email-signup').value.trim();
     const password = document.getElementById('password-signup').value;
     console.log('Name:', name, 'Email:', email, 'Password length:', password.length);

     try {
       console.log('Attempting Firebase sign-up...');
       const userCredential = await createUserWithEmailAndPassword(auth, email, password);
       const user = userCredential.user;
       console.log('Sign-up successful for user:', user.email);

       // Store user data in Firestore
       await setDoc(doc(db, "users", user.uid), {
         name: name,
         email: user.email,
         signupTime: new Date().toISOString(),
       }, { merge: true });
       console.log('Data stored in Firestore!');

       // Redirect to vakalat.html
       window.location.href = "vakalat.html";
     } catch (err) {
       console.error("Firebase signUp error:", err.code, err.message);
       let friendly;
       switch (err.code) {
         case 'auth/invalid-email':
           friendly = "Please enter a valid email address.";
           break;
         case 'auth/email-already-in-use':
           friendly = "This email is already registered. Please log in.";
           break;
         case 'auth/weak-password':
           friendly = "Password is too weak. Please use at least 6 characters.";
           break;
         case 'auth/operation-not-allowed':
           friendly = "Sign-up is currently disabled. Please try again later.";
           break;
         case 'auth/admin-restricted-operation':
           friendly = "Sign-up is restricted. Please contact support or try logging in.";
           break;
         default:
           friendly = "Sign-up failed. Please check your details and try again.";
       }
       error.style.display = 'block';
       error.style.color = 'red';
       error.textContent = friendly;
     }
   });