'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsAndConditionsPage() {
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
             <FileText className="h-8 w-8" />
           </div>
           <div>
            <h1 className="text-3xl font-bold">Terms & Conditions</h1>
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
           </div>
        </div>
      </header>

      <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
        <CardContent className="space-y-4 pt-6 text-muted-foreground">
          <p>
            By downloading or using the app, these terms will automatically apply to you – you should make sure therefore that you read them carefully before using the app. You’re not allowed to copy, or modify the app, any part of the app, or our trademarks in any way.
          </p>
          <p>
            You’re not allowed to attempt to extract the source code of the app, and you also shouldn’t try to translate the app into other languages, or make derivative versions. The app itself, and all the trade marks, copyright, database rights and other intellectual property rights related to it, still belong to NextGen Learner.
          </p>
          <p>
            NextGen Learner is committed to ensuring that the app is as useful and efficient as possible. For that reason, we reserve the right to make changes to the app or to charge for its services, at any time and for any reason. We will never charge you for the app or its services without making it very clear to you exactly what you’re paying for.
          </p>
          <p>
            The NextGen Learner app stores and processes personal data that you have provided to us, in order to provide our Service. It’s your responsibility to keep your phone and access to the app secure. We therefore recommend that you do not jailbreak or root your phone, which is the process of removing software restrictions and limitations imposed by the official operating system of your device. It could make your phone vulnerable to malware/viruses/malicious programs, compromise your phone’s security features and it could mean that the NextGen Learner app won’t work properly or at all.
          </p>
          <h3 className="text-lg font-semibold text-foreground">Changes to This Terms and Conditions</h3>
          <p>
            We may update our Terms and Conditions from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Terms and Conditions on this page. These changes are effective immediately after they are posted on this page.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
