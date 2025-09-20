import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Efren Stamm",
    rating: 4,
    review: "Same as description and quick delivered~ fortunately, merchant is okay, but seller need to pack more carefully~no bubble"
  },
  {
    name: "Delmar Emmerich", 
    rating: 5,
    review: "Arrived sooner than expected. The overall finish is fine and I like the design. I have a luxurious feeling because it's wood. I don't need up to 3, but I bought it. I don't know if it will break, but I intend to repurchase."
  },
  {
    name: "Forrest Turner",
    rating: 4,
    review: "It seems better than the color is bright."
  },
  {
    name: "Francisco Bernhard",
    rating: 5,
    review: "You can raise hot ones right away and use them for dining desk decoration. I like that I can raise hot ones right away and use them for dining desk decoration. I like that"
  }
];

const TestimonialsSection = () => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted'}`}
      />
    ));
  };

  return (
    <section className="py-8 bg-surface">
      <div className="container-custom">
        <div className="text-center mb-8">
          {/* Average Rating Display */}
          <div className="mb-4">
            <div className="flex items-center justify-center gap-2">
              <span className="text-primary">⭐️⭐️⭐️⭐️☆</span>
              <span className="text-sm text-content">4.53/5 based on 15 reviews</span>
            </div>
          </div>
          <h2>What Our Customers Say</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="product-card text-center">
              <div className="mb-3">
                <h4 className="font-semibold text-wood-dark mb-1 text-sm">{testimonial.name}</h4>
                <div className="flex justify-center gap-1 mb-2">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              <p className="text-content text-xs leading-snug">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;