
import Link from 'next/link';
import { Instagram, Linkedin, Facebook } from 'lucide-react';
import { Logo } from '@/components/logo';

const navLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/services/projects-and-impact', label: 'Projects & Impact' },
  { href: '/services/events-and-trainings', label: 'Events & Trainings' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://www.linkedin.com/company/sunbridge-consulting/', icon: <Linkedin className="h-5 w-5" />, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/sunbridgeconsultingng?igsh=ajBjaWhpM2o3ZjJo', icon: <Instagram className="h-5 w-5" />, label: 'Instagram' },
  { href: 'https://www.facebook.com/share/1D9MtytGQa/', icon: <Facebook className="h-5 w-5" />, label: 'Facebook' },
];

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Financial Clarity for African Businesses.
            </p>
          </div>
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-headline font-semibold text-primary">Navigation</h3>
              <ul className="mt-4 space-y-2">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
             <div>
              <h3 className="font-headline font-semibold text-primary">Legal</h3>
              <ul className="mt-4 space-y-2">
                 <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                 <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline font-semibold text-primary">Connect</h3>
              <div className="flex items-center gap-4 mt-4">
                {socialLinks.map(({ href, icon, label }) => (
                  <Link key={label} href={href} aria-label={label} className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
                    {icon}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sunbridge Consulting. All rights reserved.</p>
          <p className="mt-2">
            Built by <Link href="https://emprestech.netlify.app/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">EMPRESSTECH</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
