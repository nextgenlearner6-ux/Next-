'use client';

import {useContext} from 'react';
import Link from 'next/link';
import {AppContext} from '@/context/app-context';
import {Card, CardContent} from '@/components/ui/card';
import { Home, BookCopy } from 'lucide-react';
import { useRouter } from 'next/navigation';

const classes = [
  {id: '5th', name: 'Class 5th'},
  {id: '6th', name: 'Class 6th'},
  {id: '7th', name: 'Class 7th'},
  {id: '8th', name: 'Class 8th'},
  {id: '9th', name: 'Class 9th'},
  {id: '10th', name: 'Class 10th'},
];

export default function SubjectsPage() {
  const {student, setStudent} = useContext(AppContext);
  const router = useRouter();

  const handleClassClick = (classId: string) => {
    if (student && setStudent) {
      setStudent({...student, class: classId});
    }
    router.push(`/dashboard/subjects/${classId}`);
  };

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold">Select a Class</h1>
        <p className="text-muted-foreground">Choose a class to see the available subjects.</p>
      </header>

      <section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {classes.map(c => (
            <Card
              key={c.id}
              onClick={() => handleClassClick(c.id)}
              className="cursor-pointer bg-card/60 backdrop-blur-sm shadow-primary"
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <BookCopy className="h-8 w-8" />
                </div>
                <p className="text-lg font-semibold">{c.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
