import lifestyleImage from '@/assets/lifestyle-1.jpg';

const ProductDescription = () => {
  return (
    <section className="py-6 bg-surface">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* Left Column - Description */}
          <div className="space-y-4">
            <p className="text-content">
              Transform your kitchen into an elegant space while protecting your precious surfaces. 
              Our premium wooden tree trivet combines stunning natural beauty with superior heat 
              protection— giving you both style and peace of mind with every meal.
            </p>
            
            <p className="text-content">
              Each trivet is carefully crafted from sustainable wood, featuring a unique modular 
              design that resembles delicate tree leaves. The clever construction allows individual 
              pieces to be used as coasters or combined to form larger trivets for pots and serving dishes.
            </p>
          </div>

          {/* Right Column - Lifestyle Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="product-card max-w-sm w-full aspect-square overflow-hidden">
              <img 
                src={lifestyleImage} 
                alt="Wooden tree trivet being used in a modern kitchen with a hot teapot"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDescription;