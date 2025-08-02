import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Award, Clock, Code, Rocket, ShieldCheck, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Zap,
    title: "Blazing Fast",
    description: "Built with performance in mind. Your users will love the speed.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Default",
    description: "Top-tier security features to keep your data safe and sound.",
  },
  {
    icon: Code,
    title: "Developer Friendly",
    description: "Easy to customize and extend. Get up and running in minutes.",
  },
  {
    icon: Rocket,
    title: "Ready to Launch",
    description: "A production-ready template to kickstart your next project.",
  },
  {
    icon: Award,
    title: "Modern Design",
    description: "Sleek, modern design that looks great on all devices.",
  },
  {
    icon: Clock,
    title: "Save Time",
    description: "Focus on your product, not on building a landing page from scratch.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              Key Features
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Why Choose LandingSpark?
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Discover the features that make our platform the best choice for
              your next venture.
            </p>
          </div>
        </div>
        <div className="mx-auto grid justify-center gap-6 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col items-center text-center shadow-lg transition-transform duration-300 hover:scale-105">
              <CardHeader>
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <feature.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
