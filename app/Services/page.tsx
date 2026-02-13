import { Home, Building2, Sparkles, Wrench, CheckCircle, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Home className="w-12 h-12" />,
      title: 'Hemstädning',
      description: 'Professionell städning av ditt hem med fokus på varje detalj',
      features: [
        'Damning och dammtorkning',
        'Golvvård (dammsugning och mopping)',
        'Kök och badrum',
        'Fönsterputs',
        'Möbler och ytor',
        'Anpassad efter dina behov',
      ],
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: 'Kontorsstädning',
      description: 'Håll ditt arbetsområde rent och professionellt',
      features: [
        'Daglig eller veckovis städning',
        'Kontorsytor och skrivbord',
        'Mötesrum och gemensamma utrymmen',
        'Toaletter och personalrum',
        'Sophantering',
        'Flexibla tider utanför kontorstid',
      ],
      color: 'from-green-600 to-green-800',
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Storstädning',
      description: 'Djuprengöring för en grundlig fräschör',
      features: [
        'Komplett genomgång av alla rum',
        'Bakom och under möbler',
        'Fönster invändigt och utvändigt',
        'Vitvaror (ugn, kyl, frys)',
        'Garderober och förvaringsutrymmen',
        'Perfekt vid flytt eller säsongsväxling',
      ],
      color: 'from-blue-500 to-green-500',
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Specialstädning',
      description: 'Anpassade lösningar för specifika behov',
      features: [
        'Flyttstädning',
        'Byggstädning',
        'Fönsterputs',
        'Mattvätt',
        'Trädgårdsmöbler',
        'Event och mässstädning',
      ],
      color: 'from-blue-700 to-green-600',
    },
  ];

  const process = [
    {
      step: '1',
      title: 'Kontakt',
      description: 'Ring eller maila oss för att diskutera dina städbehov',
    },
    {
      step: '2',
      title: 'Offert',
      description: 'Vi ger dig en kostnadsfri och tydlig offert',
    },
    {
      step: '3',
      title: 'Bokning',
      description: 'Välj en tid som passar dig bäst',
    },
    {
      step: '4',
      title: 'Städning',
      description: 'Vårt team utför jobbet med precision och omsorg',
    },
    {
      step: '5',
      title: 'Uppföljning',
      description: 'Vi säkerställer att du är 100% nöjd',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Våra Tjänster</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Skräddarsydda städlösningar för alla behov - från vardagsstädning till specialuppdrag
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className={`bg-gradient-to-r ${service.color} text-white p-8`}>
                  <div className="flex items-center space-x-4 mb-4">
                    {service.icon}
                    <h3 className="text-3xl font-bold">{service.title}</h3>
                  </div>
                  <p className="text-blue-100 text-lg">{service.description}</p>
                </div>

                <div className="p-8">
                  <h4 className="font-semibold text-gray-900 mb-4 text-lg">Inkluderar:</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Så Fungerar Det
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Enkel och smidig process från första kontakt till färdig städning
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-green-500 transform -translate-y-1/2"></div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {process.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-2xl p-6 shadow-lg mb-4 hover:shadow-xl transition-all transform hover:-translate-y-1">
                    <div className="bg-gradient-to-br from-blue-600 to-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  {index < process.length - 1 && (
                    <div className="md:hidden flex justify-center">
                      <ArrowRight className="w-6 h-6 text-blue-600 transform rotate-90" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-900 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Redo för en Skinande Ren Start?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Kontakta oss idag för en kostnadsfri offert. Vi skräddarsyr en städlösning som passar just dina behov!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+46737826923"
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg inline-flex items-center justify-center space-x-2"
            >
              <span>Ring: +46 73 782 69 23</span>
            </a>
            <a
              href="mailto:nordicparla@gmail.com"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg inline-flex items-center justify-center space-x-2"
            >
              <span>Maila Oss</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
