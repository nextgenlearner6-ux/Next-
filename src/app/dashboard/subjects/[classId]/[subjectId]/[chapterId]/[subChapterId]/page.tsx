'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { modalVerbs, causativeVerbs } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ModalVerb, CausativeVerb } from '@/lib/types';
import { cn } from '@/lib/utils';

type Language = 'English' | 'Urdu' | 'Marathi';

export default function SubChapterDetailPage() {
    const params = useParams();
    const router = useRouter();
    const chapterId = params.chapterId as string;
    const subChapterId = params.subChapterId as string;

    const [language, setLanguage] = useState<Language>('English');

    const subChapter: ModalVerb | CausativeVerb | undefined = chapterId === 'modal-verbs' 
        ? modalVerbs.find(sc => sc.id === subChapterId)
        : causativeVerbs.find(sc => sc.id === subChapterId);


    const handleBack = () => {
        router.back();
    };

    if (!subChapter) {
        return (
            <div className="flex flex-col gap-8 p-4 md:p-8">
                 <Button variant="ghost" onClick={handleBack} className="mb-4 self-start">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Topics
                </Button>
                <p>Topic details not found.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <Button variant="ghost" onClick={handleBack} className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Topics
                </Button>
                <h1 className="text-4xl font-bold">{subChapter.name}</h1>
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
                         <div className="text-xl leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: subChapter.explanation[language].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />') }} />
                    </div>
                </CardContent>
            </Card>

        </div>
    );
}
