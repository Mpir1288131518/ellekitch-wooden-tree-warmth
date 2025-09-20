import { Palette, Settings, Grid3X3, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: "Unique & Stylish Design",
    description: "Elegant tree-inspired modular design that enhances any kitchen décor"
  },
  {
    icon: Settings,
    title: "Multi-Functional",
    description: "Use as individual coasters or combine for larger trivets and serving purposes"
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
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-8 bg-surface">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2>Why You'll Love This</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="feature-minimal">
              <div className="feature-icon">
                <feature.icon className="w-4 h-4 text-brand" />
              </div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;