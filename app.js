
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
  import { getAuth, signInWithPopup ,GithubAuthProvider , signInAnonymously } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";


  const firebaseConfig = {
    apiKey: "AIzaSyAZXlsKsDCVr2Ux7e9fUHf4tz5NJS4lddM",
    authDomain: "github-ae42b.firebaseapp.com",
    projectId: "github-ae42b",
    storageBucket: "github-ae42b.firebasestorage.app",
    messagingSenderId: "167404738216",
    appId: "1:167404738216:web:31b43cf704ffb09efdd49d",
    measurementId: "G-KEGVPFBSDM"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

// Get the Auth instance
  const auth = getAuth(app)
// Create a GitHub Auth provider
const provider = new GithubAuthProvider();
const guest = document.getElementById('guestBtn')

// Add a click event listener to your "Continue with GitHub" button
document.getElementById('githubBtn').addEventListener('click', () => {
  signInWithPopup(auth, provider)
    .then((result) => {
        alert("SignIn with Github Successfully")
      // User signed in successfully
      const user = result.user;
      console.log(user);
    })
    .catch((error) => {
      // Handle error
      console.error(error);
    });
});


// code for Anonymous

guest.onclick = ()=>{

signInAnonymously(auth)
.then((data)=>{
    alert('You are now in guest mode!')

     console.log("Guest user:", data.user);

})
.catch((err)=>{
    alert(err.message)
    console.log()
})
}