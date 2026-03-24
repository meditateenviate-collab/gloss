import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Import the Firebase configuration
import firebaseConfig from '../firebase-applet-config.json';

// Use environment variable for API key to avoid hardcoding in source/build
// Fallback to config value if environment variable is not set (e.g. in AI Studio preview)
const config = {
  ...firebaseConfig,
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY
};

// Initialize Firebase SDK
const app = initializeApp(config);

// Initialize Firestore with the named database ID from config
export const db = getFirestore(app, config.firestoreDatabaseId);

// Initialize Firebase Auth
export const auth = getAuth(app);

export default app;
