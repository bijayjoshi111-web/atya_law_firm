import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="text-xl font-bold mb-4">ATYA <span className="text-blue-400">LAW</span></div>
          <p className="text-gray-400 text-sm">Expert legal services since 2009.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/about" className="hover:text-blue-400">About Us</Link></li>
            <li><Link href="/practice-areas" className="hover:text-blue-400">Practice Areas</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Practice Areas</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/practice-areas" className="hover:text-blue-400">Corporate Law</Link></li>
            <li><Link href="/practice-areas" className="hover:text-blue-400">Real Estate</Link></li>
            <li><Link href="/practice-areas" className="hover:text-blue-400">Litigation</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <p className="text-sm text-gray-400">Kathmandu, Nepal<br />+977-1-4XXXXXX</p>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-6 text-center text-sm text-gray-400">
        © 2024 Atya Law Firm. All Rights Reserved.
      </div>
    </footer>
  );
}