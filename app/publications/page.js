import Navigation from '../../components/navigation';
import Footer from '../../components/footer';

export default function PublicationsPage() {
  const publications = [
    { 
      date: 'March 15, 2024', 
      title: 'Key Amendments to Foreign Investment Regulations 2024', 
      category: 'Legal Updates',
      excerpt: 'Analysis of recent changes to foreign investment laws and their impact on international businesses operating in Nepal.'
    },
    { 
      date: 'February 28, 2024', 
      title: 'Understanding New Corporate Governance Guidelines', 
      category: 'Articles',
      excerpt: 'Comprehensive guide to implementing the latest corporate governance standards for Nepalese companies.'
    },
    { 
      date: 'January 20, 2024', 
      title: 'Tax Implications of Cross-Border Transactions', 
      category: 'Legal Updates',
      excerpt: 'Detailed overview of tax considerations for businesses engaging in international trade and transactions.'
    },
    { 
      date: 'December 10, 2023', 
      title: 'Real Estate Investment in Nepal: Legal Framework', 
      category: 'Articles',
      excerpt: 'Complete guide to property acquisition, registration, and compliance for domestic and foreign investors.'
    },
    { 
      date: 'November 5, 2023', 
      title: 'Labor Law Reforms 2023', 
      category: 'Legal Updates',
      excerpt: 'Key changes in employment regulations and their implications for employers and employees.'
    },
    { 
      date: 'October 18, 2023', 
      title: 'Intellectual Property Protection Strategies', 
      category: 'Articles',
      excerpt: 'Best practices for protecting trademarks, patents, and copyrights in the digital age.'
    },
  ];

  return (
    <div className="font-sans">
      <Navigation />
      
      <section className="bg-slate-900 text-white py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Publications & Updates</h1>
          <p className="text-xl text-gray-300">Latest legal insights and regulatory updates</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publications.map((pub, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all">
                <div className="h-48 bg-gradient-to-br from-blue-600 to-blue-800"></div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">{pub.category}</span>
                    <span className="text-xs text-gray-500">{pub.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">{pub.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{pub.excerpt}</p>
                  <a href="#" className="text-blue-600 text-sm font-semibold">Read More →</a>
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