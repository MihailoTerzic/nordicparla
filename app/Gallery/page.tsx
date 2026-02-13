import { Sparkles } from 'lucide-react';

export default function Gallery() {
  const beforeAfter = [
    {
      category: 'Kök',
      description: 'Från grums till glans - professionell köksrengöring',
    },
    {
      category: 'Badrum',
      description: 'Skinande rent och fräscht badrum',
    },
    {
      category: 'Vardagsrum',
      description: 'Perfekt städat vardagsrum redo för avkoppling',
    },
    {
      category: 'Kontor',
      description: 'Produktiv miljö med professionell kontorsstädning',
    },
    {
      category: 'Fönster',
      description: 'Kristallklara fönster som släpper in ljuset',
    },
    {
      category: 'Entré',
      description: 'Välkomnande och prydlig entré',
    },
  ];

  const testimonials = [
    {
      name: 'Anna Andersson',
      location: 'Stockholm',
      rating: 5,
      text: 'Otroligt nöjd med Nordic Pärla! De är professionella, noggranna och använder miljövänliga produkter. Mitt hem har aldrig varit renare.',
    },
    {
      name: 'Erik Larsson',
      location: 'Göteborg',
      rating: 5,
      text: 'Perfekt för mitt företag. De kommer efter arbetstid och lämnar kontoret skinande rent. Mycket pålitliga och prisvärt!',
    },
    {
      name: 'Maria Johansson',
      location: 'Malmö',
      rating: 5,
      text: 'Bästa flyttstädningen jag någonsin upplevt. Fick tillbaka hela depositionen tack vare deras fantastiska arbete.',
    },
    {
      name: 'Stefan Berg',
      location: 'Uppsala',
      rating: 5,
      text: 'Vi har använt Nordic Pärla i över ett år nu. Konsekvent hög kvalitet varje gång. Kan inte rekommendera dem nog!',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Galleri</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Se resultatet av vår professionella städning - från före till efter
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Våra Resultat Talar För Sig Själva
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Vi är stolta över varje städning vi utför och den synliga skillnad vi gör
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beforeAfter.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-100 via-white to-green-100 flex items-center justify-center p-12">
                  <Sparkles className="w-24 h-24 text-blue-600 opacity-20 group-hover:scale-110 group-hover:opacity-30 transition-all" />
                </div>

                <div className="p-6 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.category}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>

                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Före & Efter
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl">
            <Sparkles className="w-12 h-12 text-blue-900 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Se Skillnaden Själv
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Varje städning är en transformation. Vi dokumenterar vårt arbete för att visa den kvalitet och omsorg vi lägger på varje uppdrag.
            </p>
            <a
              href="tel:+46737826923"
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-lg"
            >
              Boka Din Städning
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Vad Säger Våra Kunder?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Läs vad nöjda kunder säger om våra städtjänster
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600 text-sm">{testimonial.location}</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-600 to-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Har du använt våra tjänster? Vi skulle älska att höra från dig!
            </p>
            <a
              href="mailto:nordicparla@gmail.com"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg"
            >
              Dela Ditt Omdöme
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-900 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Redo att Uppleva Nordic Pärla Standard?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Låt oss göra ditt hem eller kontor lika skinande rent. Kontakta oss idag!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+46737826923"
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
            >
              Ring: +46 73 782 69 23
            </a>
            <a
              href="mailto:nordicparla@gmail.com"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg border-2 border-white"
            >
              Maila Oss
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
