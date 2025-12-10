'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User, Auth } from 'firebase/auth';
import { useAuth } from '@/firebase/provider'; // Assuming useAuth provides the auth instance

interface UserState {
  user: User | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook for tracking the current Firebase user's authentication state.
 * @returns {UserState} An object containing the user, loading state, and any errors.
 */
export function useUser(): UserState {
  const auth = useAuth();
  const [userState, setUserState] = useState<UserState>(() => {
    // Initialize state synchronously from the current user if available
    const currentUser = auth.currentUser;
    return {
      user: currentUser,
      isLoading: !currentUser, // If no user, we are initially loading
      error: null,
    };
  });

  useEffect(() => {
    if (!auth) {
        setUserState({ user: null, isLoading: false, error: new Error("Firebase Auth is not initialized.") });
        return;
    }

    // `onAuthStateChanged` returns an unsubscribe function
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        // This is called on sign-in, sign-out, and token refresh
        setUserState({ user, isLoading: false, error: null });
      },
      (error) => {
        // This is called if there's an error with the listener itself
        console.error("Auth state listener error:", error);
        setUserState({ user: null, isLoading: false, error });
      }
    );

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [auth]); // Re-run effect only if auth instance changes

  return userState;
}
