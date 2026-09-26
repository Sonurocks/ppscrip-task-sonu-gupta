import Image from "next/image";
import type { Product } from "@/lib/api";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 25vw"
          className="product-img"
        />
      </div>
      <div className="product-info">
        <div className="product-text-block">
          <h2 className="product-name">{product.title}</h2>
          <p className="product-pricing-note">
            <span style={{ textDecoration: "underline" }}>Sign in</span> or Create an account to see pricing
          </p>
        </div>
        <button
          className="wishlist-btn"
          aria-label={`Add ${product.title} to wishlist`}
          type="button"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
              stroke="#252020"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}
