import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">About Us</h2>
          <p className="text-gray-400 text-sm">
            We provide the best products with unbeatable prices. Quality, style, and satisfaction guaranteed.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">Books</a></li>
            <li><a href="#" className="hover:text-white transition">Software Tools</a></li>
            <li><a href="#" className="hover:text-white transition">Fitness</a></li>
            <li><a href="#" className="hover:text-white transition">Beauty Products </a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h2 className="text-xl font-bold mb-4">Customer Service</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition">Support</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-xl font-bold mb-4">Subscribe</h2>
          <p className="text-gray-400 text-sm mb-4">
            Get the latest updates and offers directly in your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="p-2 rounded-md text-gray-900 flex-1"
            />
            <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">
              Subscribe
            </button>
          </form>
          <div className="flex space-x-4 mt-6">
            <a href="#" className="hover:text-red-500 transition"><Facebook size={20} /></a>
            <a href="#" className="hover:text-red-500 transition"><Twitter size={20} /></a>
            <a href="#" className="hover:text-red-500 transition"><Instagram size={20} /></a>
            <a href="#" className="hover:text-red-500 transition"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Godwin Store. All rights reserved.
      </div>
    </footer>
  );
}
