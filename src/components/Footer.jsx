import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-cyan-500/20 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
            TechVision.
          </h2>
          <p className="mb-6 max-w-sm">
            Passionate React developers building the future with AI and Cloud
            solutions.
          </p>

        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-900 mt-12 pt-8 text-center text-sm">
        &copy; {new Date().getFullYear()}  All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
