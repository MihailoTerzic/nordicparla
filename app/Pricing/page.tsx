import { Check, Sparkles } from 'lucide-react';
import PriceList from './PriceList';
import PriceCalculator from './PriceCalculator';

export default function Pricing() {
  const pricing = [
    {
      title: 'Flyttstädning',
      data: [
        { range: '0–19 m²', price: '1790 kr' },
        { range: '20–29 m²', price: '1890 kr' },
        { range: '30–39 m²', price: '1990 kr' },
        { range: '40–49 m²', price: '2390 kr' },
        { range: '50–59 m²', price: '2690 kr' },
        { range: '60–69 m²', price: '2890 kr' },
        { range: '70–79 m²', price: '2990 kr' },
        { range: '80–89 m²', price: '3190 kr' },
        { range: '90–99 m²', price: '3490 kr' },
        { range: '100–109 m²', price: '3690 kr' },
        { range: '110–119 m²', price: '4190 kr' },
        { range: '120–129 m²', price: '4299 kr' },
        { range: '130–139 m²', price: '4590 kr' },
        { range: '140–149 m²', price: '4790 kr' },
        { range: '150+ m²', price: '33 kr/m²' },
      ],
    },
    {
      title: 'Storstädning',
      data: [
        { range: '0–19 m²', price: '2090 kr' },
        { range: '20–29 m²', price: '2190 kr' },
        { range: '30–39 m²', price: '2290 kr' },
        { range: '40–49 m²', price: '2790 kr' },
        { range: '50–59 m²', price: '3190 kr' },
        { range: '60–69 m²', price: '3290 kr' },
        { range: '70–79 m²', price: '3390 kr' },
        { range: '80–89 m²', price: '3690 kr' },
        { range: '90–99 m²', price: '3990 kr' },
        { range: '100–109 m²', price: '4290 kr' },
        { range: '110–119 m²', price: '4690 kr' },
        { range: '120–129 m²', price: '4990 kr' },
        { range: '130–139 m²', price: '5290 kr' },
        { range: '140–149 m²', price: '5590 kr' },
        { range: '150+ m²', price: '39 kr/m²' },
      ],
    },
    {
      title: 'Visningsstädning',
      data: [
        { range: '0–50 m²', price: '47 kr/m²' },
        { range: '51–100 m²', price: '37 kr/m²' },
        { range: '101+ m²', price: '35 kr/m²' },
      ],
    },
    {
    title: 'Hemstädning (Abonnemang)',
    data: [
      { range: '1 gång per månad', price: '270 kr/h inkl. moms' },
      { range: '2 gånger per månad', price: '250 kr/h inkl. moms' },
      { range: '4 gånger per månad', price: '230 kr/h inkl. moms' },
      { range: 'Enstaka (kundens material)', price: '310 kr/h inkl. moms' },
      { range: 'Enstaka (företags material)', price: '350 kr/h inkl. moms' },
    ],
  },
  {
    title: 'Kontorsstädning',
    data: [
      { range: 'Dagtid (06:00–18:00)', price: 'fr. 380 kr/h exkl. moms' },
      { range: 'Kväll/Natt (18:00–06:00)', price: 'fr. 500 kr/h exkl. moms' },
      { range: 'Fönsterputs (standard)', price: '60 kr/st inkl. RUT' },
    ],
  },
  {
    title: 'Flytt- & Storstädning',
    data: [
      { range: 'Flyttstädning (0–19 m²)', price: '1790 kr' },
      { range: 'Storstädning (0–19 m²)', price: '2090 kr' },
      { range: 'Flyttstädning (150+ m²)', price: '33 kr/m²' },
      { range: 'Storstädning (150+ m²)', price: '39 kr/m²' },
    ],
  },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-900 to-green-700 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Priser</h1>
        <p className="text-xl text-blue-100">
          Transparenta priser – alltid efter RUT-avdrag
        </p>
      </section>

      
     

      {/* PRICING */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-10">
          {pricing.map((item, index) => (
            <PriceList
              key={item.title}
              title={item.title}
              data={item.data}
            />
          ))}
        </div>

        <p className="text-center text-gray-500 mt-10">
          Alla priser är inkl. moms och efter RUT-avdrag.
        </p>
      </section>

       <section className="py-20 bg-gray-50">
  <PriceCalculator />
</section>

      {/* BONUS */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-3xl shadow-xl p-10 text-center border border-gray-100">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-full shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Rabatter & Erbjudanden
            </h2>

            <p className="text-gray-600 mb-8">
              Få mer värde med våra förmånliga erbjudanden
            </p>

            <div className="space-y-4 max-w-md mx-auto text-left">
              <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3">
                <div className="flex items-center space-x-3">
                  <Check className="text-green-600" />
                  <span>Veckostädning</span>
                </div>
                <span className="font-semibold text-green-600">-10%</span>
              </div>

              <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3">
                <div className="flex items-center space-x-3">
                  <Check className="text-green-600" />
                  <span>Varannan vecka</span>
                </div>
                <span className="font-semibold text-green-600">-15%</span>
              </div>

              <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3">
                <div className="flex items-center space-x-3">
                  <Check className="text-green-600" />
                  <span>Nya kunder</span>
                </div>
                <span className="font-semibold text-blue-900">
                  Specialpris
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="py-20 text-center bg-white">
        <h2 className="text-4xl font-bold mb-4">Få en gratis offert</h2>
        <p className="text-gray-600 mb-6">
          Kontakta oss så hjälper vi dig direkt
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+46737826923"
            className="bg-blue-900 text-white px-6 py-3 rounded-xl"
          >
            Ring oss
          </a>
          <a
            href="mailto:info@nordicparla.com"
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Skicka mail
          </a>
        </div>
      </section>
    </div>
  );
}