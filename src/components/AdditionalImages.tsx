import detailImage from '@/assets/detail-1.jpg';
import variantsImage from '@/assets/variants.jpg';

const AdditionalImages = () => {
  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Detail Image */}
          <div className="product-card">
            <img 
              src={detailImage} 
              alt="Close-up detail of wooden tree trivet showing premium wood grain and craftsmanship"
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-6 text-center">
              <h3 className="font-semibold text-wood-dark mb-2">Premium Craftsmanship</h3>
              <p className="text-muted-foreground">Every detail carefully crafted for lasting beauty</p>
            </div>
          </div>

          {/* Variants Image */}
          <div className="product-card">
            <img 
              src={variantsImage} 
              alt="Two color variants of wooden tree trivet - beige and brown options"
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-6 text-center">
              <h3 className="font-semibold text-wood-dark mb-2">Beautiful Color Options</h3>
              <p className="text-muted-foreground">Choose the perfect shade to match your kitchen</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalImages;