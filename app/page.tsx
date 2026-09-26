import { getProducts, type Product } from "@/lib/api";
import AnnouncementBar from "@/components/AnnouncementBar/AnnouncementBar";
import Header from "@/components/Header/Header";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Hero from "@/components/Hero/Hero";
import ProductSection from "@/components/ProductSection/ProductSection";
import Footer from "@/components/Footer/Footer";

export default async function HomePage() {
  let products: Product[] = [];
  let error = false;

  try {
    products = await getProducts();
  } catch {
    error = true;
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "mettā muse Products",
    numberOfItems: products.length,
    itemListElement: products.slice(0, 10).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.title,
        image: p.image,
        offers: { "@type": "Offer", price: p.price, priceCurrency: "USD" },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <AnnouncementBar />
      <Header />
      <main>
        <Breadcrumb />
        <Hero />
        {error ? (
          <p className="error-msg" role="alert">
            Unable to load products. Please try again later.
          </p>
        ) : (
          <ProductSection products={products} />
        )}
      </main>
      <Footer />
    </>
  );
}
