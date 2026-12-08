import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-8 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About QuickBite */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-xl">
                🍔
              </div>

              <h2 className="text-2xl font-bold text-orange-500">
                QuickBite
              </h2>
            </div>

            <p className="text-gray-400 leading-7">
              Delicious food from your favorite restaurants,
              delivered quickly to your doorstep.
            </p>

            {/* Social Media */}
            <div className="flex gap-3 mt-6">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition"
              >
                <FaYoutube />
              </a>

            </div>
          </div>


          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <a href="#" className="hover:text-orange-500">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Restaurants
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Categories
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Offers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Orders
                </a>
              </li>

            </ul>
          </div>


          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Customer Support
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <a href="#" className="hover:text-orange-500">
                  Help Center
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-orange-500">
                  Refund Policy
                </a>
              </li>

            </ul>
          </div>


          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-400">

              <p>
                📍 Nagpur, Maharashtra
              </p>

              <p>
                📞 +91 98765 43210
              </p>

              <p>
                ✉️ support@quickbite.com
              </p>

            </div>
          </div>

        </div>

      </div>


      {/* Copyright */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-8 py-5 text-center text-gray-400">

          <p>
            © 2026 QuickBite. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;