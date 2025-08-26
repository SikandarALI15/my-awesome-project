import Head from 'next/head';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    alert('Thank you for your message! In a real application, this would be sent to our team.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Contact Us - Pakistani Food Products</title>
        <meta name="description" content="Get in touch with us for any queries or feedback about our authentic Pakistani food products including Chakki Atta, Pure Honey, and Cooking Oil." />
        <meta name="keywords" content="Contact Pakistani Food Products, authentic Pakistani food, Chakki Atta, Pure Honey, Cooking Oil" />
        <meta name="author" content="Pakistani Food Products" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 fade-in">
          <h2 className="text-3xl font-bold mb-6 text-primary-green text-center fade-in-up">Get in Touch</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="fade-in-left">
              <h3 className="text-2xl font-bold mb-4 text-primary-green">Contact Information</h3>
              
              <div className="mb-6">
                <h4 className="text-xl font-semibold mb-2">Address</h4>
                <p className="text-gray-700">123 Food Street, Karachi, Pakistan</p>
              </div>
              
              <div className="mb-6">
                <h4 className="text-xl font-semibold mb-2">Phone</h4>
                <p className="text-gray-700">+92 XXX XXX XXXX</p>
              </div>
              
              <div className="mb-6">
                <h4 className="text-xl font-semibold mb-2">Email</h4>
                <p className="text-gray-700">info@pakistanifoodproducts.pk</p>
              </div>
              
              <div className="mb-6">
                <h4 className="text-xl font-semibold mb-2">Business Hours</h4>
                <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-700">Saturday: 10:00 AM - 4:00 PM</p>
                <p className="text-gray-700">Sunday: Closed</p>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold mb-2">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="text-blue-600 hover:text-blue-800">Facebook</a>
                  <a href="#" className="text-blue-400 hover:text-blue-600">Twitter</a>
                  <a href="#" className="text-pink-600 hover:text-pink-800">Instagram</a>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="fade-in-right">
              <h3 className="text-2xl font-bold mb-4 text-primary-green">Send us a Message</h3>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="buy-button w-full py-3 rounded-lg font-semibold pulse"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}