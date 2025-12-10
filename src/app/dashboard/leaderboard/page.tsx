
'use client';

import { useFirebase, useMemoFirebase } from '@/firebase';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Student } from '@/lib/types';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Loader2, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useContext } from 'react';
import { AppContext } from '@/context/app-context';
import { cn } from '@/lib/utils';

function getInitials(name: string = '') {
  return name
    .split(' ')
    .map(n => n[0])
    .join('');
}

export default function LeaderboardPage() {
  const { firestore } = useFirebase();
  const { student: currentStudent, isStudentLoading } = useContext(AppContext);

  // CRITICAL: Only construct the query if the student and their class is loaded.
  // This prevents an invalid query (e.g., where('class', '==', undefined)) from being created and executed.
  const studentsQuery = useMemoFirebase(
    () => (firestore && currentStudent?.class
      ? query(
          collection(firestore, 'students'),
          where('class', '==', currentStudent.class),
          orderBy('coins', 'desc'),
          limit(10)
        )
      : null), // Return null if the class isn't loaded yet.
    [firestore, currentStudent?.class] // Dependency is only on the class, not the whole student object
  );

  const { data: students, isLoading: areStudentsLoading } = useCollection<Student>(studentsQuery);
  const avatarImage = PlaceHolderImages.find(img => img.id === "profile-avatar")?.imageUrl;

  const isLoading = isStudentLoading || areStudentsLoading;

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
       <header className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
          <Trophy className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground">
            {currentStudent?.class ? `Top 10 students in Class ${currentStudent.class}` : 'Loading your class info...'}
          </p>
        </div>
      </header>

      {isLoading ? (
        <div className="flex justify-center items-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : !students || students.length === 0 ? (
        <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
            <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center p-8 text-center">
                    <Users className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-bold">No Students Found</h3>
                    <p className="text-muted-foreground">There are no students in this class leaderboard yet.</p>
                </div>
            </CardContent>
         </Card>
      ) : (
        <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
            <CardContent className="p-0">
                <ul className="divide-y divide-border">
                    {students.map((student, index) => {
                        const rank = index + 1;
                        let rankColor = '';
                        if (rank === 1) rankColor = 'text-yellow-500 border-yellow-500';
                        if (rank === 2) rankColor = 'text-gray-400 border-gray-400';
                        if (rank === 3) rankColor = 'text-yellow-700 border-yellow-700';

                        const isCurrentUser = student.id === currentStudent?.id;

                        return (
                           <li key={student.id} className={cn("p-4 flex items-center gap-4 transition-colors", isCurrentUser && "bg-primary/10")}>
                               <div className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 text-lg font-bold", rankColor)}>
                                   {rank}
                               </div>
                               <Avatar className="h-12 w-12">
                                 <AvatarImage src={student.photoUrl || avatarImage} alt={student.name} />
                                 <AvatarFallback>{getInitials(student.name)}</AvatarFallback>
                               </Avatar>
                               <div className="flex-1">
                                   <p className="font-semibold text-lg">{student.name}</p>
                                   <p className="text-sm text-muted-foreground">{student.school}</p>
                               </div>
                               <div className="text-right">
                                   <p className="font-bold text-xl text-yellow-500">{student.coins || 0}</p>
                                   <p className="text-xs text-muted-foreground">Coins</p>
                               </div>
                           </li>
                        );
                    })}
                </ul>
            </CardContent>
        </Card>
      )}
    </div>
  );
}

    