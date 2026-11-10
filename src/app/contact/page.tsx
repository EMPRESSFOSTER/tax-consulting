import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ContactForm } from '@/components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

const contactImage = PlaceHolderImages.find((img) => img.id === 'contact');

export default function ContactPage() {
  return (
    <div className="flex flex-col">
       <section className="bg-primary py-12 md:py-16">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Contact Us</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl mx-auto opacity-90">We're here to help. Let's start a conversation about your business.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-5 gap-12">
                <div className="md:col-span-2 space-y-8">
                    <div>
                        <h2 className="font-headline text-3xl font-bold text-primary">Get in Touch</h2>
                        <p className="text-lg text-muted-foreground mt-2">
                           Fill out the form to book a free, no-obligation consultation with one of our experts. We'll get back to you within one business day.
                        </p>
                    </div>
                     <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Phone className="h-6 w-6 text-primary" />
                            <span className="text-lg">+234 706 065 7821</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail className="h-6 w-6 text-primary" />
                            <span className="text-lg">info@sunbridgeconsulting.com.ng</span>
                        </div>
                         <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <span className="text-lg">Plot 76, Spine Layout, Opposite PDP Secretariat, off Okpanam Rd, Asaba Delta State</span>
                        </div>
                    </div>
                     <div>
                        {contactImage && (
                            <Image
                                src={contactImage.imageUrl}
                                alt={contactImage.description}
                                width={1200}
                                height={800}
                                className="rounded-lg shadow-md mt-8 object-cover w-full h-64"
                                data-ai-hint={contactImage.imageHint}
                            />
                        )}
                    </div>
                </div>
                <div className="md:col-span-3">
                   <div className="bg-card p-8 rounded-lg shadow-lg">
                     <h3 className="font-headline text-2xl font-bold mb-6 text-primary">Book a Consultation</h3>
                     <ContactForm />
                   </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
