import { Palette, Shield, Settings, Leaf, Grid3X3, Sparkles, Droplets } from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: "Unique & Stylish Design",
    description: "Elegant tree-inspired modular design that enhances any kitchen décor"
  },
  {
    icon: Shield, 
    title: "Heat Resistance",
    description: "Superior protection for your surfaces from hot cookware up to high temperatures"
  },
  {
    icon: Settings,
    title: "Multi-Functional",
    description: "Use as individual coasters or combine for larger trivets and serving purposes"
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Made from sustainable wood materials for environmentally conscious homes"
  },
  {
    icon: Grid3X3,
    title: "Modular Structure", 
    description: "Ingenious interlocking design allows infinite customization possibilities"
  },
  {
    icon: Sparkles,
    title: "Compact & Decorative",
    description: "Space-saving storage that doubles as beautiful kitchen decoration"
  },
  {
    icon: Droplets,
    title: "Easy to Clean",
    description: "Simple maintenance with just a gentle wipe to keep pristine condition"
  }
];

const FeaturesSection = () => {
  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2>Why You'll Love This</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="feature-icon mx-auto">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-wood-dark">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;