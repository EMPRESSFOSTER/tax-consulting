'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

// SVG for WhatsApp Icon
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16.75 13.96c.25.13.43.2.5.28.08.08.16.18.16.33a2 2 0 0 1-.42 1.25c-.25.33-.58.6-1 .83-.42.25-.92.42-1.5.42-.58 0-1.17-.08-1.75-.25a8.4 8.4 0 0 1-3.17-1.83 8.4 8.4 0 0 1-1.83-3.17c-.17-.58-.25-1.17-.25-1.75 0-.58.17-1.08.42-1.5.25-.42.58-.75.92-1 .17-.17.33-.25.5-.33.17-.08.3-.13.38-.13h.1a.24.24 0 0 1 .2.08c.08.08.13.2.13.33l.16 1.17c.02.16 0 .3-.08.4l-.3.42c-.08.08-.13.2-.13.3a.5.5 0 0 0 .16.42c.08.16.2.3.4.5.25.25.5.4.75.58.25.2.42.3.58.42.16.08.3.1.42.1h.42l.42-.5c.16-.16.33-.2.5-.16l1.08.42c.16.08.28.16.33.25.08.1.1.2.1.33a.6.6 0 0 1-.16.42l-.5.58z M12 2a10 10 0 1 0 10 10 10 10 0 0 0-10-10z"></path>
  </svg>
);


const WhatsAppButton = () => {
  const phoneNumber = '2347060657821';
  const message = encodeURIComponent("Hi, I am interested in your service and would like to know more");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <Button
      asChild
      size="icon"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-[#25D366] hover:bg-[#128C7E] text-white"
      aria-label="Chat on WhatsApp"
    >
      <Link href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="h-7 w-7" />
      </Link>
    </Button>
  );
};

export default WhatsAppButton;
