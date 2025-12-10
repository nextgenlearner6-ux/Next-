'use client';

import {useContext} from 'react';
import {AppContext} from '@/context/app-context';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {Badge} from '@/components/ui/badge';
import {PlaceHolderImages} from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { TestResult } from '@/lib/types';
import { RefreshCw, Loader2, Pencil, Coins, Flame, Trophy } from 'lucide-react';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { useCollection }from '@/firebase/firestore/use-collection';
import { collection, query, orderBy } from 'firebase/firestore';


function getInitials(name: string) {
  if (!name) return '';
  return name
    .split(' ')
    .map(n => n[0])
    .join('');
}

export default function ProfilePage() {
  const { student, isStudentLoading } = useContext(AppContext);
  const router = useRouter();
  const { firestore } = useFirebase();

  const performanceQuery = useMemoFirebase(
    () => (firestore && student?.id ? query(collection(firestore, 'students', student.id, 'performance'), orderBy('date', 'desc')) : null),
    [firestore, student?.id]
  );
  
  const { data: testResults, isLoading: isResultsLoading } = useCollection<TestResult>(performanceQuery);
  
  const handleReattempt = (result: TestResult) => {
    if(!result.testId) return;
    router.push(`/dashboard/tests/take/${result.class}/${result.subject.toLowerCase()}/${result.testId}`);
  }

  const avatarImage = student?.photoUrl || PlaceHolderImages.find(img => img.id === "profile-avatar")?.imageUrl;

  const totalTests = testResults?.length || 0;
  const averageScore =
    totalTests > 0
      ? testResults!.reduce((acc, r) => acc + r.percentage, 0) / totalTests
      : 0;

  const subjectPerformance: {[key: string]: {scores: number[]; count: number}} = {};
  testResults?.forEach(result => {
    if (!subjectPerformance[result.subject]) {
      subjectPerformance[result.subject] = {scores: [], count: 0};
    }
    subjectPerformance[result.subject].scores.push(result.percentage);
    subjectPerformance[result.subject].count++;
  });

  let bestSubject = 'N/A';
  let bestAvg = 0;
  for (const subject in subjectPerformance) {
    const avg = subjectPerformance[subject].scores.reduce((a, b) => a + b, 0) / subjectPerformance[subject].count;
    if (avg > bestAvg) {
      bestAvg = avg;
      bestSubject = subject;
    }
  }

  if (isStudentLoading || !student) {
    return (
       <div className="flex h-full items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
       <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
        <CardHeader className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
                <Avatar className="h-24 w-24">
                    {avatarImage && <AvatarImage src={avatarImage} alt={student.name} />}
                    <AvatarFallback className="text-3xl">
                    {getInitials(student.name)}
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <CardTitle className="text-3xl font-bold">{student.name}</CardTitle>
                    <CardDescription className="text-lg">
                    Class {student.class} | {student.school}
                    </CardDescription>
                </div>
            </div>
           <Button variant="outline" onClick={() => router.push('/dashboard/settings')}>
             <Pencil className="mr-2 h-4 w-4" />
             Edit Profile
           </Button>
        </CardHeader>
      </Card>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Performance Overview</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5">
          <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
            <CardHeader>
              <CardTitle>Total Tests Taken</CardTitle>
              <CardDescription className="text-4xl font-bold">
                {totalTests}
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
            <CardHeader>
              <CardTitle>Average Score</CardTitle>
              <CardDescription className="text-4xl font-bold">
                {averageScore.toFixed(1)}%
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
            <CardHeader>
              <CardTitle>Best Subject</CardTitle>
              <CardDescription className="text-4xl font-bold">
                {bestSubject}
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-orange-400/20 backdrop-blur-sm shadow-orange-500">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Flame className="text-orange-500"/>
                 Current Streak
               </CardTitle>
               <CardDescription className="text-4xl font-bold text-orange-500">
                 {student.currentStreak || 0} days
               </CardDescription>
             </CardHeader>
           </Card>
          <Card className="bg-yellow-400/20 backdrop-blur-sm shadow-yellow-500">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Coins className="text-yellow-500"/>
                 Total Coins
               </CardTitle>
               <CardDescription className="text-4xl font-bold text-yellow-500">
                 {student.coins || 0}
               </CardDescription>
             </CardHeader>
           </Card>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Detailed Performance</h2>
        <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
          <CardContent className="pt-6">
            {isResultsLoading ? (
               <div className="flex justify-center items-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
               </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Percentage</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testResults && testResults.length > 0 ? (
                    testResults.map((result, index) => (
                      <TableRow key={result.id || index}>
                        <TableCell className="font-medium">{result.testName}</TableCell>
                        <TableCell>{result.subject}</TableCell>
                        <TableCell>{`${result.score}/${result.total}`}</TableCell>
                        <TableCell>
                          <Badge variant={result.percentage >= 80 ? 'default' : result.percentage < 50 ? 'destructive' : 'secondary'}>
                            {result.percentage.toFixed(1)}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(result.date).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {result.testId && (
                            <Button variant="outline" size="sm" onClick={() => handleReattempt(result)}>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Re-attempt
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No tests taken yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
