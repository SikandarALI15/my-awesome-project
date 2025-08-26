import Head from 'next/head';

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "Ahmed Raza",
    location: "Karachi, Pakistan",
    comment: "The Chakki Atta from Pakistani Food Products is the best I've ever tasted. It reminds me of my grandmother's fresh rotis.",
    rating: 5
  },
  {
    id: 2,
    name: "Fatima Khan",
    location: "Lahore, Pakistan",
    comment: "I've been using their Pure Honey for years now. The quality is consistent and the taste is amazing.",
    rating: 5
  },
  {
    id: 3,
    name: "Usman Siddiqui",
    location: "Islamabad, Pakistan",
    comment: "Their Cooking Oil is perfect for my restaurant. My customers love the taste of the food cooked in it.",
    rating: 5
  }
];

export default function Home() {
  // Function to handle WhatsApp button click
  const handleWhatsAppClick = (productName) => {
    const phoneNumber = "+923001234567"; // Replace with actual phone number
    const message = `Hello, I'm interested in purchasing ${productName}. Please provide more details.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Function to render star ratings
  const renderRating = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Local Pakistani Food Products - Chakki Atta, Pure Honey, Cooking Oil</title>
        <meta name="description" content="Authentic Pakistani food products including Chakki Atta, Pure Honey, and Cooking Oil. Premium quality products sourced locally in Pakistan." />
        <meta name="keywords" content="Pakistani food, Chakki Atta, Pure Honey, Cooking Oil, authentic Pakistani products" />
        <meta name="author" content="Pakistani Food Products" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Banner */}
        <section className="mb-12 text-center fade-in">
          <div className="relative rounded-lg overflow-hidden">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-center">
              <div className="text-center p-4">
                <h2 className="text-4xl font-bold mb-4 text-white">Welcome to Our Store</h2>
                <p className="text-xl mb-6 text-white">Premium Quality Pakistani Food Products</p>
                <button className="buy-button px-6 py-3 rounded-lg font-semibold text-lg pulse">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-primary-green fade-in-up">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="product-card bg-white rounded-lg shadow-md p-6 fade-in-left">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4" />
              <h3 className="text-xl font-bold mb-2">Chakki Atta</h3>
              <p className="text-gray-600 mb-4">Freshly ground whole wheat flour</p>
              <button 
                className="whatsapp-button px-4 py-2 rounded font-semibold"
                onClick={() => handleWhatsAppClick("Chakki Atta")}
              >
                Buy on WhatsApp
              </button>
            </div>

            {/* Product 2 */}
            <div className="product-card bg-white rounded-lg shadow-md p-6 fade-in-up">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4" />
              <h3 className="text-xl font-bold mb-2">Pure Honey</h3>
              <p className="text-gray-600 mb-4">100% natural and pure honey</p>
              <button 
                className="whatsapp-button px-4 py-2 rounded font-semibold"
                onClick={() => handleWhatsAppClick("Pure Honey")}
              >
                Buy on WhatsApp
              </button>
            </div>

            {/* Product 3 */}
            <div className="product-card bg-white rounded-lg shadow-md p-6 fade-in-right">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4" />
              <h3 className="text-xl font-bold mb-2">Cooking Oil</h3>
              <p className="text-gray-600 mb-4">Premium quality cooking oil</p>
              <button 
                className="whatsapp-button px-4 py-2 rounded font-semibold"
                onClick={() => handleWhatsAppClick("Cooking Oil")}
              >
                Buy on WhatsApp
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-primary-green fade-in-up">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className={`bg-white rounded-lg shadow-md p-6 ${
                  index % 3 === 0 ? 'fade-in-left' : 
                  index % 3 === 1 ? 'fade-in-up' : 
                  'fade-in-right'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                  <div className="ml-4">
                    <h3 className="font-bold text-lg">{testimonial.name}</h3>
                    <p className="text-gray-600 text-sm">{testimonial.location}</p>
                  </div>
                </div>
                <div className="mb-4">
                  {renderRating(testimonial.rating)}
                </div>
                <p className="text-gray-700 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Intro */}
        <section className="mb-12 fade-in">
          <div className="bg-wheat rounded-lg p-8 shadow-lg">
            <h2 className="text-3xl font-bold mb-4 text-primary-green text-center">Our Story</h2>
            <p className="text-lg text-center">
              We bring you the authentic taste of Pakistan with our premium quality food products. 
              Sourced locally and crafted with care to ensure the best quality for your family.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}