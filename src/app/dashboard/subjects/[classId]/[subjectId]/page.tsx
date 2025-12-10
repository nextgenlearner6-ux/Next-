'use client';

import { useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppContext } from '@/context/app-context';
import { classSubjects } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Book, PlayCircle } from 'lucide-react';
import { Subject, Chapter } from '@/lib/types';

export default function SubjectChaptersPage() {
    const { student } = useContext(AppContext);
    const params = useParams();
    const router = useRouter();
    const classId = params.classId as string;
    const subjectId = params.subjectId as string;

    const classData = classSubjects.find(c => c.class === classId);
    const subject: Subject | undefined = classData?.subjects.find(s => s.id.toLowerCase() === subjectId.toLowerCase());
    const chapters: Chapter[] | undefined = subject?.chapters;

    const handleChapterClick = (chapterId: string) => {
        router.push(`/dashboard/subjects/${classId}/${subjectId}/${chapterId}`);
    };
    
    const handleBack = () => {
        router.push(`/dashboard/subjects/${classId}`);
    }

    if (!student) {
        return null;
    }
    
    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <Button variant="ghost" onClick={handleBack} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Subjects
                </Button>
                <h1 className="text-3xl font-bold">Chapters for {subject?.name}</h1>
                <p className="text-muted-foreground">Choose a chapter to learn.</p>
            </header>

            <section>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {chapters && chapters.length > 0 ? chapters.map(chapter => {
                         return (
                            <Card
                                key={chapter.id}
                                className={'flex flex-col justify-between shadow-primary bg-card/60 backdrop-blur-sm'}
                            >
                                <CardContent className="flex items-start gap-4 p-4">
                                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                        <Book className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="font-semibold">{chapter.name}</p>
                                        <p className="text-sm text-muted-foreground">Chapter</p>
                                    </div>
                                </CardContent>
                                <div className="flex items-center justify-end p-4 pt-0">
                                    <Button size="sm" onClick={() => handleChapterClick(chapter.id)}>
                                        <PlayCircle className="mr-2 h-4 w-4" />
                                        Explore Chapter
                                    </Button>
                                </div>
                            </Card>
                        )
                    }) : (
                           <p>No chapters found for this subject.</p>
                        )
                    }
                </div>
            </section>
        </div>
    );
}
