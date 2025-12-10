'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { BookCopy, ChevronRight } from 'lucide-react';

const classes = [
  { id: '5th', name: 'Class 5th' },
  { id: '6th', name: 'Class 6th' },
  { id: '7th', name: 'Class 7th' },
  { id: '8th', name: 'Class 8th' },
  { id: '9th', name: 'Class 9th' },
  { id: '10th', name: 'Class 10th' },
];

export default function TestClassesPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold">Select a Class to View Tests</h1>
        <p className="text-muted-foreground">Choose a class to see the available subjects for tests.</p>
      </header>

      <section>
        <div className="flex flex-col gap-3">
          {classes.map(c => (
            <Link href={`/dashboard/tests/${c.id}`} key={c.id}>
              <Card 
                className="transform-gpu cursor-pointer bg-card/60 backdrop-blur-sm transition-all duration-300 ease-in-out hover:bg-primary/10 hover:shadow-primary"
              >
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <BookCopy className="h-6 w-6" />
                    </div>
                    <p className="font-semibold text-lg">{c.name}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
