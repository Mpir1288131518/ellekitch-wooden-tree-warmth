import detailImage from '@/assets/detail-1.jpg';
import variantsImage from '@/assets/variants.jpg';

const AdditionalImages = () => {
  return (
    <section className="py-8 bg-surface">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Detail Image */}
          <div className="product-card">
            <div className="aspect-square overflow-hidden">
              <img 
                src={detailImage} 
                alt="Close-up detail of wooden tree trivet showing premium wood grain and craftsmanship"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-wood-dark mb-1">Premium Craftsmanship</h3>
              <p className="text-content">Every detail carefully crafted for lasting beauty</p>
            </div>
          </div>

          {/* Variants Image */}
          <div className="product-card">
            <div className="aspect-square overflow-hidden">
              <img 
                src={variantsImage} 
                alt="Two color variants of wooden tree trivet - beige and brown options"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-wood-dark mb-1">Multi-Functional Use</h3>
              <p className="text-content">Perfect as a trivet, coaster, or stylish tabletop accent</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalImages;