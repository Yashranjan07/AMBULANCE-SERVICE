const firebaseConfig = {
  apiKey: "AIzaSyBrNmkGutpLYyh62-Wy-JQ2dZLxGVp6ZHc",
  authDomain: "ambulance-system-aa255.firebaseapp.com",
  projectId: "ambulance-system-aa255",
  storageBucket: "ambulance-system-aa255.firebasestorage.app",
  messagingSenderId: "1096222597765",
  appId: "1:1096222597765:web:39de457e0ccc1b32157fec"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();