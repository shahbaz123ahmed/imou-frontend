export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold" style={{ color: "#E8A230" }}>imou</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Smart security solutions for modern homes and businesses. Protect
              what matters most with cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                { label: "Imou Protect", href: "/protect" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute bottom-0 left-0 h-0.5 bg-amber-400 rounded-full w-0 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Support
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Help Center", href: "/contact" },
                { label: "Indoor Cameras", href: "/products?category=Indoor" },
                { label: "Outdoor Cameras", href: "/products?category=Outdoor" },
                { label: "Wire-Free Cameras", href: "/products?category=Wire-Free" },
                { label: "Smart Sensors", href: "/products?category=Sensors" },
                { label: "Video Doorbells", href: "/products?category=Doorbell" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute bottom-0 left-0 h-0.5 bg-amber-400 rounded-full w-0 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-amber-400">✉</span>
                support@imou.com
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-400">☏</span>
                +1 (800) 555-IMOU
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-400">⌖</span>
                123 Security Blvd, Tech City
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} imou. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            {[
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              { label: "Cookie Policy", href: "#" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative hover:text-gray-300 transition-colors duration-200"
              >
                <span className="relative">
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-0.5 bg-amber-400 rounded-full w-0 group-hover:w-full transition-all duration-300" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
