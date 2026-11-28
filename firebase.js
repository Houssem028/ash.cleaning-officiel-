/* ASH Firebase setup — Firebase Compat SDK must be loaded before this file. */
(function () {
  const config = {
    apiKey: "AIzaSyAJxzFknapSh0fnPfIXwEEK3OijSKlqxco",
    authDomain: "admin-ash-f622c.firebaseapp.com",
    projectId: "admin-ash-f622c",
    storageBucket: "admin-ash-f622c.appspot.com",
    messagingSenderId: "76505742154",
    appId: "1:76505742154:web:8aa69b74f845f339cb1fb3",
    measurementId: "G-KVNZ1KM5ZZ"
  };
  if (!window.firebase) {
    console.error("Firebase SDK is missing. Load Firebase compat scripts first.");
    return;
  }
  if (!firebase.apps.length) firebase.initializeApp(config);
  window.ashAuth = firebase.auth();
  window.ashDb = firebase.firestore();
})();