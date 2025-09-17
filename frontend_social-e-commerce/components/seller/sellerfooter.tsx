"use client";

export default function SellerFooter() {
  return (
    <footer className="bg-gradient-to-r from-purple-800 to-indigo-800 text-white py-10 px-6 mt-24 shadow-inner">
      <div className="max-w-7xl mx-auto text-center space-y-8">
        {/* Branding and Copyright */}
        <div>
          <h3 className="text-3xl font-bold tracking-tight">Seller Portal</h3>
          <p className="text-sm text-gray-300 mt-2">
            © {new Date().getFullYear()} Seller Portal | All Rights Reserved
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="/about"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            About
          </a>
          <a
            href="/privacy"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            Terms of Service
          </a>
          <a
            href="/contact"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            Contact Us
          </a>
        </div>

        {/* Social Links (Text-Based) */}
        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            Twitter
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            Facebook
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}