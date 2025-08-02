import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const screenshots = [
    { src: "https://placehold.co/1080x1920.png", alt: "App Screenshot 1", hint: "app interface" },
    { src: "https://placehold.co/1080x1920.png", alt: "App Screenshot 2", hint: "dashboard analytics" },
    { src: "https://placehold.co/1080x1920.png", alt: "App Screenshot 3", hint: "user profile" },
    { src: "https://placehold.co/1080x1920.png", alt: "App Screenshot 4", hint: "settings page" },
    { src: "https://placehold.co/1080x1920.png", alt: "App Screenshot 5", hint: "chat screen" },
];

export function Preview() {
  return (
    <section id="preview" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              Screenshots
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              See It in Action
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Take a look at our application's interface. Clean, intuitive, and
              powerful.
            </p>
          </div>
        </div>
        <div className="mt-12">
            <Carousel opts={{ loop: true }} className="w-full max-w-4xl mx-auto">
                <CarouselContent>
                    {screenshots.map((screenshot, index) => (
                    <CarouselItem key={index} className="basis-1/2 md:basis-1/3">
                        <div className="p-1">
                            <Image
                                src={screenshot.src}
                                alt={screenshot.alt}
                                width={1080}
                                height={1920}
                                data-ai-hint={screenshot.hint}
                                className="aspect-[9/16] w-full rounded-xl object-cover shadow-lg"
                            />
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </div>
      </div>
    </section>
  );
}
