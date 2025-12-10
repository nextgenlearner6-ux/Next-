'use client';
import {useState, useContext, useMemo, useEffect} from 'react';
import {useParams, useRouter} from 'next/navigation';
import {AppContext} from '@/context/app-context';
import {mockTests, type AppTest} from '@/lib/data';
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group';
import {Label} from '@/components/ui/label';
import {Progress} from '@/components/ui/progress';
import {CheckCircle2, XCircle, MessageSquareQuote, ArrowLeft, ArrowRight, Timer, Download, Loader2, Coins} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { TestResultReport } from '@/components/test-result-report';
import jsPDF from 'jspdf';
import { LocalizedText } from '@/lib/types';
import html2canvas from 'html2canvas';


const TEST_DURATION_SECONDS = 30 * 60; // 30 minutes

type Language = keyof LocalizedText;

export default function TestPage() {
  const router = useRouter();
  const params = useParams();
  const {student, addTestResult, testResults, setStudent} = useContext(AppContext);
  
  const classId = params.classId as string;
  const subjectId = params.subjectId as string;
  const testId = params.testId as string;

  const test: AppTest | undefined = useMemo(() => {
    const classTest = mockTests.find(t => t.class === classId);
    if (!classTest) return undefined;
    return classTest.tests.find(t => t.id.toLowerCase() === testId.toLowerCase() && t.subject.toLowerCase() === subjectId.toLowerCase());
  }, [classId, subjectId, testId]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: string}>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);
  const [timeTaken, setTimeTaken] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [language, setLanguage] = useState<Language>('English');
  const [explanationLanguage, setExplanationLanguage] = useState<Language>('English');
  const [showCoin, setShowCoin] = useState(false);

  const isEnglishGrammarTest = test?.subject === 'English';

  useEffect(() => {
    if (isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => clearInterval(timer);
  }, [isSubmitted]);
  
  useEffect(() => {
    setExplanationLanguage('English');
  }, [currentQuestionIndex]);


  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = async () => {
    const reportElement = document.getElementById('test-report');
    if (!reportElement || !student || !test) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(reportElement, { scale: 2 }); // Increase scale for better quality
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      
      let newCanvasWidth = pdfWidth;
      let newCanvasHeight = newCanvasWidth / ratio;

      if (newCanvasHeight > pdfHeight) {
          newCanvasHeight = pdfHeight;
          newCanvasWidth = newCanvasHeight * ratio;
      }
      
      const xOffset = (pdfWidth - newCanvasWidth) / 2;
      const yOffset = (pdfHeight - newCanvasHeight) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, newCanvasWidth, newCanvasHeight);
      pdf.save(`Test-Report-${student.name.replace(' ', '-')}-${test.title.replace(/ /g, '-')}.pdf`);

    } catch (error) {
      console.error("Failed to download PDF", error);
    } finally {
      setIsDownloading(false);
    }
  };

  if (!test || !test.questions || test.questions.length === 0) {
    return <div className="p-8 text-center">Test not found or has no questions.</div>;
  }

  const currentQuestion = test.questions[currentQuestionIndex];
  const totalQuestions = test.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isAnswered = selectedAnswers[currentQuestionIndex] !== undefined;

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleAnswerSelect = (value: string) => {
    if(isSubmitted || isAnswered) return;
    
    setSelectedAnswers(prev => ({...prev, [currentQuestionIndex]: value}));

    if (value === currentQuestion.correctAnswer && student && setStudent) {
      const newCoinCount = (student.coins || 0) + 1;
      setStudent({ ...student, coins: newCoinCount });
      
      // Play sound
      const audio = new Audio('/coin.mp3');
      audio.play();

      setShowCoin(true);
      setTimeout(() => setShowCoin(false), 1500); // Hide coin animation after 1.5s
    }
  };

  const handleSubmit = () => {
    if (isSubmitted || !test || !addTestResult) return;
    const finalTimeTaken = TEST_DURATION_SECONDS - timeLeft;
    setTimeTaken(finalTimeTaken);
    let score = 0;
    test.questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        score++;
      }
    });

    addTestResult({
      testId: test.id,
      testName: test.title,
      subject: test.subject,
      class: classId,
      score: score,
      total: totalQuestions,
      percentage: (score / totalQuestions) * 100,
      date: Date.now(),
      timeTaken: finalTimeTaken,
      difficulty: test.difficulty,
    });

    setIsSubmitted(true);
  };
  
  if (isSubmitted) {
     const lastResult = testResults && testResults.length > 0 ? testResults[testResults.length - 1] : null;

    return (
      <div className="flex flex-col items-center justify-center p-4">
        <TestResultReport student={student} result={lastResult} timeTaken={timeTaken} />
         <div className="flex flex-col gap-4 mt-4 items-center">
            <Button 
                onClick={handleDownload}
                disabled={isDownloading}
                size="lg" 
                className="animate-pulse hover:animate-none"
            >
                {isDownloading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                    <Download className="mr-2 h-5 w-5" />
                )}
                Download Report
            </Button>
            <Button variant="outline" onClick={() => router.push(`/dashboard/tests/${classId}/${test.subject.toLowerCase()}`)}>
                Take Another Test
            </Button>
            <Button variant="ghost" onClick={() => router.push('/dashboard/profile')}>View Profile</Button>
        </div>
      </div>
    );
  }
  
  if (!currentQuestion) {
      return <div className="p-8 text-center">Question could not be loaded.</div>;
  }

  return (
    <>
      <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center p-4">
        {showCoin && (
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
                <div className="coin-animation">
                    <Coins className="h-16 w-16 text-yellow-400" />
                </div>
                <style jsx>{`
                    @keyframes fly-to-profile {
                        0% {
                            transform: translate(0, 0) scale(1.5);
                            opacity: 1;
                        }
                        100% {
                            transform: translate(200px, -300px) scale(0);
                            opacity: 0;
                        }
                    }
                    .coin-animation {
                        animation: fly-to-profile 1.5s ease-in forwards;
                    }
                `}</style>
            </div>
        )}
        <Card className="w-full max-w-3xl bg-card/60 backdrop-blur-sm shadow-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">{test.title}</CardTitle>
              <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                <Timer className="h-4 w-4" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>
              {!isEnglishGrammarTest && (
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
              )}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm text-muted-foreground">{currentQuestionIndex + 1} / {totalQuestions}</span>
              <Progress value={progress} className="h-2 flex-1" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
              <p className="text-lg font-semibold" dir={language === 'Urdu' && !isEnglishGrammarTest ? 'rtl' : 'ltr'}>
                  {currentQuestion.question[isEnglishGrammarTest ? 'English' : language]}
              </p>
            <div className="space-y-4">
                <RadioGroup 
                value={selectedAnswers[currentQuestionIndex]}
                onValueChange={handleAnswerSelect}
                className="space-y-3"
                >
                {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswers[currentQuestionIndex] === option.English;
                    const isCorrect = currentQuestion.correctAnswer === option.English;
                    const isAnswered = selectedAnswers[currentQuestionIndex] !== undefined;

                    return (
                    <Label 
                        key={index} 
                        htmlFor={`option-${index}`}
                        dir={language === 'Urdu' && !isEnglishGrammarTest ? 'rtl' : 'ltr'}
                        className={cn(
                        "relative flex items-center gap-4 rounded-lg border p-4 text-base transition-all border-primary/50",
                        isAnswered ? "cursor-not-allowed" : "cursor-pointer hover:bg-primary/5",
                        isSelected && isCorrect && "border-green-600 bg-green-700/90 text-white dark:bg-green-800/90",
                        isSelected && !isCorrect && "border-red-600 bg-red-700/90 text-white dark:bg-red-800/90",
                        isAnswered && isCorrect && !isSelected && "border-green-600 bg-green-700/90 text-white dark:bg-green-800/90"
                        )}
                    >
                        <RadioGroupItem 
                        value={option.English} 
                        id={`option-${index}`}
                        disabled={isAnswered}
                        className={cn(
                            "h-5 w-5 border-2 border-primary/80",
                            (isSelected || (isAnswered && isCorrect)) && "bg-white border-white text-primary"
                        )}
                        />
                        <span>{option[isEnglishGrammarTest ? 'English' : language]}</span>
                        {isAnswered && isCorrect && isSelected && <CheckCircle2 className="ml-auto h-5 w-5 text-white" />}
                        {isAnswered && !isCorrect && isSelected && <XCircle className="ml-auto h-5 w-5 text-white" />}
                        {isAnswered && isCorrect && !isSelected && <CheckCircle2 className="ml-auto h-5 w-5 text-white" />}
                    </Label>
                    )
                })}
                </RadioGroup>
                
                {isAnswered && currentQuestion.explanation && (
                    <div className="flex justify-center pt-4">
                        <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                            <MessageSquareQuote className="mr-2 h-4 w-4" />
                            Show Explanation
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="shadow-primary">
                            <DialogHeader>
                            <DialogTitle>Explanation</DialogTitle>
                            </DialogHeader>
                            <div className="flex gap-2 mb-4">
                            {(['English', 'Urdu', 'Marathi'] as Language[]).map(lang => (
                                <Button
                                key={lang}
                                variant={explanationLanguage === lang ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setExplanationLanguage(lang)}
                                >
                                {lang}
                                </Button>
                            ))}
                            </div>
                            <div className="rounded-lg border bg-muted/50 p-4 min-h-[100px] text-muted-foreground shadow-inner">
                                <p className="text-base whitespace-pre-wrap"
                                    dir={explanationLanguage === 'Urdu' ? 'rtl' : 'ltr'}
                                    lang={explanationLanguage === 'Urdu' ? 'ur' : (explanationLanguage === 'Marathi' ? 'mr' : 'en')}
                                >
                                {currentQuestion.explanation[explanationLanguage]}
                                </p>
                            </div>
                        </DialogContent>
                        </Dialog>
                    </div>
                )}
            </div>
          </CardContent>
          <CardFooter className="flex items-center justify-between">
            <Button 
              onClick={handlePrevious} 
              disabled={currentQuestionIndex === 0} 
              variant="outline"
            >
              <ArrowLeft className="mr-2" />
              Previous
            </Button>
            <Button 
              onClick={handleNext} 
              disabled={!isAnswered}
            >
              {currentQuestionIndex < totalQuestions - 1 ? 'Next' : 'Submit'}
              <ArrowRight className="ml-2" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
