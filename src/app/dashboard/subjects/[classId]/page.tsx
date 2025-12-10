
'use client';

import { useContext } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppContext } from '@/context/app-context';
import { classSubjects } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
    BookOpen,
};

export default function ClassSubjectsPage() {
    const { student } = useContext(AppContext);
    const params = useParams();
    const router = useRouter();
    const classId = params.classId as string;

    const subjectsData = classSubjects.find(c => c.class === classId);

    const handleSubjectClick = (subjectId: string) => {
        router.push(`/dashboard/subjects/${classId}/${subjectId}`);
    };

    const handleBack = () => {
        router.back();
    }

    if (!student) {
        return null;
    }

    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <Button variant="ghost" onClick={handleBack} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Classes
                </Button>
                <h1 className="text-3xl font-bold">Subjects for Class {classId}</h1>
                <p className="text-muted-foreground">Choose a subject to see available chapters.</p>
            </header>

            <section>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {subjectsData ? subjectsData.subjects.map(subject => {
                        const Icon = iconMap[subject.icon];
                        return (
                            <Card
                                key={subject.id}
                                onClick={() => handleSubjectClick(subject.id)}
                                className="cursor-pointer bg-card/60 backdrop-blur-sm shadow-primary"
                            >
                                <CardContent className="flex items-center gap-4 p-4">
                                    {Icon && (
                                        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                                            <Icon className="h-8 w-8" />
                                        </div>
                                    )}
                                    <p className="text-lg font-semibold">{subject.name}</p>
                                </CardContent>
                            </Card>
                        )
                    }) : (
                        <p>No subjects found for this class.</p>
                    )}
                </div>
            </section>
        </div>
    );
}
