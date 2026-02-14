import { Users, Target, Heart, Award, Leaf, Clock } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Passion',
      description: 'Vi älskar det vi gör och det syns i varje detalj av vårt arbete',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Precision',
      description: 'Noggrannhet och uppmärksamhet på detaljer är vår signatur',
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Miljömedvetenhet',
      description: 'Vi använder miljövänliga produkter för en hållbar framtid',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Kvalitet',
      description: 'Högsta standard i varje uppdrag vi tar oss an',
    },
  ];

  const stats = [
    { number: '500+', label: 'Nöjda Kunder' },
    { number: '5000+', label: 'Genomförda Städningar' },
    { number: '10+', label: 'Års Erfarenhet' },
    { number: '100%', label: 'Nöjdhetsgaranti' },
  ];

  const teamMembers = [
    {
      name: 'Ivana Jevtovic',
      role: 'VD',
      image: '/ivana.jpeg',
      bio: 'Anna har över 8 års erfarenhet inom professionell städning och ser till att varje uppdrag blir perfekt utfört.',
    },
    {
      name: 'Srdan Jevtovic',
      role: 'Styrelsesuppleant',
      image: '/srdan.jpeg',
      bio: 'Erik är expert på miljövänliga städmetoder och säkerställer att våra kunder alltid är nöjda.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Om Nordic Pärla</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Din pålitliga partner för professionell städning i hela Sverige
            </p>
          </div>
        </div>
      </section>

      {/* Our History Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Vår Historia</h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Nordic Pärla grundades med en enkel vision: att erbjuda den bästa städtjänsten i Sverige med fokus på kvalitet, tillförlitlighet och kundnöjdhet.
                </p>
                <p>
                  Genom åren har vi vuxit från ett litet lokalt företag till en av de mest betrodda städfirmorna i regionen. Vår framgång bygger på vårt engagemang för excellens och vår förmåga att leverera exceptionella resultat varje gång.
                </p>
                <p>
                  Vi är stolta över att ha byggt långvariga relationer med våra kunder, från privatpersoner till stora företag. Varje uppdrag, stort som litet, behandlas med samma omsorg och professionalism.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <Users className="w-8 h-8 text-blue-900" />
                <h3 className="text-2xl font-bold text-gray-900">Vårt Team</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Vårt team består av noggrant utvalda och tränade städproffs som delar vår passion för renlighet och kundservice. Varje teammedlem är:
              </p>
              <ul className="space-y-3">
                {[
                  'Fullt försäkrad och granskad',
                  'Utbildad i professionell städning',
                  'Kunnig om miljövänliga metoder',
                  'Engagerad i kundnöjdhet',
                  'Erfaren och pålitlig',
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Vårt Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Möt några av våra engagerade städproffs som gör skillnad varje dag
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-2xl font-bold text-gray-900 text-center">{member.name}</h3>
                <p className="text-center text-gray-600 mb-2">{member.role}</p>
                <p className="text-gray-600 text-center">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Våra Värderingar</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              De principer som vägleder oss i allt vi gör
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="bg-gradient-to-br from-blue-600 to-green-500 text-white w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nordic Pärla i Siffror</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Clock className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Redo att Börja?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Låt oss göra ditt hem eller kontor skinande rent. Kontakta oss idag för en kostnadsfri offert!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+46737826923"
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
            >
              Ring Oss: +46 73 782 69 23
            </a>
            <a
              href="mailto:nordicparla@gmail.com"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg"
            >
              Maila Oss
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
