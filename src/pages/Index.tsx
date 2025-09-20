import HeroSection from '../components/HeroSection';
import ProductDescription from '../components/ProductDescription';
import VideoSection from '../components/VideoSection';
import FeaturesSection from '../components/FeaturesSection';
import SpecificationsSection from '../components/SpecificationsSection';
import AdditionalImages from '../components/AdditionalImages';
import FAQSection from '../components/FAQSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CallToActionSection from '../components/CallToActionSection';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section with brand, title, CTA, selectors, key features, and product image */}
      <HeroSection />
      
      {/* Product Description with lifestyle image */}
      <ProductDescription />
      
      {/* Video Section - landscape product demo */}
      <VideoSection />
      
      {/* Features Section - Why You'll Love This (4 remaining features) */}
      <FeaturesSection />
      
      {/* Additional Product Images (moved before specifications) */}
      <AdditionalImages />
      
      {/* Product Specifications */}
      <SpecificationsSection />
      
      {/* FAQ Section with accordion */}
      <FAQSection />
      
      {/* Customer Testimonials */}
      <TestimonialsSection />
      
      {/* Final Call-to-Action */}
      <CallToActionSection />
      
      {/* Footer with features and social links */}
      <Footer />
    </main>
  );
};

export default Index;
