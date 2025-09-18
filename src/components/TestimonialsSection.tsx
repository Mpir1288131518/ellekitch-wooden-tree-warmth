import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Mitchell",
    rating: 5,
    review: "Beautiful design and works perfectly! The modular pieces are so clever - I use them as coasters for tea and then combine them for hot dishes. Quality is excellent."
  },
  {
    name: "David Chen", 
    rating: 5,
    review: "Love how these look on my kitchen counter. They're both functional and decorative. The wood quality is outstanding and they've held up perfectly after months of use."
  },
  {
    name: "Maria Rodriguez",
    rating: 5,
    review: "These trivets are exactly what I was looking for! The heat protection is fantastic and the tree design adds such a nice natural touch to my modern kitchen."
  },
  {
    name: "James Wilson",
    rating: 5,
    review: "Great purchase! The modular design is genius - you can configure them however you need. Easy to clean and store. Highly recommend for anyone who loves quality kitchen accessories."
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
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2>What Our Customers Say</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="product-card text-center">
              <div className="mb-4">
                <h4 className="font-semibold text-wood-dark mb-2">{testimonial.name}</h4>
                <div className="flex justify-center gap-1 mb-3">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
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