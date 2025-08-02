"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type PricingTier = {
    name: string;
    price: {
        monthly: string;
        yearly: string;
    };
    description: string;
    features: string[];
    isFeatured?: boolean;
};

const tiers: PricingTier[] = [
    {
        name: "Free",
        price: { monthly: "$0", yearly: "$0" },
        description: "For individuals getting started.",
        features: ["1 Project", "Basic Analytics", "Community Support"],
    },
    {
        name: "Pro",
        price: { monthly: "$29", yearly: "$290" },
        description: "For small teams and professionals.",
        features: ["10 Projects", "Advanced Analytics", "Email Support", "Custom Branding"],
        isFeatured: true,
    },
    {
        name: "Premium",
        price: { monthly: "$99", yearly: "$990" },
        description: "For large organizations and agencies.",
        features: ["Unlimited Projects", "Premium Analytics", "Priority Support", "API Access"],
    },
];

export function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                            Pricing
                        </div>
                        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                            Plans for Every Team
                        </h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Choose the perfect plan for your needs. Simple, transparent pricing.
                        </p>
                    </div>
                    <div className="flex items-center space-x-2 pt-4">
                        <Label htmlFor="billing-cycle">Monthly</Label>
                        <Switch id="billing-cycle" checked={isYearly} onCheckedChange={setIsYearly} />
                        <Label htmlFor="billing-cycle">Yearly (Save 15%)</Label>
                    </div>
                </div>
                <div className="mx-auto grid max-w-md items-start gap-8 pt-12 lg:max-w-5xl lg:grid-cols-3 lg:gap-12">
                    {tiers.map((tier) => (
                        <Card key={tier.name} className={cn("flex flex-col shadow-lg", tier.isFeatured && "border-primary ring-2 ring-primary")}>
                            <CardHeader className="items-center text-center">
                                {tier.isFeatured && (
                                    <div className="absolute -top-4 rounded-full bg-primary px-4 py-1 font-semibold text-primary-foreground">
                                        Most Popular
                                    </div>
                                )}
                                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold">{isYearly ? tier.price.yearly : tier.price.monthly}</span>
                                    <span className="text-muted-foreground">{isYearly ? "/year" : "/month"}</span>
                                </div>
                                <CardDescription>{tier.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <ul className="space-y-4">
                                    {tier.features.map((feature) => (
                                        <li key={feature} className="flex items-center">
                                            <Check className="mr-2 h-4 w-4 text-primary" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" variant={tier.isFeatured ? "default" : "outline"}>
                                    Get Started
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
