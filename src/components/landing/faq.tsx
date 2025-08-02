import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is LandingSpark?",
    answer:
      "LandingSpark is a production-ready landing page template built with Next.js, Tailwind CSS, and ShadCN UI. It's designed to help you launch your application faster.",
  },
  {
    question: "Is it easy to customize?",
    answer:
      "Yes! The project is structured for easy customization. You can change colors, fonts, content, and components with minimal effort. All code is clean and well-organized.",
  },
  {
    question: "Do I need a designer?",
    answer:
      "No. LandingSpark is professionally designed to be visually appealing and user-friendly out of the box. You can launch a beautiful site without writing a single line of CSS.",
  },
  {
    question: "Is it responsive?",
    answer:
      "Absolutely. The layout is mobile-first and fully responsive, ensuring it looks great on all devices, from small phones to large desktops.",
  },
  {
    question: "What about performance?",
    answer:
      "Performance is a top priority. It's built on Next.js for fast page loads and optimized with best practices like lazy-loading images.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              FAQ
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? We've got answers. If you can't find what you're
              looking for, feel free to contact us.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl pt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-headline text-lg text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
