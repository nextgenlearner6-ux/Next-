'use client';

import { useState }from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { UserOptions } from 'jspdf-autotable';
import { useCollection } from "@/firebase/firestore/use-collection";
import { useFirebase, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Student, TestResult } from "@/lib/types";
import { Loader2, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from './logo';
import { Separator } from './ui/separator';

interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: UserOptions) => jsPDF;
}

interface StudentReportCardProps {
    student: Student;
}

function getInitials(name: string) {
  if (!name) return '';
  return name
    .split(' ')
    .map(n => n[0])
    .join('');
}

const formatTime = (totalSeconds: number = 0) => {
    if (!totalSeconds || totalSeconds < 0) return 'N/A';
    const totalMinutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minutes = totalMinutes % 60;
    
    let timeString = '';
    if (minutes > 0) timeString += `${minutes}m `;
    timeString += `${seconds}s`;
    
    return timeString.trim();
};

export function StudentReportCard({ student }: StudentReportCardProps) {
    const { firestore } = useFirebase();
    const [isDownloading, setIsDownloading] = useState(false);

    const performanceQuery = useMemoFirebase(
        () => (firestore && student.id ? query(collection(firestore, 'students', student.id, 'performance'), orderBy('date', 'desc')) : null),
        [firestore, student.id]
    );

    const { data: testResults, isLoading } = useCollection<TestResult>(performanceQuery);
    
    const handleDownload = async () => {
        if (!testResults || testResults.length === 0) return;
        setIsDownloading(true);

        try {
            const doc = new jsPDF() as jsPDFWithAutoTable;
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 15;

            // --- Styles ---
            const primaryColor = '#2874a6';
            const textColor = '#34495e';
            const mutedColor = '#7f8c8d';

            // --- Header ---
            doc.setFontSize(22);
            doc.setTextColor(primaryColor);
            doc.setFont('helvetica', 'bold');
            doc.text('Student Performance Report', margin, margin + 8);
            
            doc.setFontSize(10);
            doc.setTextColor(mutedColor);
            doc.setFont('helvetica', 'normal');
            doc.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth - margin, margin + 8, { align: 'right' });
            
            // --- Line Separator ---
            doc.setDrawColor(primaryColor);
            doc.setLineWidth(0.5);
            doc.line(margin, margin + 15, pageWidth - margin, margin + 15);

            // --- Student Info ---
            let y = margin + 30;
            doc.setFontSize(18);
            doc.setTextColor(textColor);
            doc.setFont('helvetica', 'bold');
            doc.text(student.name, margin, y);
            
            y += 7;
            doc.setFontSize(12);
            doc.setTextColor(mutedColor);
            doc.setFont('helvetica', 'normal');
            doc.text(`Class: ${student.class} | School: ${student.school}`, margin, y);

            // --- Performance Overview ---
            y += 20;
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(primaryColor);
            doc.text('Performance Overview', margin, y);
            y += 8;

            const totalTests = testResults.length;
            const averageScore = totalTests > 0 ? testResults.reduce((acc, r) => acc + r.percentage, 0) / totalTests : 0;
            const bestSubjectData = () => {
                 const subjectPerformance: {[key: string]: {scores: number[]; count: number}} = {};
                testResults.forEach(result => {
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
                return bestSubject;
            };

            const summaryText = `Total Tests: ${totalTests}    |    Average Score: ${averageScore.toFixed(1)}%    |    Best Subject: ${bestSubjectData()}`;
            doc.setFontSize(12);
            doc.setTextColor(textColor);
            doc.text(summaryText, margin, y);

             // --- Detailed Report Table ---
            y += 15;
            doc.autoTable({
                startY: y,
                head: [['Test Name', 'Subject', 'Score', 'Percentage', 'Time Taken', 'Date']],
                body: testResults.map(r => [
                    r.testName,
                    r.subject,
                    r.total ? `${r.score}/${r.total}`: `${r.score}`,
                    `${r.percentage.toFixed(1)}%`,
                    formatTime(r.timeTaken),
                    r.date ? new Date(r.date).toLocaleDateString() : 'N/A'
                ]),
                theme: 'grid',
                headStyles: { fillColor: [40, 116, 166] }, // Primary color
                didDrawPage: (data) => {
                  // Footer on each page
                  const pages = doc.internal.pages;
                  const pageCount = Object.keys(pages).length;
                  doc.setFontSize(10);
                  doc.setTextColor(mutedColor);
                  doc.text(`Page ${data.pageNumber} of ${pageCount}`, data.settings.margin.left, doc.internal.pageSize.getHeight() - 10);
                }
            });


            doc.save(`report-${student.name?.replace(/\s+/g, '-')}.pdf`);

        } catch (error) {
            console.error("Failed to download PDF", error);
        } finally {
            setIsDownloading(false);
        }
    };


    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-8">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!testResults || testResults.length === 0) {
        return <p className="text-center text-muted-foreground p-4">No test results found for this student.</p>;
    }
    
    const totalTests = testResults.length;
    const averageScore = totalTests > 0 ? testResults.reduce((acc, r) => acc + r.percentage, 0) / totalTests : 0;
    const avatarImage = student?.photoUrl || PlaceHolderImages.find(img => img.id === "profile-avatar")?.imageUrl;
    const scoreColor = averageScore >= 80 ? 'text-green-600' : averageScore >= 50 ? 'text-yellow-500' : 'text-red-600';

    const subjectPerformance: {[key: string]: {scores: number[]; count: number}} = {};
    testResults.forEach(result => {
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


    return (
        <div className="bg-muted/30 p-4 rounded-lg">
            <div id={`report-${student.id}`} className="bg-background p-6 rounded-lg shadow-md font-sans">
                 <header className="flex flex-col sm:flex-row justify-between items-center mb-6 text-center sm:text-left">
                    <Logo />
                    <div className="mt-4 sm:mt-0 text-right">
                        <h1 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                            {student.school}
                        </h1>
                        <p className="text-sm text-muted-foreground">Student Performance Report</p>
                    </div>
                </header>

                <Separator className="my-6 bg-primary/20" />
                
                <div className="flex flex-col items-center md:flex-row md:items-start gap-6 mb-6">
                    <Avatar className="h-28 w-28 border-4 border-primary/20">
                        {avatarImage && <AvatarImage src={avatarImage} alt={student.name} />}
                        <AvatarFallback className="text-3xl">
                            {getInitials(student.name)}
                        </AvatarFallback>
                    </Avatar>
                    <div className='text-center md:text-left'>
                        <h2 className="text-2xl font-bold text-foreground">{student.name}</h2>
                        <p className="text-muted-foreground">Class: {student.class}</p>
                    </div>
                </div>

                <section>
                    <h3 className="mb-4 text-lg font-bold">Performance Overview</h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                        <CardTitle className="text-sm font-medium">Total Tests Taken</CardTitle>
                        <CardContent className="p-0 pt-2">
                             <p className="text-3xl font-bold">
                                {totalTests}
                            </p>
                        </CardContent>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                        <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                         <CardContent className="p-0 pt-2">
                            <p className={`text-3xl font-bold ${scoreColor}`}>
                                {averageScore.toFixed(1)}%
                            </p>
                        </CardContent>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                        <CardTitle className="text-sm font-medium">Best Subject</CardTitle>
                        <CardContent className="p-0 pt-2">
                            <p className="text-3xl font-bold">
                                {bestSubject}
                            </p>
                        </CardContent>
                        </CardHeader>
                    </Card>
                    </div>
                </section>

                <section className='mt-6'>
                    <h3 className="mb-4 text-lg font-bold">Detailed Performance</h3>
                    <Card>
                    <CardContent className="pt-6">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Test Name</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Percentage</TableHead>
                            <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {testResults.map((result, index) => (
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
                                </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </CardContent>
                    </Card>
                </section>
            </div>
            <div className="flex justify-end mt-4">
                 <Button 
                    onClick={handleDownload}
                    disabled={isDownloading}
                >
                    {isDownloading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Download className="mr-2 h-4 w-4" />
                    )}
                    Download Report
                </Button>
            </div>
        </div>
    )
}
