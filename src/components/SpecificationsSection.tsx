const specifications = [
  { label: "Product Name", value: "Wooden Tree Design Heat Resistant Trivet" },
  { label: "Available Colors", value: "Beige, Brown" },
  { label: "Material", value: "Premium Sustainable Wood" },
  { label: "Design", value: "Modular Tree-Inspired Leaf Pattern" },
  { label: "Size", value: "Individual pieces: 4\" x 2.5\", Combined: 8\" x 6\"" },
  { label: "Package", value: "Set of modular wooden pieces" },
  { label: "Heat Resistance", value: "Up to 200°F (93°C)" },
  { label: "Usage", value: "Hot pots, teapots, serving dishes, coasters" },
  { label: "Eco-Friendly", value: "Yes - sustainably sourced materials" },
  { label: "Maintenance", value: "Wipe clean with damp cloth" },
  { label: "Ideal For", value: "Modern kitchens, dining rooms, outdoor entertaining" }
];

const SpecificationsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2>Product Specifications</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="product-card">
            <div className="space-y-6">
              {specifications.map((spec, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:justify-between border-b border-border/50 pb-4 last:border-b-0 last:pb-0">
                  <dt className="font-medium text-wood-dark mb-2 sm:mb-0 sm:w-1/3">{spec.label}</dt>
                  <dd className="text-muted-foreground sm:w-2/3 sm:text-right">{spec.value}</dd>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecificationsSection;