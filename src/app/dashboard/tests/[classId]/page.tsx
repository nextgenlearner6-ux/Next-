'use client';

import {useRouter, useParams} from 'next/navigation';
import {Card, CardContent} from '@/components/ui/card';
import { ArrowLeft, Calculator, BookOpen, ChevronRight } from 'lucide-react';
import { classSubjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const iconMap: { [key: string]: React.ElementType } = {
    Calculator,
    BookOpen,
};


export default function TestSubjectsPage() {
  const router = useRouter();
  const params = useParams();

  const classId = params.classId as string;

  const subjectsData = classSubjects.find(c => c.class === classId);

  const handleBack = () => {
    router.push('/dashboard/tests');
  }

  return (
      <div className="flex flex-col gap-8 p-4 md:p-8">
          <header>
              <Button variant="ghost" onClick={handleBack} className="mb-4">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to Classes
              </Button>
              <h1 className="text-3xl font-bold">Select a Subject for Class {classId}</h1>
              <p className="text-muted-foreground">Choose a subject to see available tests.</p>
          </header>

          <div className="flex flex-col gap-3">
              {subjectsData ? subjectsData.subjects.map(subject => {
                const Icon = iconMap[subject.icon];
                return (
                  <Link href={`/dashboard/tests/${classId}/${subject.id.toLowerCase()}`} key={subject.id}>
                    <Card
                        className="cursor-pointer bg-card/60 backdrop-blur-sm shadow-primary transform-gpu transition-all duration-300 ease-in-out hover:bg-primary/10 hover:shadow-primary"
                    >
                        <CardContent className="flex items-center justify-between p-4">
                          <div className='flex items-center gap-4'>
                            {Icon && (
                              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                  <Icon className="h-6 w-6" />
                              </div>
                            )}
                            <div>
                              <p className="text-lg font-semibold">{subject.name}</p>
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </CardContent>
                    </Card>
                  </Link>
                )
              }) : (
                <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
                   <CardContent className="p-6 text-center">
                       <p>No subjects found for this class.</p>
                   </CardContent>
               </Card>
              )}
          </div>
      </div>
  );
}
