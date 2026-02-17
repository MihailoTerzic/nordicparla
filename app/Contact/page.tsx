'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import InstaFeed from '@/components/instafeed';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    // Format the message
    const formattedMessage = `
E-post: ${formData.email}
Namn: ${formData.name}
Telefon: ${formData.phone || 'Ej angivet'}
Tjänst: ${formData.service || 'Ej vald'}

Meddelande:
${formData.message}
    `;

    await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      {
        name: formData.name,
        email: formData.email,
        message: formattedMessage,
      },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    );

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });

    setTimeout(() => setSubmitted(false), 3000);
  } catch (error) {
    console.error('Email send error:', error);
    alert('There was an error sending your message. Please try again later or contact us directly at info@nordicparla.com');
  }
};




  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telefon',
      content: '+46 73 782 69 23',
      link: 'tel:+46737826923',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'E-post',
      content: 'info@nordicparla.com',
      link: 'mailto:info@nordicparla.com',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Område',
      content: 'Larsbergsvägen 11, 181 38 Lidingö',
      link: null,
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Öppettider',
      content: 'Mån-Fre: 8:00-17:00',
      link: null,
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Kontakta Oss</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Vi är här för att hjälpa dig. Hör av dig så återkommer vi så snart som möjligt!
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-900">
                  {info.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-blue-900 hover:text-blue-700 font-medium break-words"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-gray-700">{info.content}</p>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Skicka Oss Ett Meddelande
              </h2>
              <p className="text-gray-600 mb-8">
                Fyll i formuläret nedan så återkommer vi inom 24 timmar. Du kan också ringa eller maila oss direkt för snabbare svar.
              </p>

              {submitted ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Tack för ditt meddelande!
                  </h3>
                  <p className="text-gray-600">
                    Vi har tagit emot din förfrågan och återkommer så snart som möjligt.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                      Namn *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                      placeholder="Ditt fullständiga namn"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                      E-post *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                      placeholder="din.email@exempel.se"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                      placeholder="+46 XX XXX XX XX"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-gray-700 font-medium mb-2">
                      Tjänst av Intresse
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                    >
                      <option value="">Välj en tjänst</option>
                      <option value="hemstadning">Hemstädning</option>
                      <option value="kontor">Kontorsstädning</option>
                      <option value="storstadning">Storstädning</option>
                      <option value="flyttstadning">Flyttstädning</option>
                      <option value="fonsterputs">Fönsterputs</option>
                      <option value="annat">Annat</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                      Meddelande *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors resize-none"
                      placeholder="Berätta om dina städbehov..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-900 to-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-800 hover:to-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>Skicka Meddelande</span>
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>

            <div>
              <div className="bg-gradient-to-br from-blue-900 to-green-700 text-white rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-6">Varför Kontakta Oss?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Få kostnadsfri offert inom 24 timmar</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Boka en tid som passar just dig</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Få svar på alla dina frågor</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Skräddarsydda städlösningar för dina behov</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Vanliga Frågor
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Hur snabbt kan ni komma?
                    </h4>
                    <p className="text-gray-600">
                      Vi kan ofta boka in städning inom 1-3 dagar beroende på tillgänglighet.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Behöver jag vara hemma?
                    </h4>
                    <p className="text-gray-600">
                      Nej, många kunder väljer att lämna nyckel eller kod. Vi är fullt försäkrade.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Vad kostar en städning?
                    </h4>
                    <p className="text-gray-600">
                      Priset beror på typ av städning och storlek. Kontakta oss för exakt offert.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Föredrar Du Att Ringa?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Ring oss direkt så hjälper vi dig på en gång!
          </p>
          <a
            href="tel:+46737826923"
            className="inline-flex items-center space-x-3 bg-blue-900 text-white px-12 py-5 rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl text-xl"
          >
            <Phone className="w-6 h-6" />
            <span>+46 73 782 69 23</span>
          </a>
        </div>
      </section>

      <section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
      Hitta Oss på Kartan
    </h2>
    <div className="rounded-2xl overflow-hidden shadow-2xl h-96 md:h-96">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2034.084713850834!2d18.139490377378!3d59.34823370950714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f82c45dd834ab%3A0x98e622cd1902477e!2sLarsbergsv%C3%A4gen%2011%2C%20181%2038%20Liding%C3%B6%2C%20Sweden!5e0!3m2!1sen!2srs!4v1771080134320!5m2!1sen!2srs"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Nordic Pärla location map"
      />
    </div>
    <p className="text-center text-gray-600 mt-6 text-lg">
      Vi täcker hela Sverige och erbjuder tjänster från norr till söder. Klicka på kartan för att utforska vårt serviceområde.
    </p>
  </div>
</section>

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        Vi Arbetar i Stockholm
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Vi är baserade i Lidingö och arbetar regelbundet i flera områden runt Stockholm – men erbjuder städtjänster i hela Sverige.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {[
        'Lidingö',
        'Gärdet',
        'Östermalm',
        'Djurgården',
        'Solna',
      ].map((area, index) => (
        <div
          key={index}
          className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          <h3 className="text-xl font-semibold text-gray-900">{area}</h3>
        </div>
      ))}
    </div>

    <p className="text-center text-gray-600 mt-10 text-lg">
      Är ditt område inte listat? Kontakta oss så ser vi vad vi kan göra!
    </p>
  </div>
</section>

   

<section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
      Följ Oss på Sociala Medier
    </h2>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Instagram Feed */}
      <div className="bg-white rounded-2xl h-80 overflow-hidden shadow-xl p-4">
        <InstaFeed />
      </div>

      {/* Facebook Page */}
      <div className="bg-white h-80 rounded-2xl overflow-hidden shadow-xl p-4">
        <iframe
          src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D61588101928595&tabs=timeline&width=500&height=500&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
          width="100%"
          height="500"
          style={{ border: "none", overflow: "hidden" }}
          scrolling="no"
          frameBorder="0"
          allowFullScreen={true}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          title="Nordic Pärla Facebook Page"
        />
      </div>
    </div>

    {/* Why Follow Us */}
    <div className="mt-12 bg-white rounded-2xl p-8 shadow-xl">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Varför Följa Oss?
      </h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li className="flex items-start space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700">Få före och efter-bilder av våra städningar</span>
        </li>
        <li className="flex items-start space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700">Läs recensioner från nöjda kunder</span>
        </li>
        <li className="flex items-start space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700">Få tips och tricks för hemstädning</span>
        </li>
        <li className="flex items-start space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          <span className="text-gray-700">Motta exklusiva erbjudanden och rabatter</span>
        </li>
      </ul>
    </div>
  </div>
</section>

    </div>
  );
}
