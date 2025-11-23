import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import heroProductImage from '@/assets/hero-product.jpg';
import KeyFeatures from './KeyFeatures';

const HeroSection = () => {
  const [selectedVariant, setSelectedVariant] = useState('beige');
  const [quantity, setQuantity] = useState(1);

  // Variant ID mapping
  const variantIds = {
    beige: '52164400873801',
    brown: '52164400906569'
  };

  // Generate dynamic checkout URL
  const getCheckoutUrl = () => {
    const variantId = variantIds[selectedVariant as keyof typeof variantIds];
    return `https://ellekitch.com/cart/${variantId}:${quantity}`;
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Product Info */}
          <div className="space-y-6">
            {/* Brand Name - Left Aligned */}
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">ELLEKITCH</p>
            
            {/* Product Title */}
            <h1 className="main-title font-bold text-wood-dark leading-tight">
              Wooden Tree Design Heat Resistant Trivet
            </h1>

            {/* Average Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                <span className="text-primary">⭐️⭐️⭐️⭐️☆</span>
              </div>
              <span className="text-sm text-content">4.53/5 based on 15 reviews</span>
            </div>

            {/* Selectors */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Variant Selector */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-wood-dark">Color Variant</label>
                <Select value={selectedVariant} onValueChange={setSelectedVariant}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select color" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beige">Beige</SelectItem>
                    <SelectItem value="brown">Brown</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-wood-dark">Quantity</label>
                <Select value={quantity.toString()} onValueChange={(value) => setQuantity(parseInt(value))}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* CTA Button */}
            <div className="space-y-4">
              <Button 
                className="btn-cta text-xl py-6" 
                asChild
              >
                <a 
                  href={getCheckoutUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buy Now - £17.99
                </a>
              </Button>
            </div>

            {/* Key Features */}
            <KeyFeatures />
          </div>

          {/* Right Column - Product Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="product-card max-w-sm w-full aspect-square overflow-hidden">
              <img 
                src={heroProductImage} 
                alt="Wooden Tree Design Heat Resistant Trivet in different color variants"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;