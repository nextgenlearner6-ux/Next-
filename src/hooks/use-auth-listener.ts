"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

/**
 * A dedicated hook to listen for Firebase auth state changes.
 * This helps to centralize the auth logic and avoid race conditions.
 */
export function useAuthListener() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    if (!auth) {
        // If auth service isn't ready, we are technically still initializing.
        setInitializing(true);
        return;
    }
    
    // Set initializing to true when the listener is being set up.
    setInitializing(true);

    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      setUser(authUser);
      // Once we get the first auth state, we are done initializing.
      setInitializing(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [auth]);

  return { user, initializing };
}
