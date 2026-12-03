import { Link } from "@tanstack/react-router";
import type { ProductRef } from "@/content/types";

export function ProductCard({ product }: { product: ProductRef }) {
  return (
    <li className="group relative">
      <div className="flex aspect-[4/5] items-end justify-center overflow-hidden rounded-lg bg-surface px-6 pt-8">
        {product.image ? (
          <img
            src={product.image.src}
            alt={product.image.alt}
            width={product.image.w}
            height={product.image.h}
            loading="lazy"
            decoding="async"
            className="h-full w-auto object-contain object-bottom transition-transform duration-[900ms] ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <h3 className="mt-4 font-medium">
        <Link
          to="/private-label/$category/$product"
          params={{ category: product.category, product: product.slug }}
          className="after:absolute after:inset-0 group-hover:text-primary"
        >
          {product.name}
        </Link>
      </h3>
    </li>
  );
}