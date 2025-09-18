import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import heroProductImage from '@/assets/hero-product.jpg';

const HeroSection = () => {
  const [selectedVariant, setSelectedVariant] = useState('beige');
  const [quantity, setQuantity] = useState(1);

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Brand Name */}
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">ELLEKITCH</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Product Info */}
          <div className="space-y-8">
            {/* Product Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-wood-dark leading-tight">
              Wooden Tree Design Heat Resistant Trivet
            </h1>

            {/* Price and CTA */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-3xl md:text-4xl font-bold text-wood-dark">$17.99</span>
              </div>
              
              <Button className="btn-cta w-full lg:w-3/4 text-xl py-6">
                Buy Now - $17.99
              </Button>
            </div>

            {/* Selectors */}
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Variant Selector */}
              <div className="space-y-3">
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
              <div className="space-y-3">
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
          </div>

          {/* Right Column - Product Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="product-card max-w-md w-full">
              <img 
                src={heroProductImage} 
                alt="Wooden Tree Design Heat Resistant Trivet in different color variants"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;