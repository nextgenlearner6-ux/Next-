'use client';

import { Student, TestResult } from '@/lib/types';
import { Logo } from './logo';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Award } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TestResultReportProps {
  student: Student | null;
  result: TestResult | null;
  timeTaken: number;
}

const formatTime = (totalSeconds: number) => {
    if (totalSeconds < 0) totalSeconds = 0;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minutes = totalMinutes % 60;
    
    let timeString = '';
    if (minutes > 0) timeString += `${minutes}m `;
    timeString += `${seconds}s`;
    
    return timeString.trim();
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('');
}


export function TestResultReport({ student, result, timeTaken }: TestResultReportProps) {
  if (!student || !result) {
    return null;
  }

  const avatarImage = student?.photoUrl || PlaceHolderImages.find(img => img.id === "profile-avatar")?.imageUrl;
  const scoreColor = result.percentage >= 80 ? 'text-green-600' : result.percentage >= 50 ? 'text-yellow-500' : 'text-red-600';
  const scoreBgColor = result.percentage >= 80 ? 'bg-green-100 dark:bg-green-900/50' : result.percentage >= 50 ? 'bg-yellow-100 dark:bg-yellow-900/50' : 'bg-red-100 dark:bg-red-900/50';

  return (
    <div id="test-report" className="w-full max-w-4xl bg-background p-4 sm:p-6 md:p-8 font-body">
      <div className="border-2 border-primary p-6 rounded-lg shadow-2xl shadow-primary/20 relative overflow-hidden bg-card">
        {/* Ornaments */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-br-full -z-0"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/10 rounded-tl-full -z-0"></div>
        
        <div className="relative z-10">
          <header className="flex flex-col sm:flex-row justify-between items-center mb-6 text-center sm:text-left">
              <div className="flex items-center gap-3">
                  <Logo />
              </div>
              <div className="mt-4 sm:mt-0 text-right">
                  <h1 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                      {student.school}
                  </h1>
                  <p className="text-sm text-muted-foreground">Official Test Report</p>
              </div>
          </header>

          <Separator className="my-6 bg-primary/20" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="flex flex-col items-center md:items-start col-span-1 md:col-span-1">
                  <Avatar className="h-28 w-28 mb-3 border-4 border-primary/20">
                      {avatarImage && <AvatarImage src={avatarImage} alt={student.name} />}
                      <AvatarFallback className="text-3xl">
                          {getInitials(student.name)}
                      </AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold text-foreground">{student.name}</h2>
                  <p className="text-muted-foreground">Class: {student.class}</p>
              </div>
              <div className="col-span-1 md:col-span-2 text-sm grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                  <div className="space-y-1">
                      <p className="font-semibold text-muted-foreground">Test Name:</p>
                      <p className="font-bold text-base text-foreground">{result.testName}</p>
                  </div>
                   <div className="space-y-1">
                      <p className="font-semibold text-muted-foreground">Subject:</p>
                      <p className="font-bold text-base text-foreground">{result.subject}</p>
                  </div>
                  <div className="space-y-1">
                      <p className="font-semibold text-muted-foreground">Date of Test:</p>
                      <p className="font-bold text-base text-foreground">{new Date(result.date).toLocaleDateString()}</p>
                  </div>
                  <div className="space-y-1">
                      <p className="font-semibold text-muted-foreground">Time Taken:</p>
                      <p className="font-bold text-base text-foreground">{formatTime(timeTaken)}</p>
                  </div>
              </div>
          </div>

          <Separator className="my-6 bg-primary/20" />

          <h3 className="text-xl font-bold text-center mb-4 text-primary">Performance Summary</h3>
          <div className={`grid grid-cols-2 gap-4 rounded-lg p-4 ${scoreBgColor}`}>
              <div className="text-center">
                  <p className="text-sm font-semibold text-muted-foreground">Score</p>
                  <p className={`text-4xl font-bold ${scoreColor}`}>
                      {result.score} / {result.total}
                  </p>
              </div>
              <div className="text-center">
                  <p className="text-sm font-semibold text-muted-foreground">Percentage</p>
                  <p className={`text-4xl font-bold ${scoreColor}`}>{result.percentage.toFixed(1)}%</p>
              </div>
          </div>

          <div className="flex flex-col items-center justify-center mt-8">
            <Award className={`h-20 w-20 ${scoreColor} mb-2`} />
            <p className="text-center text-lg font-semibold">{result.percentage >= 80 ? "Excellent Performance!" : result.percentage >= 50 ? "Good Effort!" : "Further Practice Recommended"}</p>
            <p className="text-xs text-muted-foreground mt-1">This is a system-generated report. © NextGen Learner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
