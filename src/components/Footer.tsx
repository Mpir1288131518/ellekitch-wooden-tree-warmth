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
    <footer className="py-8 bg-wood-medium text-wood-light">
      <div className="container-custom">
        {/* Store Features */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {storeFeatures.map((feature, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto">
                <feature.icon className="w-4 h-4 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-sm text-wood-light">{feature.title}</h3>
              <p className="text-xs text-wood-light/80">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="text-center mb-4">
          <h4 className="font-semibold mb-2 text-sm text-wood-light">Follow Us</h4>
          <div className="flex justify-center gap-3">
            <a 
              href="https://www.instagram.com/ellekitchshop/" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-4 h-4 text-primary-foreground" />
            </a>
            <a 
              href="https://uk.pinterest.com/ellekitchshop/" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors"
              aria-label="Follow us on Pinterest"
            >
              <Pinterest className="w-4 h-4 text-primary-foreground" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-wood-light/60 border-t border-wood-light/20 pt-3">
          <p>© 2025 Ellekitch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;