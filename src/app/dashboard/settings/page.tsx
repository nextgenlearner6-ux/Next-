'use client';

import {useContext, useState, useRef, ChangeEvent, useEffect} from 'react';
import Link from 'next/link';
import {useTheme} from 'next-themes';
import {AppContext} from '@/context/app-context';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Label} from '@/components/ui/label';
import {Switch} from '@/components/ui/switch';
import {Button} from '@/components/ui/button';
import {Moon, Sun, User, Info, LogOut, FileText, Shield, BookUser, ChevronRight, Camera} from 'lucide-react';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { toast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const {theme, setTheme} = useTheme();
  const {student, logout, setStudent} = useContext(AppContext);
  const [open, setOpen] = useState(false);

  const [name, setName] = useState(student?.name || '');
  const [school, setSchool] = useState(student?.school || '');
  const [studentClass, setStudentClass] = useState(student?.class || '');
  const [photoUrl, setPhotoUrl] = useState(student?.photoUrl || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (student) {
        setName(student.name);
        setSchool(student.school);
        setStudentClass(student.class);
        setPhotoUrl(student.photoUrl || '');
    }
  }, [student]);


  const handleSaveChanges = () => {
    if (student && setStudent) {
      setStudent({
        ...student,
        name,
        class: studentClass,
        school,
        // Do not update photoUrl directly on the auth object from client
        // photoUrl, 
      });
      setOpen(false);
    }
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if(file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          variant: "destructive",
          title: "Image too large",
          description: "Please select an image smaller than 2MB.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };


  const isDark = theme === 'dark';
  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
       <h1 className="text-3xl font-bold">Settings</h1>

      <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
        <CardContent className="pt-6">
          <ul className="divide-y divide-border">
            <li className="flex items-center justify-between py-4">
              <div className="flex items-center gap-4">
                {isDark ? <Moon className="text-primary" /> : <Sun className="text-primary" />}
                <Label htmlFor="dark-mode" className="text-lg">
                  Dark Mode
                </Label>
              </div>
              <Switch
                id="dark-mode"
                checked={isDark}
                onCheckedChange={toggleTheme}
                aria-label="Toggle dark mode"
              />
            </li>
            
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <li className="flex cursor-pointer items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                     <User className="text-primary" />
                     <span className="text-lg">Edit Profile</span>
                  </div>
                </li>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="flex justify-center">
                    <div
                        className="relative group cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                      >
                      <Avatar className="h-24 w-24 border-2 border-primary/50">
                        <AvatarImage src={photoUrl} alt="User Avatar" />
                        <AvatarFallback className='bg-primary/10'>
                          <User className="h-12 w-12 text-primary" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Camera className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoUpload}
                      className="hidden"
                      accept="image/png, image/jpeg, image/gif"
                    />
                  </div>

                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Name</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="school" className="text-right">School</Label>
                    <Input id="school" value={school} onChange={(e) => setSchool(e.target.value)} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="class" className="text-right">Class</Label>
                    <Select value={studentClass} onValueChange={setStudentClass}>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({length: 6}, (_, i) => `${i + 5}th`).map(c => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSaveChanges}>Save Changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <li className="flex items-center justify-between py-4">
              <div className="flex items-center gap-4">
                 <Info className="text-primary" />
                 <span className="text-lg">App Info</span>
              </div>
              <div className="text-right text-muted-foreground">
                <p className="font-semibold">NextGen Learner</p>
                <p className="text-sm">v1.0.0</p>
              </div>
            </li>
            <li className="py-4">
               <Button variant="destructive" className="w-full" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4"/>
                Logout
               </Button>
            </li>
          </ul>
        </CardContent>
      </Card>
      
      <Card className="bg-card/60 backdrop-blur-sm shadow-primary">
        <CardHeader>
          <CardTitle>Legal &amp; About</CardTitle>
          <CardDescription>
            View legal documents and information about the app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-border">
            <Link href="/dashboard/privacy">
                <li className="flex cursor-pointer items-center justify-between py-4 hover:bg-muted/50 -mx-6 px-6">
                  <div className="flex items-center gap-4">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-lg">Privacy Policy</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </li>
            </Link>
            <Link href="/dashboard/terms">
                <li className="flex cursor-pointer items-center justify-between py-4 hover:bg-muted/50 -mx-6 px-6">
                  <div className="flex items-center gap-4">
                    <FileText className="h-5 w-5 text-primary" />
                    <span className="text-lg">Terms &amp; Conditions</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </li>
            </Link>
            <Link href="/dashboard/about">
              <li className="flex cursor-pointer items-center justify-between py-4 hover:bg-muted/50 -mx-6 px-6">
                  <div className="flex items-center gap-4">
                    <BookUser className="h-5 w-5 text-primary" />
                    <span className="text-lg">About This App</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </li>
            </Link>
          </ul>
        </CardContent>
      </Card>

    </div>
  );
}
