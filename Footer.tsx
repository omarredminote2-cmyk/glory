export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4">Glory Cookware</h3>
            <p className="text-sm">Premium cookware for the modern Egyptian home.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Website</a></li>
              <li><a href="#" className="hover:text-white transition">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Strategy</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Situation</a></li>
              <li><a href="#" className="hover:text-white transition">Objectives</a></li>
              <li><a href="#" className="hover:text-white transition">Tactics</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p className="text-sm">Email: info@gloryeg.com</p>
            <p className="text-sm">Phone: +20 XXX XXX XXXX</p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 Glory Cookware. All rights reserved.</p>
            <p>SOSTAC® Marketing Plan | Prepared by Manus AI</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
