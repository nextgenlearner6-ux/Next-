'use client';

import React, { createContext, useState, useEffect, useCallback, ReactNode, useMemo } from 'react';
import { Student, TestResult } from '@/lib/types';
import { doc, setDoc, onSnapshot, collection, addDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useAuth, useFirebase, useFirestore } from '@/firebase';
import type { User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';

interface AppContextType {
  student: Student | null;
  setStudent: ((student: Partial<Omit<Student, 'id'>>) => void);
  addTestResult: ((result: Omit<TestResult, 'id' | 'studentId'>) => void);
  testResults: TestResult[] | null;
  logout: () => void;
  isStudentLoading: boolean;
  user: User | null;
}

export const AppContext = createContext<AppContextType>({
  student: null,
  setStudent: () => {},
  addTestResult: () => {},
  testResults: null,
  logout: () => {},
  isStudentLoading: true,
  user: null,
});

interface AppProviderProps {
  children: ReactNode;
}

const getTodayDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // YYYY-MM-DD
};

const isYesterday = (dateString: string) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    return dateString === yesterday.toISOString().split('T')[0];
};

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const firestore = useFirestore();
  const auth = useAuth();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [student, setStudentState] = useState<Student | null>(null);
  const [testResults, setTestResults] = useState<TestResult[] | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isDataLoading, setIsDataLoading] = useState(true);

  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsAuthLoading(false);
      if (!firebaseUser) {
        setIsDataLoading(false);
        setStudentState(null);
        setTestResults(null);
      }
    });

    return () => unsubscribe();
  }, [auth]);


  useEffect(() => {
    if (!firestore || !user) {
      if (!isAuthLoading) {
        setIsDataLoading(false);
      }
      return;
    }
    
    setIsDataLoading(true);
    
    const studentDocRef = doc(firestore, 'students', user.uid);
    const unsubscribeStudent = onSnapshot(studentDocRef, (studentSnap) => {
      if (studentSnap.exists()) {
        const studentData = { id: user.uid, ...studentSnap.data() } as Student;
        
        // Streak Logic
        const todayStr = getTodayDateString();
        if (studentData.lastTestDate && studentData.lastTestDate !== todayStr && !isYesterday(studentData.lastTestDate)) {
            if (studentData.currentStreak !== 0) {
                 setDoc(studentDocRef, { currentStreak: 0 }, { merge: true });
                 studentData.currentStreak = 0; // Update local state immediately
            }
        }
        
        setStudentState(studentData);
      } else {
        setStudentState(null);
      }
      setIsDataLoading(false);
    }, (error) => {
        setIsDataLoading(false);
        setStudentState(null);
        errorEmitter.emit('permission-error', new FirestorePermissionError({ path: studentDocRef.path, operation: 'get' }));
    });

    const performanceCollectionRef = collection(firestore, 'students', user.uid, 'performance');
    const unsubscribePerformance = onSnapshot(performanceCollectionRef, (snapshot) => {
        const results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TestResult));
        setTestResults(results);
    }, (error) => {
        setTestResults(null);
        errorEmitter.emit('permission-error', new FirestorePermissionError({ path: performanceCollectionRef.path, operation: 'list' }));
    });

    return () => {
      unsubscribeStudent();
      unsubscribePerformance();
    };
  }, [user, firestore, isAuthLoading]);


  const addTestResult = useCallback((result: Omit<TestResult, 'id' | 'studentId'>) => {
    if (user && firestore && student) {
      const performanceCollection = collection(firestore, 'students', user.uid, 'performance');
      const resultWithStudentId = { ...result, studentId: user.uid };
      addDoc(performanceCollection, resultWithStudentId).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: performanceCollection.path,
          operation: 'create',
          requestResourceData: resultWithStudentId,
        });
        errorEmitter.emit('permission-error', permissionError);
      });

      // Daily Streak Logic
      const todayStr = getTodayDateString();
      if (student.lastTestDate !== todayStr) {
          const newStreak = isYesterday(student.lastTestDate || '') ? (student.currentStreak || 0) + 1 : 1;
          setStudent({
              lastTestDate: todayStr,
              currentStreak: newStreak,
          });
      }
    }
  }, [user, firestore, student]);

  const setStudent = useCallback((studentData: Partial<Student>) => {
    if (user && firestore) {
      const studentDocRef = doc(firestore, 'students', user.uid);
      setDoc(studentDocRef, studentData, { merge: true }).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: studentDocRef.path,
          operation: 'update',
          requestResourceData: studentData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
    }
  }, [user, firestore]);


  const logout = useCallback(() => {
    if (auth) {
      auth.signOut().then(() => {
        setUser(null);
        setStudentState(null);
        setTestResults(null);
        router.push('/login');
      });
    }
  }, [auth, router]);

  const isStudentLoading = isAuthLoading || isDataLoading;

  const value = useMemo(() => ({
    student,
    setStudent,
    addTestResult,
    testResults,
    logout,
    isStudentLoading,
    user
  }), [student, setStudent, addTestResult, testResults, logout, isStudentLoading, user]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
