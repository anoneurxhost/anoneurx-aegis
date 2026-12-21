import { Link } from "react-router-dom";
import { BrandSection } from "@/components/BrandSection";
import { openCookieSettings } from "@/lib/cookieConsent";

const Footer = () => {
  const activeLinks = [
    {
      title: "Aegis",
      links: [
        { name: "Overview", path: "/aegis" },
        { name: "How it works", path: "/aegis/how-it-works" },
        { name: "Early access", path: "/aegis/early-access" },
        { name: "Dashboard", path: "https://shield.anoneurx.com" },
      ]
    },
    {
      title: "Trust",
      links: [
        { name: "Trust & privacy", path: "/aegis/trust" },
        { name: "Report a vulnerability", path: "/aegis/trust" },
        { name: "FAQ", path: "/aegis/faq" },
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Aegis", path: "/aegis/about" },
        { name: "Anoneurx", path: "/" },
        { name: "Contact", path: "/contact" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", path: "/privacy/aegis" },
        { name: "Terms", path: "/terms/aegis" },
        { name: "Cookies", path: "/cookies/aegis" },
      ]
    }
  ];

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-black/40 backdrop-blur-md pt-16 pb-8">
      <div className="container-responsive">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-12">
          <BrandSection />

          {/* Links Grid */}
          <div className="flex-2 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 lg:gap-x-12">
            {activeLinks.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-sm font-semibold text-white tracking-widest uppercase">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link 
                        to={link.path} 
                        className="text-gray-400 text-sm hover:text-white transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-0 overflow-hidden transition-all duration-300 mr-0">›</span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs tracking-wide">
            <span className="font-brand">A N O N E U R X</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/privacy/aegis" className="text-gray-500 text-xs hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms/aegis" className="text-gray-500 text-xs hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/cookies/aegis" className="text-gray-500 text-xs hover:text-white transition-colors">Cookies</Link>
            <button type="button" onClick={openCookieSettings} className="text-gray-500 text-xs hover:text-white transition-colors">Cookie settings</button>
            <Link to="/support" className="text-gray-500 text-xs hover:text-white transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
