export default function Footer() {
  return (
    <footer className="desi-footer py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Pakistani Food Products</h3>
            <p className="mb-4">
              Bringing you the authentic taste of Pakistan with our premium
              quality food products.
            </p>
            <p className="mb-2">123 Food Street, Karachi, Pakistan</p>
            <p className="mb-2">Phone: +92 XXX XXX XXXX</p>
            <p>Email: info@pakistanifoodproducts.pk</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="hover:text-wheat transition duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="hover:text-wheat transition duration-300"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-wheat transition duration-300"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-wheat transition duration-300"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/order"
                  className="hover:text-wheat transition duration-300"
                >
                  Order Now
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href="#"
                className="text-white hover:text-wheat transition duration-300"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.27c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="text-white hover:text-wheat transition duration-300"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a
                href="#"
                className="text-white hover:text-wheat transition duration-300"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.02.047 1.65.21 2.11.4 1.11.46 1.9.92 2.69 1.71.79.79 1.25 1.58 1.71 2.69.19.46.35 1.09.4 2.11.047 1.02.06 1.37.06 3.81 0 2.44-.013 2.79-.06 3.81-.047 1.02-.21 1.65-.4 2.11-.46 1.11-.92 1.9-1.71 2.69-.79.79-1.58 1.25-2.69 1.71-.46.19-1.09.35-2.11.4-1.02.047-1.37.06-3.81.06-2.44 0-2.79-.013-3.81-.06-1.02-.047-1.65-.21-2.11-.4-1.11-.46-1.9-.92-2.69-1.71-.79-.79-1.25-1.58-1.71-2.69-.19-.46-.35-1.09-.4-2.11-.047-1.02-.06-1.37-.06-3.81 0-2.44.013-2.79.06-3.81.047-1.02.21-1.65.4-2.11.46-1.11.92-1.9 1.71-2.69.79-.79 1.58-1.25 2.69-1.71.46-.19 1.09-.35 2.11-.4 1.02-.047 1.37-.06 3.81-.06zM12 6.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm0 9a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
            <p>Opening Hours:</p>
            <p>Mon-Fri: 9:00 AM - 6:00 PM</p>
            <p>Sat: 10:00 AM - 4:00 PM</p>
            <p>Sun: Closed</p>
          </div>
        </div>

        <div className="border-t border-wheat mt-8 pt-6 text-center">
          <p>
            &copy; {new Date().getFullYear()} Pakistani Food Products. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
