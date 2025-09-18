import { Truck, RotateCcw, Shield, Instagram, PinIcon as Pinterest } from 'lucide-react';

const storeFeatures = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders over $15"
  },
  {
    icon: RotateCcw,
    title: "Easy Returns", 
    description: "30-day return policy"
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "Premium materials & craftsmanship"
  }
];

const Footer = () => {
  return (
    <footer className="section-padding bg-wood-dark text-wood-light">
      <div className="container-custom">
        {/* Store Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {storeFeatures.map((feature, index) => (
            <div key={index} className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="text-sm opacity-80">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="text-center mb-8">
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex justify-center gap-4">
            <a 
              href="#" 
              className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-5 h-5 text-primary-foreground" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors"
              aria-label="Follow us on Pinterest"
            >
              <Pinterest className="w-5 h-5 text-primary-foreground" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm opacity-60 border-t border-wood-medium/20 pt-8">
          <p>© 2025 Ellekitch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;