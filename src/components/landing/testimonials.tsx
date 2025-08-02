import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Star } from "lucide-react";

interface Testimonial {
    name: string;
    avatar: string;
    avatarFallback: string;
    title: string;
    quote: string;
    rating: number;
}

const testimonials: Testimonial[] = [
    {
        name: "Jane Doe",
        avatar: "https://placehold.co/100x100.png",
        avatarFallback: "JD",
        title: "CEO, Innovate Inc.",
        quote: "LandingSpark is a game-changer. It saved us countless hours of development time and the result is a beautiful, high-performing landing page.",
        rating: 5,
    },
    {
        name: "John Smith",
        avatar: "https://placehold.co/100x100.png",
        avatarFallback: "JS",
        title: "Lead Developer, Tech Solutions",
        quote: "The code quality is excellent and it's incredibly easy to customize. I was able to get our new landing page live in just a few hours.",
        rating: 5,
    },
    {
        name: "Emily White",
        avatar: "https://placehold.co/100x100.png",
        avatarFallback: "EW",
        title: "Marketing Manager, Growth Co.",
        quote: "Our conversion rates have skyrocketed since we switched to a page built with LandingSpark. It's fast, responsive, and looks fantastic.",
        rating: 5,
    },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              Testimonials
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Loved by Teams Worldwide
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Don't just take our word for it. Here's what our users have to
              say about their experience.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 pt-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-lg">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person avatar" />
                            <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="font-headline text-lg">{testimonial.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-0.5 mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                        ))}
                    </div>
                    <p className="text-muted-foreground">&quot;{testimonial.quote}&quot;</p>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
