import { Button } from '@/components/ui/button';

const CallToActionSection = () => {
  return (
    <section className="py-8 bg-background">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <div className="product-card">
            <div className="space-y-4">
              <h2 className="font-bold text-wood-dark">
                Ready to Transform Your Kitchen?
              </h2>
              
              <p className="text-content">
                Get your Wooden Tree Design Heat Resistant Trivet today and enjoy both style and protection for your precious surfaces.
              </p>
              
              <div className="space-y-3">
                <Button className="btn-cta text-xl py-6 px-12">
                  Order Now - $17.99
                </Button>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Free shipping on all orders • 30-day money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;