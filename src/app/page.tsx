'use client';

import { useContext, useEffect } from 'react';
import { useRouter }from 'next/navigation';
import { AppContext } from '@/context/app-context';
import { Loader2 } from 'lucide-react';


export default function RootPage() {
    const router = useRouter();
    const { user, isStudentLoading } = useContext(AppContext);

    useEffect(() => {
        if (!isStudentLoading) {
            if (user) {
                router.replace('/dashboard');
            } else {
                router.replace('/login');
            }
        }
    }, [user, isStudentLoading, router]);

    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
}
