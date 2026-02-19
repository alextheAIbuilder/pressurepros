const links = {
  Services: ["House Washing", "Driveway Cleaning", "Deck & Patio", "Roof Washing", "Commercial"],
  Company: ["About Us", "Our Equipment", "Gallery", "Service Area", "Blog"],
  Support: ["Get a Quote", "FAQ", "Contact Us", "Reviews", "Referral Program"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="font-poppins">
                <span className="text-white font-bold text-xl">Pressure</span>
                <span className="text-green-400 font-bold text-xl">Pros</span>
              </div>
            </div>

            <p className="text-gray-500 text-sm font-inter leading-relaxed mb-6 max-w-xs">
              Professional pressure washing services that restore your home&apos;s curb appeal. 
              800+ satisfied customers in our service area.
            </p>

            <div className="space-y-2">
              <a href="tel:+15555550199" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-inter transition-colors">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (555) 555-0199
              </a>
              <a href="mailto:info@pressurepros.com" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-inter transition-colors">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@pressurepros.com
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex gap-3 mt-6 flex-wrap">
              {["Licensed", "Insured", "4.9★ Rated"].map((badge) => (
                <span key={badge} className="text-xs font-inter font-semibold px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-md">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 className="font-poppins font-semibold text-white text-sm mb-4 uppercase tracking-wider">
                {cat}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 hover:text-gray-300 text-sm font-inter transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-inter">
            © {new Date().getFullYear()} PressurePros. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs font-inter">
            Privacy Policy · Terms of Service · Sitemap
          </p>
        </div>
      </div>
    </footer>
  );
}
