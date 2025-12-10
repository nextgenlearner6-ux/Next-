'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, BookUser } from 'lucide-react';

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Settings
        </Button>
        <div className="flex items-center gap-4">
           <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
             <BookUser className="h-8 w-8" />
           </div>
           <div>
            <h1 className="text-3xl font-bold">About This App</h1>
            <p className="text-muted-foreground">Information about NextGen Learner.</p>
           </div>
        </div>
      </header>

      <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
        <CardHeader>
          <CardTitle>NextGen Learner</CardTitle>
          <CardDescription>Version 1.0.0</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            NextGen Learner is an AI-powered educational platform designed to provide a personalized learning experience for students. Our mission is to make learning engaging, accessible, and effective for everyone.
          </p>
          <p>
            This application is built with the latest technologies to ensure a fast, reliable, and user-friendly experience. We leverage the power of artificial intelligence to create customized study plans and practice tests tailored to each student's needs.
          </p>
          <p>
            <strong>Developer:</strong> Your Name/Company
          </p>
          <p>
            For support or inquiries, please contact us at support@nextgenlearner.com.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
