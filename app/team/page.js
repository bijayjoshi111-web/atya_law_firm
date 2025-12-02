import Navigation from '../../components/navigation';
import Footer from '../../components/footer';

export default function TeamPage() {
  const team = [
    { 
      name: 'Advocate Ram Prasad Sharma', 
      position: 'Senior Partner', 
      specialization: 'Corporate & Commercial Law',
      bio: 'Over 20 years of experience in corporate law, mergers & acquisitions, and commercial litigation.'
    },
    { 
      name: 'Advocate Meena Adhikari', 
      position: 'Partner', 
      specialization: 'Banking & Finance',
      bio: 'Expert in banking regulations, project finance, and financial sector advisory with 15+ years experience.'
    },
    { 
      name: 'Advocate Krishna Bhattarai', 
      position: 'Partner', 
      specialization: 'Litigation & Arbitration',
      bio: 'Seasoned litigator with extensive Supreme Court experience in civil and commercial disputes.'
    },
    { 
      name: 'Advocate Sita Gurung', 
      position: 'Senior Associate', 
      specialization: 'Intellectual Property',
      bio: 'Specializes in trademark, patent, and copyright law with a focus on IP protection strategies.'
    },
    { 
      name: 'Advocate Binod Karki', 
      position: 'Senior Associate', 
      specialization: 'Real Estate & Property',
      bio: 'Expert in property transactions, land registration, and real estate dispute resolution.'
    },
    { 
      name: 'Advocate Pratima Shrestha', 
      position: 'Associate', 
      specialization: 'Labor & Employment',
      bio: 'Focuses on employment law, labor compliance, and workplace dispute resolution.'
    },
  ];

  return (
    <div className="font-sans">
      <Navigation />
      
      <section className="bg-slate-900 text-white py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Team</h1>
          <p className="text-xl text-gray-300">Meet our experienced legal professionals</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div key={i} className="bg-slate-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-5xl font-bold">
                  {member.name.split(' ').filter(n => n.startsWith('A') || n.endsWith('.')).map(n => n[0]).join('')}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <div className="text-blue-600 text-sm font-semibold mb-2">{member.position}</div>
                  <div className="text-sm font-medium text-slate-700 mb-3">{member.specialization}</div>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}