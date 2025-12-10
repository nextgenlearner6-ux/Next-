'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { classSubjects, chapterExplanations, modalVerbs, causativeVerbs, mockTests } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowLeft, PlayCircle, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Chapter, Subject } from '@/lib/types';
import { cn } from '@/lib/utils';

type Language = 'English' | 'Urdu' | 'Marathi';

export default function ChapterDetailPage() {
    const params = useParams();
    const router = useRouter();
    const classId = params.classId as string;
    const subjectId = params.subjectId as string;
    const chapterId = params.chapterId as string;

    const [language, setLanguage] = useState<Language>('English');

    const classData = classSubjects.find(c => c.class === classId);
    const subject: Subject | undefined = classData?.subjects.find(s => s.id === subjectId);
    const chapter: Chapter | undefined = subject?.chapters?.find(c => c.id === chapterId);
    
    // If it's a chapter with sub-chapters, we handle it differently.
    if (chapter?.hasSubChapters) {
        const subChapters = chapter.id === 'modal-verbs' 
            ? modalVerbs 
            : chapter.id === 'causative-verbs' 
            ? causativeVerbs 
            : [];

        const handleSubChapterClick = (subChapterId: string) => {
            router.push(`/dashboard/subjects/${classId}/${subjectId}/${chapterId}/${subChapterId}`);
        };
        
        return (
            <div className="flex flex-col gap-8 p-4 md:p-8">
                <header>
                    <Button variant="ghost" onClick={() => router.back()} className="mb-4">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Chapters
                    </Button>
                    <h1 className="text-4xl font-bold">{chapter.name}</h1>
                    <p className="text-muted-foreground">Select a topic to learn more.</p>
                </header>
                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {subChapters.map(subChapter => (
                        <Card
                            key={subChapter.id}
                            onClick={() => handleSubChapterClick(subChapter.id)}
                            className="cursor-pointer flex flex-col justify-between shadow-primary bg-card/60 backdrop-blur-sm transform-gpu transition-all duration-300 ease-in-out hover:-translate-y-1"
                        >
                            <CardContent className="flex items-start gap-4 p-4">
                                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                    <BookOpen className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="font-semibold">{subChapter.name}</p>
                                    <p className="text-sm text-muted-foreground">{chapter.name.slice(0, -1)}</p>
                                </div>
                            </CardContent>
                            <div className="flex items-center justify-end p-4 pt-0">
                                <Button size="sm">
                                    <PlayCircle className="mr-2 h-4 w-4" />
                                    Learn
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    // Default behavior for chapters without sub-chapters
    const explanation = chapterExplanations[chapterId];
    const testAvailable = mockTests.some(c => c.class === classId && c.tests.some(t => t.chapterId === chapterId));

    const handleBack = () => {
        router.back();
    };
    
    const handleStartTest = () => {
        router.push(`/dashboard/tests/${classId}/${subjectId}/${chapterId}`);
    };

    if (!chapter || !explanation) {
        return (
            <div className="flex flex-col gap-8 p-4 md:p-8">
                 <Button variant="ghost" onClick={handleBack} className="mb-4 self-start">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <p>Chapter details not found.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <Button variant="ghost" onClick={handleBack} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <h1 className="text-4xl font-bold">{chapter.name}</h1>
                <p className="text-muted-foreground">Detailed Explanation</p>
            </header>
            
            <Card className="shadow-primary bg-card/60 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Explanation</CardTitle>
                    <div className="flex gap-2 pt-2">
                        {(['English', 'Urdu', 'Marathi'] as Language[]).map(lang => (
                            <Button
                                key={lang}
                                variant={language === lang ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setLanguage(lang)}
                            >
                                {lang}
                            </Button>
                        ))}
                    </div>
                </CardHeader>
                <CardContent>
                    <div className={cn("prose prose-lg max-w-none text-foreground dark:prose-invert", language === 'Urdu' && "prose-p:text-right prose-li:text-right prose-ul:text-right prose-ol:text-right")}
                         dir={language === 'Urdu' ? 'rtl' : 'ltr'}
                         lang={language === 'Urdu' ? 'ur' : (language === 'Marathi' ? 'mr' : 'en')}
                    >
                        <p className="text-xl leading-relaxed whitespace-pre-wrap">{explanation[language]}</p>
                    </div>
                </CardContent>
            </Card>

            {testAvailable && (
                <div className="flex justify-center mt-4">
                    <Button size="lg" onClick={handleStartTest} className="animate-pulse hover:animate-none">
                        <PlayCircle className="mr-2 h-5 w-5" />
                        Start Test
                    </Button>
                </div>
            )}
            {!testAvailable && (
                <div className="text-center">
                    <Badge variant="secondary">Test coming soon</Badge>
                </div>
            )}

        </div>
    );
}
