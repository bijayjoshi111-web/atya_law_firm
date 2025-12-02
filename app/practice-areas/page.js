import Navigation from '../../components/navigation';
import Footer from '../../components/footer';

export default function PracticeAreasPage() {
  const practices = [
    { 
      title: 'Foreign Investment & Business', 
      desc: 'Comprehensive guidance on foreign investment regulations, company formation, and business establishment in Nepal. We assist international clients in navigating regulatory requirements.'
    },
    { 
      title: 'Corporate & Commercial Law', 
      desc: 'Mergers & acquisitions, corporate governance, commercial contracts, and regulatory compliance services for businesses of all sizes.'
    },
    { 
      title: 'Banking & Finance', 
      desc: 'Project finance, banking regulations, loan documentation, and financial sector advisory services for institutions and corporations.'
    },
    { 
      title: 'Real Estate & Property', 
      desc: 'Property transactions, land registration, real estate development, and property dispute resolution across Nepal.'
    },
    { 
      title: 'Tax & Revenue', 
      desc: 'Tax planning, compliance, disputes, and representation before revenue authorities for individuals and businesses.'
    },
    { 
      title: 'Intellectual Property', 
      desc: 'Trademark, patent, and copyright registration, protection, and IP litigation services to safeguard your innovations.'
    },
    { 
      title: 'Labor & Employment', 
      desc: 'Employment contracts, labor compliance, workplace policies, and employment dispute resolution services.'
    },
    { 
      title: 'Litigation & Dispute Resolution', 
      desc: 'Civil and commercial litigation, arbitration, mediation, and alternative dispute resolution in all levels of courts.'
    },
    { 
      title: 'Energy & Infrastructure', 
      desc: 'Power projects, infrastructure development, regulatory approvals, and project documentation for major developments.'
    },
  ];

  return (
    <div className="font-sans">
      <Navigation />
      
      <section className="bg-slate-900 text-white py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Practice Areas</h1>
          <p className="text-xl text-gray-300">Comprehensive legal solutions across diverse sectors</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practices.map((practice, i) => (
              <div key={i} className="bg-white p-6 rounded-lg border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all">
                <h3 className="text-lg font-bold text-slate-900 mb-3">{practice.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{practice.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}