import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How heat resistant is this trivet?",
    answer: "Our wooden tree trivet can safely handle temperatures up to 200°F (93°C), making it perfect for hot pots, teapots, and serving dishes straight from the stove or oven. The natural wood material provides excellent insulation to protect your surfaces."
  },
  {
    question: "Can the pieces be used separately?", 
    answer: "Absolutely! The modular design allows each leaf-shaped piece to be used individually as a coaster for cups and glasses, or combined together to create larger trivets for pots and serving dishes. This versatility makes it perfect for any occasion."
  },
  {
    question: "How do I clean and maintain the trivet?",
    answer: "Maintenance is simple - just wipe the surface with a slightly damp cloth and dry immediately. Avoid soaking in water or putting in the dishwasher. Occasionally, you can apply a small amount of food-safe wood oil to maintain its natural luster."
  },
  {
    question: "Is this trivet made from sustainable materials?",
    answer: "Yes! We're committed to environmental responsibility. Our trivets are crafted from sustainably sourced wood materials, ensuring that your purchase supports eco-friendly practices while bringing natural beauty to your kitchen."
  }
];

const FAQSection = () => {
  return (
    <section className="py-8 bg-background">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/50">
                <AccordionTrigger className="text-left font-medium text-wood-dark text-base leading-tight py-3">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-content leading-relaxed pb-3">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;