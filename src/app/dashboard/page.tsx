
'use client';

import {useContext, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Card, CardContent} from '@/components/ui/card';
import { User, Loader2, ClipboardCheck, BookOpen, PlayCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AppContext } from '@/context/app-context';
import { classSubjects } from '@/lib/data';
import { Chapter } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

function getInitials(name: string) {
  if (!name) return '';
  return name
    .split(' ')
    .map(n => n[0])
    .join('');
}

export default function HomePage() {
  const {student, isStudentLoading} = useContext(AppContext);
  const router = useRouter();
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const englishGrammarChapters = classSubjects.find(c => c.subjects.some(s => s.id === 'english'))
                                  ?.subjects.find(s => s.id === 'english')
                                  ?.chapters || [];

  const handleChapterClick = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setIsDialogOpen(true);
  };

  const handleNavigation = (path: string) => {
    setIsDialogOpen(false);
    router.push(path);
  }
  
  if (isStudentLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const avatarImage = student?.photoUrl || PlaceHolderImages.find(img => img.id === "profile-avatar")?.imageUrl;
  const studentClass = student?.class || '7th'; // Defaulting to 7th if not set


  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          {avatarImage && <AvatarImage src={avatarImage} alt={student?.name} />}
          <AvatarFallback className="text-xl">
            {student?.name ? getInitials(student.name) : <User />}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold">Welcome, {student?.name}!</h1>
          <p className="text-muted-foreground">Please select a chapter to start learning.</p>
        </div>
      </header>

      <section>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {englishGrammarChapters.map(chapter => (
             <Card 
              key={chapter.id} 
              onClick={() => handleChapterClick(chapter)}
              className="h-full transform-gpu cursor-pointer bg-card/60 backdrop-blur-sm transition-all duration-300 ease-in-out hover:-translate-y-1 shadow-primary group"
            >
              <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ClipboardCheck className="h-6 w-6" />
                </div>
                <p className="font-semibold text-sm">{chapter.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
              <DialogHeader>
                  <DialogTitle>{selectedChapter?.name}</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 py-4">
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => handleNavigation(`/dashboard/subjects/${studentClass}/english/${selectedChapter?.id}`)}
                  >
                      <BookOpen className="mr-2 h-5 w-5" />
                      View Explanation
                  </Button>
                  <Button 
                    size="lg"
                    onClick={() => handleNavigation(`/dashboard/tests/${studentClass}/english/${selectedChapter?.id}`)}
                  >
                      <PlayCircle className="mr-2 h-5 w-5" />
                      Start Test
                  </Button>
              </div>
          </DialogContent>
      </Dialog>

    </div>
  );
}
