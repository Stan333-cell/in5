import { Clock, Award, ThumbsUp, Shield } from 'lucide-react';

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: Clock,
      title: '5+ Years Experience',
      description: 'Trusted by Seattle drivers since 2018',
    },
    {
      icon: Award,
      title: 'Certified Professionals',
      description: 'IDA-certified detailers with ongoing training',
    },
    {
      icon: ThumbsUp,
      title: '500+ Happy Clients',
      description: '4.9/5 average rating across all platforms',
    },
    {
      icon: Shield,
      title: '100% Satisfaction Guarantee',
      description: "We'll make it right or your money back",
    },
  ];

  return (
    <section className="py-20 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose Innovative Mobile Detailing
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We're not just another detailing service—we're your vehicle care partner
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <benefit.icon size={36} className="text-navy" />
              </div>
              <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                {benefit.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
