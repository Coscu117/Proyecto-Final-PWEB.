
(function() {
    
    if (typeof firebase === 'undefined') {
        console.error('Firebase no está cargado');
        return;
    }
    const firebaseConfig = {
        apiKey: "AIzaSyAa_jlmA7pUfw9tjgXgcqGusMo48zDyG9A",
        authDomain: "proyecto-final-pweb-97126.firebaseapp.com",
        projectId: "proyecto-final-pweb-97126",
        storageBucket: "proyecto-final-pweb-97126.firebasestorage.app",
        messagingSenderId: "189117823062",
        appId: "1:189117823062:web:68be65482b1539e8a9a3f7",
        measurementId: "G-56SYDEESDZ"
    };
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    const auth = firebase.auth();
    const db = firebase.firestore();
    window.auth = auth;
    window.db = db;
    window.firebase = firebase;
    console.log( "Firebase inicializado correctamente");
})();