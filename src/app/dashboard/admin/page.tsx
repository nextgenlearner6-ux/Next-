
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, Loader2, ShieldAlert, Download } from 'lucide-react';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, getDocs, where } from 'firebase/firestore';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { Student, TestResult } from '@/lib/types';
import { useContext, useMemo, useState } from 'react';
import { AppContext } from '@/context/app-context';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { StudentReportCard } from '@/components/student-report-card';
import { Button } from '@/components/ui/button';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { UserOptions } from 'jspdf-autotable';


// Extend jsPDF with the autoTable method
interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: UserOptions) => jsPDF;
}

const formatTime = (totalSeconds: number = 0): string => {
    if (!totalSeconds || totalSeconds < 0) return 'N/A';
    const totalMinutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minutes = totalMinutes % 60;
    
    let timeString = '';
    if (minutes > 0) timeString += `${minutes}m `;
    timeString += `${seconds}s`;
    
    return timeString.trim();
};

function AdminDashboard({ isAdmin }: { isAdmin: boolean }) {
  const { firestore } = useFirebase();
  const [loadingReport, setLoadingReport] = useState<{ class: string, difficulty: 'Easy' | 'Hard' } | null>(null);
  
  // CRITICAL: Only construct the query if we are an admin.
  // This prevents the hook from even attempting a query if the user is not an admin.
  const studentsQuery = useMemoFirebase(
    () => (firestore && isAdmin ? query(collection(firestore, 'students')) : null),
    [firestore, isAdmin]
  );
  
  // This hook will now only run the query if `studentsQuery` is not null.
  const { data: students, isLoading: areStudentsLoading } = useCollection<Student>(studentsQuery);

  const studentsByClass = useMemo(() => {
    if (!students) return {};
    return students.reduce((acc, student) => {
      const studentClassName = student.class || 'Unassigned';
      if (!acc[studentClassName]) {
        acc[studentClassName] = [];
      }
      acc[studentClassName].push(student);
      return acc;
    }, {} as {[key: string]: Student[]});
  }, [students]);

  const sortedClasses = Object.keys(studentsByClass).sort((a, b) => {
    const numA = parseInt(a, 10);
    const numB = parseInt(b, 10);
    const isNumA = !isNaN(numA);
    const isNumB = !isNaN(numB);

    if (isNumA && isNumB) {
        return numA - numB;
    }
    if (isNumA) {
        return -1; // Numbers come before non-numbers
    }
    if (isNumB) {
        return 1; // Non-numbers come after numbers
    }
    return a.localeCompare(b); // Sort non-numbers alphabetically
  });
  
  const handleDownloadClassReport = async (className: string, difficulty: 'Easy' | 'Hard') => {
    if (!firestore || !students) return;
    setLoadingReport({ class: className, difficulty });

    const studentsInClass = studentsByClass[className] || [];
    const allResults: (TestResult & { studentName: string })[] = [];

    try {
        for (const student of studentsInClass) {
            if (student.id) {
                const performanceCollectionRef = collection(firestore, 'students', student.id, 'performance');
                // Fetch all documents first, then filter in the client
                const performanceSnapshot = await getDocs(performanceCollectionRef);
                
                performanceSnapshot.forEach(doc => {
                    const data = doc.data() as TestResult;
                    
                    // Filter based on difficulty. If a result has no difficulty, treat it as 'Easy'.
                    const resultDifficulty = data.difficulty || 'Easy';
                    
                    if (resultDifficulty === difficulty) {
                        allResults.push({
                            id: doc.id,
                            studentName: student.name,
                            ...data
                        });
                    }
                });
            }
        }
    } catch (error) {
        console.error("Error fetching performance data:", error);
    } finally {
        setLoadingReport(null);
    }

    if (allResults.length === 0) {
        alert(`No results found for Class ${className} - ${difficulty} tests.`);
        return;
    }
    
    allResults.sort((a, b) => b.percentage - a.percentage);

    const doc = new jsPDF() as jsPDFWithAutoTable;

    const pageWidth = doc.internal.pageSize.getWidth();
    doc.setFontSize(20);
    doc.setTextColor(40, 116, 166);
    doc.text(`Class ${className} - ${difficulty} Performance Report`, pageWidth / 2, 20, { align: 'center' });
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth / 2, 25, { align: 'center' });

    doc.autoTable({
        startY: 35,
        head: [['Student Name', 'Test Name', 'Subject', 'Score', 'Percentage', 'Time Taken', 'Date']],
        body: allResults.map(r => [
            r.studentName,
            r.testName,
            r.subject,
            `${r.score}/${r.total || 0}`,
            `${r.percentage.toFixed(1)}%`,
            formatTime(r.timeTaken),
            r.date ? new Date(r.date).toLocaleDateString() : 'N/A'
        ]),
        theme: 'grid',
        headStyles: { fillColor: [40, 116, 166] },
        didDrawPage: (data) => {
          doc.setFontSize(10);
          doc.text(`Page ${data.pageNumber}`, data.settings.margin.left, doc.internal.pageSize.getHeight() - 10);
        }
    });

    doc.save(`class-${className}-${difficulty}-report.pdf`);
  };

  // Show loader only if we are supposed to be fetching data (i.e., we are admin)
  if (areStudentsLoading && isAdmin) {
    return (
     <div className="flex justify-center items-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
     </div>
    );
  }

  if (!isAdmin) {
    return (
      <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
          <CardContent className="pt-6">
              <div className="flex flex-col items-center justify-center p-8 text-center">
                  <ShieldAlert className="h-12 w-12 text-destructive mb-4" />
                  <h3 className="text-xl font-bold">Access Denied</h3>
                  <p className="text-muted-foreground">You do not have permission to view this page.</p>
              </div>
          </CardContent>
      </Card>
    );
  }

  // This case now only happens if the user is admin but there are no students.
  if (!students || students.length === 0) {
    return (
      <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
        <CardContent className="pt-6">
            <div className="text-center p-8 text-muted-foreground">
                No students found.
            </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Total Students</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold">{students.length}</p>
            </CardContent>
        </Card>
      {sortedClasses.map(className => (
        <Card key={className} className="bg-card/60 backdrop-blur-sm shadow-primary">
          <CardHeader>
              <div className='flex flex-wrap justify-between items-center gap-4'>
                <div>
                    <CardTitle>Class {className}</CardTitle>
                    <CardDescription>{studentsByClass[className].length} student(s)</CardDescription>
                </div>
                 <div className='flex gap-2'>
                    <Button
                        onClick={() => handleDownloadClassReport(className, 'Easy')}
                        disabled={loadingReport?.class === className && loadingReport?.difficulty === 'Easy'}
                        size="sm"
                    >
                        {loadingReport?.class === className && loadingReport?.difficulty === 'Easy' ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Download className="mr-2 h-4 w-4" />
                        )}
                        Download Easy Report
                    </Button>
                    <Button
                        onClick={() => handleDownloadClassReport(className, 'Hard')}
                        disabled={loadingReport?.class === className && loadingReport?.difficulty === 'Hard'}
                        size="sm"
                    >
                        {loadingReport?.class === className && loadingReport?.difficulty === 'Hard' ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Download className="mr-2 h-4 w-4" />
                        )}
                        Download Hard Report
                    </Button>
                 </div>
              </div>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {studentsByClass[className].map(student => (
                <AccordionItem value={student.id!} key={student.id}>
                  <AccordionTrigger className='hover:no-underline'>
                    <div className='flex justify-between w-full pr-4'>
                      <span className="font-medium">{student.name}</span>
                      <span className="text-muted-foreground text-sm">{student.school}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <StudentReportCard student={student} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}


export default function AdminPage() {
  const { student: currentStudent, isStudentLoading } = useContext(AppContext);
  
  if (isStudentLoading) {
    return (
      <div className="flex justify-center items-center p-8 h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // The isAdmin check is now definitive once loading is false.
  const isAdmin = !!currentStudent && currentStudent?.name?.trim() === 'Hafiz Taufique';

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
          <Users className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">View all student reports, grouped by class.</p>
        </div>
      </header>
      
      <AdminDashboard isAdmin={isAdmin} />

    </div>
  );
}
