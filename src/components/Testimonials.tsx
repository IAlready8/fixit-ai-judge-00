import { Star } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager at Stripe",
      content: "FixIt transformed how I write product specs. The VC judge caught gaps I missed, and my proposals now get approved 3x faster.",
      rating: 5,
      avatar: "SC"
    },
    {
      name: "Marcus Williams",
      role: "Design Lead at Airbnb",
      content: "Finally, an AI that gives design feedback like a senior creative director. The military persona keeps my presentations razor-sharp.",
      rating: 5,
      avatar: "MW"
    },
    {
      name: "Dr. Elena Vasquez",
      role: "Research Director",
      content: "The professor judge elevated my research papers to publication quality. It's like having a peer reviewer available 24/7.",
      rating: 5,
      avatar: "EV"
    },
    {
      name: "James Morrison",
      role: "Startup Founder",
      content: "Our pitch deck went from 4/10 to 9.2/10 in two iterations. We raised our Series A the next week. FixIt paid for itself 1000x over.",
      rating: 5,
      avatar: "JM"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Trusted by <span className="bg-gradient-primary bg-clip-text text-transparent">Power Users</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who've transformed their content with FixIt
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-primary rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-300" />
                <div className="relative bg-card border border-border rounded-xl p-8 h-full hover:border-primary/40 transition-all duration-300">
                  {/* Rating */}
                  <div className="flex space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  {/* Content */}
                  <blockquote className="text-lg leading-relaxed mb-6">
                    "{testimonial.content}"
                  </blockquote>
                  
                  {/* Author */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-semibold text-primary">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-semibold">4.9/5</span>
            </div>
            <span>•</span>
            <span>12,000+ users</span>
            <span>•</span>
            <span>500M+ pieces of content improved</span>
          </div>
        </div>
      </div>
    </section>
  );
};