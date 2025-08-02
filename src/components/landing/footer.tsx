import Link from 'next/link';
import { Button } from '../ui/button';
import { Rocket } from 'lucide-react';

const socialLinks = [
    { name: 'Twitter', href: '#' },
    { name: 'Facebook', href: '#' },
    { name: 'Instagram', href: '#' },
    { name: 'LinkedIn', href: '#' },
];

const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
];

export function Footer() {
    return (
        <footer className="w-full bg-secondary/50 text-secondary-foreground">
            <div className="container px-4 md:px-6 py-8">
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="flex flex-col items-start gap-2">
                        <Link href="#" className="flex items-center gap-2" prefetch={false}>
                            <Rocket className="h-6 w-6 text-primary" />
                            <span className="font-headline text-xl font-bold">LandingSpark</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Sparking innovation, one landing page at a time.
                        </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="grid gap-1">
                            <h3 className="font-semibold">Company</h3>
                            <Link href="#" className="text-sm hover:underline" prefetch={false}>About Us</Link>
                            <Link href="#contact" className="text-sm hover:underline" prefetch={false}>Contact</Link>
                            <Link href="#" className="text-sm hover:underline" prefetch={false}>Careers</Link>
                        </div>
                        <div className="grid gap-1">
                            <h3 className="font-semibold">Social</h3>
                            {socialLinks.map(link => (
                                <Link key={link.name} href={link.href} className="text-sm hover:underline" prefetch={false}>{link.name}</Link>
                            ))}
                        </div>
                        <div className="grid gap-1">
                             <h3 className="font-semibold">Legal</h3>
                             {legalLinks.map(link => (
                                <Link key={link.name} href={link.href} className="text-sm hover:underline" prefetch={false}>{link.name}</Link>
                             ))}
                        </div>
                    </div>
                    <div className="flex flex-col items-start gap-2 lg:items-end">
                        <h3 className="font-semibold">Get the App</h3>
                        <Button>Download Now</Button>
                    </div>
                </div>
                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} LandingSpark. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
