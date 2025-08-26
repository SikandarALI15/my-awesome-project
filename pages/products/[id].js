import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';

// Static product data
const products = [
  {
    id: 1,
    name: "Chakki Atta",
    description: "Freshly ground whole wheat flour from traditional stone grinding method. Rich in nutrients and fiber. Our chakki atta is made from the finest wheat grains, stone-ground to preserve the natural goodness and nutrients. It's perfect for making fresh rotis, chapatis, and other traditional breads that are soft and nutritious.",
    price: "PKR 800",
    weight: "10kg",
    image: "/images/atta.jpg"
  },
  {
    id: 2,
    name: "Pure Honey",
    description: "100% natural and pure honey collected from local bee farms. Rich in antioxidants and health benefits. Our pure honey is unprocessed and unpasteurized, retaining all its natural enzymes, vitamins, and minerals. It's perfect for sweetening your tea, drizzling on toast, or using as a natural remedy.",
    price: "PKR 1200",
    weight: "1kg",
    image: "/images/honey.jpg"
  },
  {
    id: 3,
    name: "Cooking Oil",
    description: "Premium quality cooking oil made from selected seeds. Perfect for deep frying and cooking. Our cooking oil is carefully processed to maintain its nutritional value and flavor. It has a high smoke point, making it ideal for frying, sautéing, and deep-frying without breaking down or producing harmful compounds.",
    price: "PKR 600",
    weight: "5L",
    image: "/images/oil.jpg"
  }
];

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;

  // Find the product by ID
  const product = products.find((p) => p.id === parseInt(id));

  // Function to handle WhatsApp button click
  const handleWhatsAppClick = (productName) => {
    const phoneNumber = "+923001234567"; // Replace with actual phone number
    const message = `Hello, I'm interested in purchasing ${productName}. Please provide more details.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Show loading state while router is not ready
  if (router.isFallback) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  // Show 404 if product not found
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold">Product not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>{product.name} - Pakistani Food Products</title>
        <meta name="description" content={product.description} />
        <meta name="keywords" content={`Pakistani food, ${product.name}, authentic Pakistani products`} />
        <meta name="author" content="Pakistani Food Products" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="UTF-8" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden fade-in">
          <div className="md:flex">
            <div className="md:w-1/2 p-8">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 mx-auto" />
            </div>
            <div className="md:w-1/2 p-8">
              <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
              <p className="text-2xl font-bold text-primary-green mb-4">{product.price}</p>
              <p className="text-gray-700 mb-4"><span className="font-semibold">Weight:</span> {product.weight}</p>
              <p className="text-gray-600 mb-8">{product.description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  className="whatsapp-button flex-1 py-3 rounded-lg font-semibold"
                  onClick={() => handleWhatsAppClick(product.name)}
                >
                  Buy on WhatsApp
                </button>
                <Link href="/products">
                  <button className="buy-button flex-1 py-3 rounded-lg font-semibold">
                    Back to Products
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// This function gets called at build time
export async function getStaticPaths() {
  // Get the paths we want to pre-render based on products
  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false };
}

// This also gets called at build time
export async function getStaticProps({ params }) {
  // Find the product by ID
  const product = products.find((p) => p.id === parseInt(params.id));

  // Pass product data to the page via props
  return {
    props: {
      product,
    },
  };
}