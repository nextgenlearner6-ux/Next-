'use client';

import {useRouter, useParams} from 'next/navigation';
import {Card, CardContent} from '@/components/ui/card';
import {ClipboardCheck, ArrowLeft, PlayCircle} from 'lucide-react';
import { mockTests, classSubjects } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function TestListPage() {
  const router = useRouter();
  const params = useParams();

  const classId = params.classId as string;
  const subjectId = params.subjectId as string;

  const subject = classSubjects
    .find(c => c.class === classId)?.subjects
    .find(s => s.id.toLowerCase() === subjectId.toLowerCase());

  const testsForSubject = mockTests
    .find(c => c.class === classId)?.tests
    .filter(t => t.subject.toLowerCase() === subjectId.toLowerCase()) || [];

  const handleTestClick = (testId: string) => {
    router.push(`/dashboard/test/take/${classId}/${subjectId}/${testId}`);
  };
  
  const handleBack = () => {
    router.push(`/dashboard/test/${classId}`);
  }

  return (
      <div className="flex flex-col gap-8 p-4 md:p-8">
          <header>
              <Button variant="ghost" onClick={handleBack} className="mb-4">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to Subjects
              </Button>
              <h1 className="text-3xl font-bold">Available Tests for {subject?.name}</h1>
              <p className="text-muted-foreground">Choose a test to start.</p>
          </header>

          {testsForSubject.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {testsForSubject.map(test => (
                    <Card
                        key={test.id}
                        onClick={() => handleTestClick(test.id)}
                        className="cursor-pointer bg-card/60 backdrop-blur-sm shadow-primary flex flex-col justify-between"
                    >
                        <CardContent className="flex items-start gap-4 p-4">
                            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                <ClipboardCheck className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="font-semibold">{test.title}</p>
                              <p className="text-sm text-muted-foreground">{test.subject}</p>
                            </div>
                        </CardContent>
                        <div className="flex items-center justify-end p-4 pt-0">
                           <Button size="sm">
                                <PlayCircle className="mr-2 h-4 w-4" />
                                Start Test
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
          ) : (
             <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
                <CardContent className="p-6 text-center">
                    <p>No tests available for this subject yet. Please check back later.</p>
                </CardContent>
            </Card>
          )}
      </div>
  );
}
