import Head from 'next/head';
import { useState } from 'react';

// Static product data
const products = [
  {
    id: 1,
    name: "Chakki Atta",
    price: "PKR 800",
  },
  {
    id: 2,
    name: "Pure Honey",
    price: "PKR 1200",
  },
  {
    id: 3,
    name: "Cooking Oil",
    price: "PKR 600",
  }
];

export default function Order() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    product: ''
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
    alert('Thank you for your order! We will contact you shortly to confirm your order.');
    // Reset form
    setFormData({
      name: '',
      phone: '',
      address: '',
      product: ''
    });
  };

  // Function to handle WhatsApp button click for order confirmation
  const handleWhatsAppOrder = () => {
    const phoneNumber = "+923001234567"; // Replace with actual phone number
    const message = `New Order:\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}\nProduct: ${formData.product}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Place Order - Pakistani Food Products</title>
        <meta name="description" content="Order our premium quality Pakistani food products including Chakki Atta, Pure Honey, and Cooking Oil." />
        <meta name="keywords" content="Order Pakistani Food Products, Chakki Atta, Pure Honey, Cooking Oil, authentic Pakistani products" />
        <meta name="author" content="Pakistani Food Products" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto fade-in">
          <h2 className="text-3xl font-bold mb-6 text-primary-green text-center fade-in-up">Order Form</h2>
          
          <form onSubmit={handleSubmit} className="fade-in">
            <div className="mb-6 fade-in-left">
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Full Name</label>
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
            
            <div className="mb-6 fade-in-right">
              <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                required
              />
            </div>
            
            <div className="mb-6 fade-in-left">
              <label htmlFor="address" className="block text-gray-700 font-medium mb-2">Delivery Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                required
              ></textarea>
            </div>
            
            <div className="mb-8 fade-in-right">
              <label htmlFor="product" className="block text-gray-700 font-medium mb-2">Select Product</label>
              <select
                id="product"
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green"
                required
              >
                <option value="">Choose a product</option>
                {products.map((product) => (
                  <option key={product.id} value={product.name}>
                    {product.name} - {product.price}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-6 fade-in-up">
              <h3 className="text-xl font-bold mb-4 text-primary-green">Order Summary</h3>
              <div className="bg-wheat rounded-lg p-4">
                {formData.product ? (
                  <p className="text-gray-700">
                    You have selected: <span className="font-semibold">{formData.product}</span>
                  </p>
                ) : (
                  <p className="text-gray-700">Please select a product to see order details</p>
                )}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 fade-in">
              <button
                type="submit"
                className="buy-button flex-1 py-3 rounded-lg font-semibold pulse"
              >
                Place Order
              </button>
              <button
                type="button"
                className="whatsapp-button flex-1 py-3 rounded-lg font-semibold"
                onClick={handleWhatsAppOrder}
                disabled={!formData.name || !formData.phone || !formData.address || !formData.product}
              >
                Confirm via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
