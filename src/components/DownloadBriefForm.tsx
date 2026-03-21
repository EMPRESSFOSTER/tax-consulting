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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Collect form data
    const formData = new FormData(e.currentTarget);
    const fullName   = formData.get('fullName') as string;
    const whatsapp   = formData.get('whatsapp') as string;
    const gender     = formData.get('gender') as string;
    const location   = formData.get('location') as string;
    const profession = formData.get('profession') as string;
    const ageBracket = formData.get('ageBracket') as string;

    // Build the email body
    const subject = encodeURIComponent(`New Brief Download — ${fullName}`);
    const body = encodeURIComponent(
`New Brief Download Request

Full Name:      ${fullName}
WhatsApp:       ${whatsapp}
Gender:         ${gender}
Location:       ${location}
Profession:     ${profession}
Age Bracket:    ${ageBracket}

---
Sent from the Sunbridge Consulting website.`
    );

    // Open email client pre-filled with the data
    window.location.href = `mailto:info@sunbridgeconsulting.com.ng?subject=${subject}&body=${body}`;

    // Trigger the file download immediately
    setTimeout(() => {
      const downloadUrl = "https://drive.google.com/uc?export=download&id=1vNKU0eKbE96z96Djjt_V_S_q5kaR_YmJ";
      window.open(downloadUrl, '_blank');
    }, 500);

    setIsSubmitting(false);
    setIsSuccess(true);

    toast({
      title: "Download Started!",
      description: "Your brief is downloading. We'll be in touch!",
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
        <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white font-bold py-4 md:py-6 px-6 md:px-10 rounded-xl shadow-xl transition-all hover:scale-105 gap-2 uppercase tracking-widest text-sm md:text-base">
          <DownloadCloud className="h-5 w-5" />
          Download Article
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[95%] max-w-[500px] p-6 md:p-10 rounded-[2rem] border-none shadow-2xl bg-background/95 backdrop-blur-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-xl md:text-3xl font-black uppercase tracking-tight text-primary flex items-center gap-3">
             <DownloadCloud className="h-6 w-6 md:h-8 md:w-8 flex-shrink-0" />
             Get the Full Brief
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm md:text-lg leading-relaxed">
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

            <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-white font-black py-6 md:py-8 rounded-2xl shadow-2xl transition-all hover:scale-[1.02] text-lg md:text-xl uppercase tracking-[0.1em] md:tracking-[0.2em]">
              {isSubmitting ? "Processing..." : "Submit & Download"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
