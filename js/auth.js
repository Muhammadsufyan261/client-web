// js/auth.js
import { auth, storage } from './firebase.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-storage.js";

function $id(id){ return document.getElementById(id); }
function setHeaderWelcome(text){ const el = $id('header-welcome'); if(el) el.textContent = text; }
function updateNavForUser(user){
  document.querySelectorAll('.nav-auth').forEach(el=>{
    if(user){
      el.innerHTML = '<a href="dashboard.html" style="color:white;margin-right:12px">Dashboard</a><a id="nav-logout" href="#" style="color:white">Sign Out</a>';
      const l = document.getElementById('nav-logout');
      if(l){ l.addEventListener('click', async (e)=>{ e.preventDefault(); await signOut(auth); window.location.href='index.html'; }); }
    } else {
      el.innerHTML = '<a href="login.html" style="color:white;margin-right:12px">Login</a><a href="signup.html" style="color:white">Sign Up</a>';
    }
  });
}

// Signup with optional profile picture
const signupForm = $id('signupForm');
if(signupForm){
  signupForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const name = signupForm.name?.value?.trim() || '';
    const email = signupForm.email?.value?.trim() || '';
    const password = signupForm.password?.value || '';
    const file = signupForm.profilePic?.files?.[0];
    if(!email || !password){ alert('Please enter email and password'); return; }
    try{
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      let photoURL = '';
      if(file){
        const storageRef = ref(storage, `profiles/${user.uid}/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        photoURL = await getDownloadURL(storageRef);
      }
      await updateProfile(user, { displayName: name || user.email, photoURL });
      window.location.href = 'dashboard.html';
    }catch(err){
      alert(err.message);
    }
  });
}

// Login form
const loginForm = $id('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const email = loginForm.email?.value?.trim() || '';
    const password = loginForm.password?.value || '';
    if(!email || !password){ alert('Enter email & password'); return; }
    try{
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = 'dashboard.html';
    }catch(err){
      alert(err.message);
    }
  });
}

// Forgot password button
const forgotBtn = $id('forgotPassBtn');
if(forgotBtn){
  forgotBtn.addEventListener('click', async ()=>{
    const email = prompt('Enter your email for password reset:');
    if(!email) return;
    try{
      await sendPasswordResetEmail(auth, email);
      alert('Password reset email sent to ' + email);
    }catch(err){ alert(err.message); }
  });
}

// Google sign-in (buttons with class .google-signin)
function wireGoogleButtons(){
  document.querySelectorAll('.google-signin').forEach(btn=>{
    if(btn.dataset.wired) return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', async ()=>{
      try{
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        window.location.href = 'dashboard.html';
      }catch(err){ alert(err.message); }
    });
  });
}

// Dashboard info population and nav update
onAuthStateChanged(auth, user=>{
  if(user){
    const name = user.displayName || user.email;
    setHeaderWelcome('👋 Welcome, ' + name);
    updateNavForUser(user);
    const dashName = $id('dash-name');
    const dashEmail = $id('dash-email');
    const dashImg = $id('dash-photo');
    if(dashName) dashName.textContent = name;
    if(dashEmail) dashEmail.textContent = user.email;
    if(dashImg && user.photoURL) dashImg.src = user.photoURL;
  } else {
    setHeaderWelcome('');
    updateNavForUser(null);
  }
  wireGoogleButtons();
});

// Logout button on dashboard (if exists)
const logoutBtn = $id('logoutBtn');
if(logoutBtn){
  logoutBtn.addEventListener('click', async ()=>{
    await signOut(auth);
    window.location.href = 'index.html';
  });
}
