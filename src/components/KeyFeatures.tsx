import { Shield, Leaf, Droplets } from 'lucide-react';

const keyFeatures = [
  {
    icon: Shield, 
    title: "Heat Resistance",
    description: "Superior protection for your surfaces from hot cookware up to high temperatures"
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Made from sustainable wood materials for environmentally conscious homes"
  },
  {
    icon: Droplets,
    title: "Easy to Clean",
    description: "Simple maintenance with just a gentle wipe to keep pristine condition"
  }
];

const KeyFeatures = () => {
  return (
    <div className="py-4">
      <div className="grid grid-cols-3 gap-4">
        {keyFeatures.map((feature, index) => (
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
  );
};

export default KeyFeatures;