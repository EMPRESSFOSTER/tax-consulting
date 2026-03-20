'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DownloadCloud, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function DownloadBriefForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Collect form data
    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get('fullName'),
      whatsapp: formData.get('whatsapp'),
      gender: formData.get('gender'),
      location: formData.get('location'),
      profession: formData.get('profession'),
      ageBracket: formData.get('ageBracket'),
    };

    // Construct mailto link
    const subject = encodeURIComponent(`New Article Download Brief Form Submission - ${data.fullName}`);
    const body = encodeURIComponent(
      `New Brief Request Details:\n\n` +
      `Full Name: ${data.fullName}\n` +
      `WhatsApp: ${data.whatsapp}\n` +
      `Gender: ${data.gender}\n` +
      `Location: ${data.location}\n` +
      `Profession: ${data.profession}\n` +
      `Age Bracket: ${data.ageBracket}\n\n` +
      `--- Sent from Sunbridge Consulting Blog ---`
    );
    
    const mailtoLink = `mailto:info@sunbridgeconsulting.com.ng?subject=${subject}&body=${body}`;
    
    // Simulate API call and then open mailto + trigger download
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Open mailto link for lead capture
    window.location.href = mailtoLink;
    
    // Trigger the file download immediately
    const downloadUrl = "https://drive.google.com/uc?export=download&id=1vNKU0eKbE96z96Djjt_V_S_q5kaR_YmJ";
    window.open(downloadUrl, '_blank');
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    toast({
      title: "Success!",
      description: "Opening your email client to send the request...",
    });

    // Close after a short delay
    setTimeout(() => {
       setIsOpen(false);
       setIsSuccess(false);
    }, 4000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white font-bold py-6 px-10 rounded-xl shadow-xl transition-all hover:scale-105 gap-2 uppercase tracking-widest">
          <DownloadCloud className="h-5 w-5" />
          Download Article
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-8 rounded-3xl border-none shadow-2xl bg-background/95 backdrop-blur-xl">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl font-black uppercase tracking-tight text-primary flex items-center gap-3">
             <DownloadCloud className="h-8 w-8" />
             Get the Full Brief
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-lg leading-relaxed">
            Please provide your details to download the complete case study and roadmap for community power in Delta State.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in fade-in zoom-in duration-300">
             <div className="h-20 w-20 bg-green-500/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12 text-green-500" />
             </div>
             <h3 className="text-2xl font-bold text-foreground">Thank You!</h3>
             <p className="text-muted-foreground">The download will start in a moment...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-bold uppercase tracking-widest opacity-70">Full Name</Label>
                <Input id="fullName" name="fullName" placeholder="Grace Isita" required className="bg-secondary/20 border-border/50 h-12 rounded-xl focus:ring-primary focus:border-primary" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-sm font-bold uppercase tracking-widest opacity-70">WhatsApp Number</Label>
                <Input id="whatsapp" name="whatsapp" placeholder="+234..." type="tel" required className="bg-secondary/20 border-border/50 h-12 rounded-xl focus:ring-primary focus:border-primary" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender" className="text-sm font-bold uppercase tracking-widest opacity-70">Gender</Label>
              <Select name="gender" required>
                <SelectTrigger className="bg-secondary/20 border-border/50 h-12 rounded-xl focus:ring-primary focus:border-primary">
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border/50">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other / Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-sm font-bold uppercase tracking-widest opacity-70">Location</Label>
              <Input id="location" name="location" placeholder="e.g. Asaba, Delta State" required className="bg-secondary/20 border-border/50 h-12 rounded-xl focus:ring-primary focus:border-primary" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profession" className="text-sm font-bold uppercase tracking-widest opacity-70">Profession</Label>
              <Input id="profession" name="profession" placeholder="e.g. Attorney, Engineer, Civil Servant" required className="bg-secondary/20 border-border/50 h-12 rounded-xl focus:ring-primary focus:border-primary" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ageBracket" className="text-sm font-bold uppercase tracking-widest opacity-70">Age Bracket</Label>
              <Select name="ageBracket" required>
                <SelectTrigger className="bg-secondary/20 border-border/50 h-12 rounded-xl focus:ring-primary focus:border-primary">
                  <SelectValue placeholder="Select Age Bracket" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border/50">
                  <SelectItem value="18-24">18 - 24</SelectItem>
                  <SelectItem value="25-34">25 - 34</SelectItem>
                  <SelectItem value="35-44">35 - 44</SelectItem>
                  <SelectItem value="45-54">45 - 54</SelectItem>
                  <SelectItem value="55+">55+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-white font-black py-8 rounded-2xl shadow-2xl transition-all hover:scale-[1.02] text-xl uppercase tracking-[0.2em]">
              {isSubmitting ? "Processing..." : "Submit & Download"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
