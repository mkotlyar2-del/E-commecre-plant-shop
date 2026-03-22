export function About() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
          About Plant Shop
        </h1>

        <div className="prose prose-lg max-w-none space-y-6">
          <p className="text-lg text-foreground leading-relaxed">
            Welcome to Plant Shop, where our passion for greenery meets our commitment to helping you create the perfect indoor oasis. Founded in 2020, we've grown from a small local nursery to a trusted source for houseplants and plant care expertise.
          </p>

          <h2 className="text-2xl mt-8 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Mission
          </h2>
          <p className="text-foreground leading-relaxed">
            We believe that everyone deserves to experience the joy and benefits of living with plants. Our mission is to make plant parenthood accessible, enjoyable, and successful for everyone – from complete beginners to seasoned collectors.
          </p>

          <h2 className="text-2xl mt-8 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            What We Offer
          </h2>
          <div className="bg-[#F5F3F0] rounded-lg p-6">
            <ul className="space-y-3 text-foreground">
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Carefully selected, healthy plants from trusted growers</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Detailed care instructions with every purchase</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Expert plant care advice and support</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>30-day plant guarantee for your peace of mind</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span>Sustainable packaging and eco-friendly practices</span>
              </li>
            </ul>
          </div>

          <h2 className="text-2xl mt-8 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Values
          </h2>
          <p className="text-foreground leading-relaxed">
            <strong>Quality First:</strong> We hand-select every plant to ensure you receive only the healthiest specimens.
          </p>
          <p className="text-foreground leading-relaxed">
            <strong>Education:</strong> We're committed to sharing our knowledge and helping you become a confident plant parent.
          </p>
          <p className="text-foreground leading-relaxed">
            <strong>Sustainability:</strong> We prioritize eco-friendly practices in everything we do, from sourcing to packaging.
          </p>
          <p className="text-foreground leading-relaxed">
            <strong>Community:</strong> We're building a community of plant lovers who support and inspire each other.
          </p>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mt-8">
            <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Get in Touch
            </h3>
            <p className="text-foreground">
              Have questions? We'd love to hear from you! Reach out to our team at{' '}
              <a href="mailto:hello@plantshop.com" className="text-primary hover:underline">
                hello@plantshop.com
              </a>{' '}
              or follow us on social media for daily plant inspiration and care tips.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
