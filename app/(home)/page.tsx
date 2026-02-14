import Image from 'next/image';
import { Sparkles, CheckCircle, Clock, Shield, Star } from 'lucide-react';
import InstaFeed from '../../components/instafeed';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Professionell Städning',
      description: 'Erfarna och tränade städare som levererar förstklassiga resultat',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Flexibla Tider',
      description: 'Vi anpassar oss efter ditt schema för maximal bekvämlighet',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Försäkrade & Granskade',
      description: 'All vår personal är försäkrad och noggrant kontrollerad',
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Garanterad Kvalitet',
      description: 'Vi står bakom vårt arbete med 100% nöjdhetsgaranti',
    },
  ];

  const benefits = [
    'Miljövänliga städprodukter',
    'Erfaren och utbildad personal',
    'Anpassade städlösningar',
    'Konkurrenskraftiga priser',
    'Snabb och pålitlig service',
    'Nöjd kund-garanti',
  ];

  return (
    <div>
   <section className="relative bg-gradient-to-br h-screen flex justify-center items-center from-blue-50 via-white to-green-50 py-20 overflow-hidden">
       <Image
    src="/bg.jpg"
    alt="Städning i hemmet"
    
    fill
    priority
    className="object-cover opacity-40"
  />

  

        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Sveriges mest pålitliga städfirma</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              Skinande Rent,
              <span className="block bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                Varje Gång
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Professionell städning för hem och företag. Vi gör ditt utrymme perfekt rent så att du kan fokusera på det som verkligen betyder något.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+46737826923"
                className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Ring Oss Nu
              </a>
              <Link
                href="/Pricing"
                className="bg-white/30 text-blue-400 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border-2 border-blue-400"
              >
                Få Offert
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Varför Välja Nordic Pärla?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Vi erbjuder mer än bara städning - vi ger dig sinnesfrid och ett skinande rent hem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-blue-900 shadow-md">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      
    
    
      <section className="py-20 bg-gradient-to-br from-blue-900 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Vi Gör Skillnad i Varje Detalj
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Vårt team av dedikerade städproffs arbetar med precision och omsorg för att säkerställa att varje hörn av ditt utrymme är perfekt rent.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                    <span className="text-blue-100">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 text-gray-900 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Boka Din Städning Idag</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <div className="bg-blue-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <span className="font-medium">Kontakta oss för offert</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <div className="bg-blue-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <span className="font-medium">Välj tid som passar dig</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <div className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <span className="font-medium">Njut av ett rent hem!</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-center text-gray-600 mb-4">Kontakta oss nu</p>
                <div className="flex flex-col space-y-2">
                  <a
                    href="tel:+46737826923"
                    className="text-center bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all"
                  >
                    +46 73 782 69 23
                  </a>
                  <a
                    href="mailto:nordicparla@gmail.com"
                    className="text-center bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
                  >
                    nordicparla@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

  <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        Baserade i Lidingö – Arbetar i Stockholm
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Nordic Pärla är baserat i Lidingö men erbjuder professionella städtjänster
        i flera områden runt Stockholm – alltid med samma höga kvalitet.
      </p>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
      {[
        'Lidingö',
        'Gärdet',
        'Östermalm',
        'Djurgården',
        'Solna',
      ].map((area, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          <span className="text-lg font-semibold text-gray-900">{area}</span>
        </div>
      ))}
    </div>

    <p className="text-center text-gray-600 text-lg">
      Bor du i ett annat område? Vi arbetar även utanför Stockholm – kontakta oss
      för en kostnadsfri offert.
    </p>
  </div>
</section>

    </div>
  );
}
