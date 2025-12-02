import Navigation from '../../components/navigation';
import Footer from '../../components/footer';

export default function AboutPage() {
  return (
    <div className="font-sans">
      <Navigation />
      
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-gray-300">Learn about our firm's history, values, and commitment to excellence</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-blue-600 text-sm font-bold mb-3 uppercase">About Atya Law</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                A Trusted Name in Nepalese Legal Services
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Atya Law Firm was founded in 2009 with a vision to provide institutional legal services across multiple practice areas. We pioneered a new approach to legal practice in Nepal.
                </p>
                <p>
                  Over the years, we have evolved into a full-service law firm recognized for our expertise in commercial, civil, and regulatory matters.
                </p>
                <p>
                  Through our understanding of Nepalese markets, institutional knowledge, and solution-oriented approach, we provide diverse legal services to help our clients overcome challenges.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="text-3xl font-bold text-blue-600">40+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Clients Served</div>
                </div>
              </div>
            </div>
            <div className="bg-slate-100 p-8 rounded-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Our Core Values</h3>
              <div className="space-y-4">
                {[
                  { title: 'Client Responsiveness', desc: 'Swift response to needs' },
                  { title: 'Quality Service', desc: 'Delivery within timelines' },
                  { title: 'Professional Excellence', desc: 'Highest standards' },
                  { title: 'Solution-Oriented', desc: 'Practical approach' }
                ].map((value, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold text-slate-900">{value.title}</div>
                      <div className="text-sm text-gray-600">{value.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}