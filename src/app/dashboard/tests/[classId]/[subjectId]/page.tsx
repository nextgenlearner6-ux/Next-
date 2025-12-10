'use client';

import {useRouter, useParams} from 'next/navigation';
import {Card, CardContent} from '@/components/ui/card';
import {ClipboardCheck, ArrowLeft, ChevronRight} from 'lucide-react';
import { classSubjects } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function TestListPage() {
  const router = useRouter();
  const params = useParams();

  const classId = params.classId as string;
  const subjectId = params.subjectId as string;

  const subject = classSubjects
    .find(c => c.class === classId)?.subjects
    .find(s => s.id.toLowerCase() === subjectId.toLowerCase());
    
  const chaptersForSubject = subject?.chapters || [];

  const handleChapterClick = (chapterId: string) => {
    router.push(`/dashboard/tests/${classId}/${subjectId}/${chapterId}`);
  };
  
  const handleBack = () => {
    router.push(`/dashboard/tests/${classId}`);
  }

  return (
      <div className="flex flex-col gap-8 p-4 md:p-8">
          <header>
              <Button variant="ghost" onClick={handleBack} className="mb-4">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to Subjects
              </Button>
              <h1 className="text-3xl font-bold">Select a Chapter for {subject?.name}</h1>
              <p className="text-muted-foreground">Choose a chapter to see available test difficulties.</p>
          </header>

          {chaptersForSubject.length > 0 ? (
            <div className="flex flex-col gap-3">
                {chaptersForSubject.map(chapter => (
                    <Card
                        key={chapter.id}
                        onClick={() => handleChapterClick(chapter.id)}
                        className={`bg-card/60 backdrop-blur-sm shadow-primary flex justify-between items-center cursor-pointer transform-gpu transition-all duration-300 ease-in-out hover:bg-primary/10 hover:shadow-primary`}
                    >
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                <ClipboardCheck className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="font-semibold">{chapter.name}</p>
                              <p className="text-sm text-muted-foreground">{subject?.name}</p>
                            </div>
                        </CardContent>
                         <div className="pr-4">
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </div>
                    </Card>
                ))}
            </div>
          ) : (
             <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
                <CardContent className="p-6 text-center">
                    <p>No chapters available for this subject yet. Please check back later.</p>
                </CardContent>
            </Card>
          )}
      </div>
  );
}
