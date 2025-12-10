'use client';

import {useRouter, useParams} from 'next/navigation';
import {Card} from '@/components/ui/card';
import {ArrowLeft, ShieldCheck, Star, BrainCircuit} from 'lucide-react';
import { mockTests, classSubjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Difficulty = 'Easy' | 'Medium' | 'Hard';

const difficultyLevels: { level: Difficulty; icon: React.ElementType, color: string }[] = [
    { level: 'Easy', icon: ShieldCheck, color: 'text-green-500' },
    { level: 'Hard', icon: BrainCircuit, color: 'text-red-500' },
]

export default function TestDifficultyPage() {
  const router = useRouter();
  const params = useParams();

  const classId = params.classId as string;
  const subjectId = params.subjectId as string;
  const chapterId = params.chapterId as string;

  const subject = classSubjects
    .find(c => c.class === classId)?.subjects
    .find(s => s.id.toLowerCase() === subjectId.toLowerCase());
  
  const chapter = subject?.chapters?.find(c => c.id === chapterId);

  const availableTests = mockTests
    .flatMap(c => c.tests)
    .filter(t => t.chapterId === chapterId && t.subject.toLowerCase() === subjectId.toLowerCase());

  const handleDifficultyClick = (difficulty: Difficulty) => {
    const test = availableTests.find(t => t.difficulty === difficulty);
    if(test) {
        router.push(`/dashboard/tests/take/${classId}/${subjectId}/${test.id}`);
    }
  };
  
  const handleBack = () => {
    router.push(`/dashboard/tests/${classId}/${subjectId}`);
  }

  return (
      <div className="flex flex-col gap-8 p-4 md:p-8">
          <header>
              <Button variant="ghost" onClick={handleBack} className="mb-4">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to Chapters
              </Button>
              <h1 className="text-3xl font-bold">Select Difficulty</h1>
              <p className="text-muted-foreground">Choose a difficulty for "{chapter?.name}".</p>
          </header>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {difficultyLevels.map(({level, icon: Icon, color}) => {
                const isAvailable = availableTests.some(t => t.difficulty === level);
                return (
                    <Card
                        key={level}
                        onClick={() => isAvailable && handleDifficultyClick(level)}
                        className={cn(
                            "bg-card/60 backdrop-blur-sm shadow-primary flex flex-col items-center justify-center p-6 text-center transition-all duration-300 ease-in-out",
                            isAvailable ? "cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/50" : "cursor-not-allowed opacity-50"
                        )}
                    >
                        <Icon className={cn("h-12 w-12 mb-3", color)} />
                        <h2 className="text-xl font-bold mb-1">{level}</h2>
                        {!isAvailable && <p className="text-xs text-muted-foreground">(Coming Soon)</p>}
                    </Card>
                )
            })}
        </div>

      </div>
  );
}
