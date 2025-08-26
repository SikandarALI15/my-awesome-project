import Head from 'next/head';
import Link from 'next/link';

// Static product data
const products = [
  {
    id: 1,
    name: "Chakki Atta",
    description: "Freshly ground whole wheat flour from traditional stone grinding method. Rich in nutrients and fiber.",
    price: "PKR 800",
    image: "/images/atta.jpg"
  },
  {
    id: 2,
    name: "Pure Honey",
    description: "100% natural and pure honey collected from local bee farms. Rich in antioxidants and health benefits.",
    price: "PKR 1200",
    image: "/images/honey.jpg"
  },
  {
    id: 3,
    name: "Cooking Oil",
    description: "Premium quality cooking oil made from selected seeds. Perfect for deep frying and cooking.",
    price: "PKR 600",
    image: "/images/oil.jpg"
  }
];

export default function Products() {
  // Function to handle WhatsApp button click
  const handleWhatsAppClick = (productName) => {
    const phoneNumber = "+923001234567"; // Replace with actual phone number
    const message = `Hello, I'm interested in purchasing ${productName}. Please provide more details.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Our Products - Pakistani Food Products</title>
        <meta name="description" content="Browse our premium quality Pakistani food products including Chakki Atta, Pure Honey, and Cooking Oil." />
        <meta name="keywords" content="Pakistani food products, Chakki Atta, Pure Honey, Cooking Oil, authentic Pakistani products" />
        <meta name="author" content="Pakistani Food Products" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-primary-green fade-in-up">Premium Quality Products</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className={`product-card bg-white rounded-lg shadow-lg overflow-hidden ${
                index % 3 === 0 ? 'fade-in-left' : 
                index % 3 === 1 ? 'fade-in-up' : 
                'fade-in-right'
              }`}
            >
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 mx-auto" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <p className="text-xl font-bold text-primary-green mb-4">{product.price}</p>
                <Link href={`/products/${product.id}`}>
                  <button className="buy-button w-full py-3 rounded-lg font-semibold mb-4">
                    View Details
                  </button>
                </Link>
                <button 
                  className="whatsapp-button w-full py-3 rounded-lg font-semibold"
                  onClick={() => handleWhatsAppClick(product.name)}
                >
                  Buy on WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}