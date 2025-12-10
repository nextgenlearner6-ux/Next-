'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

let firebasePromise: Promise<{ firebaseApp: FirebaseApp; auth: Auth; firestore: Firestore; }> | null = null;

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (firebasePromise) {
    return firebasePromise;
  }

  firebasePromise = (async () => {
    let firebaseApp: FirebaseApp;
    if (!getApps().length) {
      firebaseApp = initializeApp(firebaseConfig);
    } else {
      firebaseApp = getApp();
    }

    const auth = getAuth(firebaseApp);
    // Set persistence to LOCAL to remember the user across sessions.
    // This MUST be awaited right after getAuth and before other operations.
    await setPersistence(auth, browserLocalPersistence);
    
    const firestore = getFirestore(firebaseApp);
    
    return { firebaseApp, auth, firestore };
  })();

  return firebasePromise;
}

// This is a synchronous getter for components that can afford to wait.
// It's not ideal for the root provider but can be used elsewhere if needed.
let sdks: { firebaseApp: FirebaseApp; auth: Auth; firestore: Firestore; } | null = null;
initializeFirebase().then(res => {
  sdks = res;
});

export function getSdks() {
  if (!sdks) {
    // This case should be rare, but it's a fallback.
    // In a real scenario, you'd want a more robust way to handle this,
    // like showing a loading state until sdks are available.
    console.warn("Firebase SDKs were not ready and are being initialized synchronously. This might cause issues.");
    // This is not a recommended pattern, as it's blocking.
    // The provider should handle the async nature.
    return { firebaseApp: getApp(), auth: getAuth(), firestore: getFirestore() };
  }
  return sdks;
}


export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
