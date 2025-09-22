import Image from 'next/image';
import AddToCart from '@/components/actions/addToCart';
import BuyNow from '@/components/actions/buyNow';

export default function ProductPage({ product }) {
  if (!product) {
    return (
      <div className="p-10 text-center">
        Product not found
      </div>
    );
  }

  return (
    <>
      <section className="flex flex-col sm:flex-row items-center justify-center p-10">
        <div className="w-full sm:w-6/12 lg:w-6/12 flex justify-center">
          <Image
            src={product.images?.[0]?.src || '/fallback-image.jpg'}
            alt={product.name || 'Product'}
            width={500}
            height={500}
            className="w-[70%] rounded-lg shadow-md"
          />
        </div>

        <div className="w-full sm:w-6/12 lg:w-6/12 mt-6 sm:mt-0 sm:pl-10">
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>

          <div className="text-sm text-gray-500 mb-4 space-y-1">
            <p>Category: {product.categories?.[0]?.name || 'Unknown'}</p>
            <p>Brand: {product.brands?.[0]?.name || 'Unknown'}</p>
            <p>Rating: {product.average_rating || 'N/A'} stars</p>
            <p>Stock Status: {product.stock_status}</p>
          </div>

          <p className="text-xs text-gray-400 mb-2">Product ID: {product.id}</p>

          <div className="mb-4">
            <h4 className="font-semibold">Description:</h4>
            <div
              className="text-sm text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>

          <div className="product-grid-details mt-4 mb-6">
            <div className="product-grid-price flex items-center gap-2">
              <span className="text-xl font-semibold text-green-600">
                ₹{product.price}
              </span>
              {product.regular_price && product.regular_price !== product.price && (
                <span className="line-through text-gray-400">
                  ₹{product.regular_price}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <AddToCart productId={product.id} />
            <BuyNow productId={product.id} />
          </div>
        </div>
      </section>
    </>
  );
}

// Fetch data with Page Router
export async function getServerSideProps(context) {
  const { product_id } = context.params;
  let product = null;

  try {
    const credentials = Buffer.from(
      `${process.env.WC_KEY}:${process.env.WC_SECRET}`
    ).toString("base64");

    const res = await fetch(`https://midozbeauty.com/wp-json/wc/v3/products/${product_id}`, {
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
      },
    });

    if (res.ok) {
      product = await res.json();
    } else {
      console.error("WooCommerce API error:", res.status);
    }
  } catch (error) {
    console.error("Error fetching product:", error);
  }

  return {
    props: { product },
  };
}
