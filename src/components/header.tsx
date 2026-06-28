'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';
import React from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { 
    label: 'About', 
    subLinks: [
      { href: '/about', label: 'About Us' },
      { href: '/about/founder', label: 'Our Founder' }
    ] 
  },
  { 
    label: 'Services', 
    subLinks: [
      { href: '/services', label: 'All Services' },
      { href: '/services/projects-and-impact', label: 'Projects & Impact' },
      { href: '/services/events-and-trainings', label: 'Events & Trainings' }
    ] 
  },
  { href: '/industries', label: 'Industries' },
  { 
    label: 'Blog', 
    subLinks: [
      { href: '/blog', label: 'Insights Blog' }
    ] 
  },
  { href: '/contact', label: 'Contact' },
];

const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-4 md:h-24 lg:h-32">
        <div className="flex min-w-0 items-center">
          <Logo />
        </div>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.label}>
                {link.subLinks ? (
                  <>
                    <NavigationMenuTrigger 
                      className={cn(
                        'transition-colors hover:bg-primary hover:text-white bg-transparent text-sm font-medium',
                        link.subLinks.some(sub => pathname === sub.href) ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {link.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid gap-3 p-4 md:w-[200px] lg:w-[250px]">
                        {link.subLinks.map((subLink) => (
                           <ListItem
                            key={subLink.label}
                            href={subLink.href}
                            title={subLink.label}
                          />
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild active={pathname === link.href}>
                    <Link href={link.href!} className={cn(navigationMenuTriggerStyle(), 'bg-transparent text-muted-foreground hover:bg-primary hover:text-white')}>
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2 sm:gap-4">
            <Button asChild className="hidden bg-primary hover:bg-primary/90 md:flex">
                <Link href="/contact">Book a Consultation</Link>
            </Button>

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild className="md:hidden">
                    <Button variant="outline" size="icon" className="h-10 w-10 shrink-0">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Open navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[85vw] max-w-[320px] overflow-y-auto p-0">
                    <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                    <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between border-b p-4">
                            <div className="min-w-0">
                              <Logo />
                            </div>
                             <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)} className="shrink-0">
                                <X className="h-5 w-5" />
                                <span className="sr-only">Close menu</span>
                            </Button>
                        </div>
                        <nav className="flex flex-1 flex-col gap-2 overflow-y-auto p-4">
                            {navLinks.map((link) => (
                              <div key={link.label}>
                                {link.subLinks ? (
                                  <div className="flex flex-col gap-2">
                                     {link.subLinks.map(subLink => (
                                       <Link
                                          key={subLink.href}
                                          href={subLink.href}
                                          onClick={() => setIsMobileMenuOpen(false)}
                                          className={cn(
                                              'text-lg font-medium transition-colors hover:text-primary p-2 rounded-md',
                                              pathname === subLink.href ? 'text-primary bg-secondary' : 'text-muted-foreground'
                                          )}
                                      >
                                          {subLink.label}
                                      </Link>
                                     ))}
                                  </div>
                                ) : (
                                  <Link
                                      key={link.href}
                                      href={link.href!}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className={cn(
                                          'text-lg font-medium transition-colors hover:text-primary p-2 rounded-md',
                                          pathname === link.href ? 'text-primary bg-secondary' : 'text-muted-foreground'
                                      )}
                                  >
                                      {link.label}
                                  </Link>
                                )}
                              </div>
                            ))}
                        </nav>
                        <div className="border-t p-4">
                            <Button asChild className="w-full bg-primary hover:bg-primary/90" onClick={() => setIsMobileMenuOpen(false)}>
                                <Link href="/contact">Book a Consultation</Link>
                            </Button>
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href!}
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-white focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"


export default Header;
