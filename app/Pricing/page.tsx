import { Check, Star, Sparkles, Info } from 'lucide-react';

export default function Pricing() {
  const packages = [
    {
      name: 'Basic',
      description: 'Perfekt för mindre hem och lägenheter',
      price: '399',
      unit: 'kr/timme',
      features: [
        'Damning och dammtorkning',
        'Dammsugning och mopping',
        'Grundlig kök- och badrumsstädning',
        'Sophantering',
        'Flexibel bokning',
        'Miljövänliga produkter',
      ],
      highlighted: false,
      color: 'from-blue-600 to-blue-700',
    },
    {
      name: 'Premium',
      description: 'Mest populära paketet för familjer',
      price: '599',
      unit: 'kr/timme',
      features: [
        'Allt i Basic-paketet',
        'Fönsterputs (invändigt)',
        'Möbeldamning under kuddar',
        'Extra uppmärksamhet på detaljer',
        'Prioriterad bokning',
        'Samma städare varje gång',
      ],
      highlighted: true,
      color: 'from-green-600 to-green-700',
    },
    {
      name: 'Deluxe',
      description: 'Total omsorg för ditt hem',
      price: '799',
      unit: 'kr/timme',
      features: [
        'Allt i Premium-paketet',
        'Fönsterputs (in- och utvändigt)',
        'Vitvaror (ugn, kyl, mikro)',
        'Garderober och förvaringsutrymmen',
        'Bakom och under alla möbler',
        'Kvalitetskontroll efter städning',
      ],
      highlighted: false,
      color: 'from-blue-800 to-green-700',
    },
  ];

  const additionalServices = [
    { service: 'Flyttstädning', price: 'Från 3,500 kr' },
    { service: 'Storstädning', price: 'Från 2,500 kr' },
    { service: 'Kontorsstädning', price: 'Från 450 kr/timme' },
    { service: 'Fönsterputs (separat)', price: 'Från 35 kr/fönster' },
    { service: 'Mattvätt', price: 'Från 150 kr/m²' },
    { service: 'Byggstädning', price: 'På förfrågan' },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Priser</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Transparenta och konkurrenskraftiga priser för professionell städning
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Välj Ditt Paket
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Alla paket inkluderar professionell städning med försäkrade medarbetare
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all hover:-translate-y-2 ${
                  pkg.highlighted ? 'ring-4 ring-green-500 scale-105' : ''
                }`}
              >
                {pkg.highlighted && (
                  <div className="bg-gradient-to-r from-green-600 to-green-700 text-white text-center py-2 font-semibold flex items-center justify-center space-x-2">
                    <Star className="w-4 h-4" />
                    <span>MEST POPULÄR</span>
                    <Star className="w-4 h-4" />
                  </div>
                )}

                <div className={`bg-gradient-to-r ${pkg.color} text-white p-8`}>
                  <h3 className="text-3xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-blue-100 mb-6">{pkg.description}</p>
                  <div className="flex items-baseline mb-2">
                    <span className="text-5xl font-bold">{pkg.price}</span>
                    <span className="text-xl ml-2 text-blue-100">{pkg.unit}</span>
                  </div>
                </div>

                <div className="p-8">
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:+46737826923"
                    className={`block w-full text-center py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl ${
                      pkg.highlighted
                        ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                        : 'bg-blue-900 text-white hover:bg-blue-800'
                    }`}
                  >
                    Boka Nu
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-100 border-l-4 border-blue-600 p-6 rounded-lg flex items-start space-x-4">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">Minsta bokningstid</h4>
              <p className="text-blue-800">
                Vi har en minsta bokningstid på 3 timmar för att säkerställa högsta kvalitet på städningen. För större hem eller storstädning rekommenderar vi längre bokningstider.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Tilläggstjänster
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Skräddarsydda lösningar för specifika behov
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {additionalServices.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {item.service}
                </h3>
                <p className="text-blue-900 font-bold text-xl">{item.price}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-900 to-green-700 text-white p-8 rounded-2xl text-center max-w-3xl mx-auto">
            <Sparkles className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Rabatter & Erbjudanden</h3>
            <ul className="text-left space-y-3 text-blue-100 max-w-md mx-auto">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-300" />
                <span>10% rabatt vid fast bokning (varje vecka)</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-300" />
                <span>15% rabatt vid bokning varannan vecka</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-300" />
                <span>Första gången kund? Ring för specialerbjudande!</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Få Din Kostnadsfria Offert
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Kontakta oss idag så hjälper vi dig att hitta den perfekta städlösningen för just dina behov och budget
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+46737826923"
              className="bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl"
            >
              Ring: +46 73 782 69 23
            </a>
            <a
              href="mailto:nordicparla@gmail.com"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl"
            >
              Maila: nordicparla@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
