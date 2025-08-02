import Image from "next/image";
import { Button } from "../ui/button";
import { Download, PlayCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-24">
          <div className="flex flex-col justify-center space-y-4 text-center lg:text-left">
            <div className="space-y-2">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                Spark Your Next Big Idea
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl lg:mx-0">
                LandingSpark gives you the perfect starting point for your next
                application. Clean, modern, and fully responsive.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2 min-[400px]:flex-row lg:justify-start justify-center">
              <Button size="lg">
                <Download className="mr-2 h-5 w-5" />
                Download Now
              </Button>
              <Button size="lg" variant="outline">
                <PlayCircle className="mr-2 h-5 w-5" />
                Try Demo
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
             <Image
                src="https://placehold.co/400x800.png"
                width={400}
                height={800}
                alt="Phone Mockup"
                data-ai-hint="phone mockup"
                className="overflow-hidden rounded-3xl object-contain shadow-2xl"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
