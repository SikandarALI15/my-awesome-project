import Head from 'next/head';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>About Us - Pakistani Food Products</title>
        <meta name="description" content="Learn more about our company and our journey to provide authentic Pakistani food products including Chakki Atta, Pure Honey, and Cooking Oil." />
        <meta name="keywords" content="About Pakistani Food Products, authentic Pakistani food, Chakki Atta, Pure Honey, Cooking Oil" />
        <meta name="author" content="Pakistani Food Products" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 fade-in">
          <h2 className="text-3xl font-bold mb-6 text-primary-green text-center fade-in-up">Our Story</h2>
          
          <div className="mb-8 fade-in-left">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 mb-6" />
            <p className="text-gray-700 text-lg mb-6">
              Founded in the heart of Pakistan, our journey began with a simple mission: to provide families with authentic, high-quality food products that remind them of home. 
              What started as a small family business has grown into a trusted name in the industry, but our commitment to quality and tradition remains unchanged.
            </p>
          </div>

          <div className="mb-8 fade-in-right">
            <h3 className="text-2xl font-bold mb-4 text-primary-green">Our Products</h3>
            <p className="text-gray-700 mb-4">
              We take pride in offering a carefully curated selection of food products that are sourced directly from local farmers and producers. 
              Each product is selected based on strict quality standards to ensure that our customers receive only the best.
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Chakki Atta - Stone-ground whole wheat flour for fresh, healthy rotis</li>
              <li>Pure Honey - Unprocessed, natural honey from local bee farms</li>
              <li>Cooking Oil - Premium quality oil for all your cooking needs</li>
            </ul>
          </div>

          <div className="mb-8 fade-in-left">
            <h3 className="text-2xl font-bold mb-4 text-primary-green">Our Commitment</h3>
            <p className="text-gray-700 mb-4">
              We are committed to providing our customers with products that are not only delicious but also healthy and safe. 
              Our team works closely with local producers to ensure that every product meets our high standards of quality and authenticity.
            </p>
          </div>

          <div className="fade-in-right">
            <h3 className="text-2xl font-bold mb-4 text-primary-green">Contact Us</h3>
            <p className="text-gray-700 mb-2">If you have any questions or feedback, we'd love to hear from you:</p>
            <p className="text-gray-700 mb-2"><strong>Phone:</strong> +92 XXX XXX XXXX</p>
            <p className="text-gray-700"><strong>Email:</strong> info@pakistanifoodproducts.pk</p>
          </div>
        </div>
      </main>
    </div>
  );
}