import { Check } from 'lucide-react';

export default function Packages() {
  const packages = [
    {
      name: 'Express Detail',
      price: '$99',
      duration: '1-2 hours',
      features: [
        'Exterior hand wash',
        'Wheel & tire cleaning',
        'Interior vacuum',
        'Window cleaning',
        'Air freshener',
      ],
      popular: false,
    },
    {
      name: 'Premium Detail',
      price: '$199',
      duration: '3-4 hours',
      features: [
        'Everything in Express',
        'Clay bar treatment',
        'Premium wax application',
        'Deep interior clean',
        'Leather conditioning',
        'Engine bay cleaning',
      ],
      popular: true,
    },
    {
      name: 'Ultimate Detail',
      price: '$349',
      duration: '5-6 hours',
      features: [
        'Everything in Premium',
        'Paint correction',
        'Ceramic coating application',
        'Headlight restoration',
        'Pet hair removal',
        'Odor elimination treatment',
        '6-month warranty',
      ],
      popular: false,
    },
  ];

  return (
    <section id="packages" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Detailing Packages
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Transparent pricing with no hidden fees—choose the package that fits your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                pkg.popular
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-orange-300 shadow-2xl scale-105'
                  : 'bg-card-bg border border-gray-200 shadow-lg'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-navy font-bold rounded-full text-sm">
                  MOST POPULAR
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-navy mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text mb-1">
                  {pkg.price}
                </div>
                <p className="text-muted">{pkg.duration}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <Check size={20} className="text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center px-6 py-4 rounded-lg font-bold transition-all ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-navy hover:shadow-xl transform hover:scale-105'
                    : 'bg-navy text-white hover:bg-navy/90'
                }`}
              >
                SELECT PACKAGE
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted">
            Custom packages available for fleet services and special requests.{' '}
            <a href="#contact" className="text-orange-500 font-semibold hover:underline">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
