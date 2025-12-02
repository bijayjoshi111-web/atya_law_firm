'use client';
import { useState } from 'react';
import Navigation from '../../components/navigation';
import Footer from '../../components/footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    subject: '', 
    message: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Form submitted! (Add your backend logic here)');
  };

  return (
    <div className="font-sans">
      <Navigation />
      
      <section className="bg-slate-900 text-white py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300">Get in touch with our legal experts</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '📍', title: 'Office', detail: 'Putalisadak, Kathmandu\nNepal 44600' },
              { icon: '📞', title: 'Phone', detail: '+977-1-4XXXXXX\n+977-98XXXXXXXX' },
              { icon: '✉️', title: 'Email', detail: 'info@atyalaw.com.np\nconsultation@atyalaw.com.np' }
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-lg text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 whitespace-pre-line">{item.detail}</p>
              </div>
            ))}
          </div>
          
          <div className="bg-slate-50 p-8 rounded-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Full Name *" 
                required
                className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="email" 
                placeholder="Email *" 
                required
                className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <input 
                type="tel" 
                placeholder="Phone" 
                className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Subject *" 
                required
                className="px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
              />
              <textarea 
                placeholder="Message *" 
                required
                rows={4} 
                className="md:col-span-2 px-4 py-3 border rounded focus:outline-none focus:border-blue-600 bg-white resize-none"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              />
              <button 
                type="submit"
                className="md:col-span-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded"
              >
                Submit Message
              </button>
            </form>
          </div>

          {/* Office Hours */}
          <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Office Hours</h3>
            <div className="space-y-2 text-gray-700">
              <p>Sunday - Friday: 10:00 AM - 6:00 PM</p>
              <p>Saturday: By Appointment Only</p>
              <p className="text-sm text-gray-600 mt-4">We respond to all inquiries within 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}