import Navigation from '../components/navigation';
import Footer from '../components/footer';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="font-sans">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative px-4 md:px-16 py-24 md:py-40 max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="text-blue-400 text-sm font-semibold mb-4 uppercase">Leading Law Firm in Nepal</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Expert Legal Services<br />
              <span className="text-blue-400">Since 2009</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              Atya Law Firm provides comprehensive legal solutions with a focus on commercial, civil, and regulatory matters across Nepal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded">
                Schedule Consultation →
              </Link>
              <Link href="/about" className="px-6 py-3 border-2 border-white hover:bg-white hover:text-slate-900 text-white font-semibold rounded">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-16 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Welcome to Atya Law Firm</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Your trusted legal partner in Nepal, providing comprehensive legal services across multiple practice areas since 2009.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/practice-areas" className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚖️</div>
              <h3 className="font-bold text-lg mb-2">Practice Areas</h3>
              <p className="text-sm text-gray-600">Explore our legal expertise</p>
            </Link>
            <Link href="/team" className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="font-bold text-lg mb-2">Our Team</h3>
              <p className="text-sm text-gray-600">Meet our legal experts</p>
            </Link>
            <Link href="/contact" className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-bold text-lg mb-2">Contact Us</h3>
              <p className="text-sm text-gray-600">Get in touch today</p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}