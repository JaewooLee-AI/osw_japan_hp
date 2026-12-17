import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/catalog";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

const CATEGORY_LABELS: Record<Product["category"], string> = {
  package: "PRIVATE PACKAGE",
  theme: "CURATED THEME",
  golf: "GOLF JOURNEY",
  day_tour: "DAY TOUR",
  hotel: "SUGINOI RESORT",
};

export function ProductCard({ product, featured = false }: ProductCardProps) {
  return (
    <Link to={`/products/${product.slug}`} className="group flex flex-col bg-transparent transition">
      <div
        className={`relative overflow-hidden rounded-xs bg-[#EBE6DC] ${
          featured ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={product.thumbnail_url}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1114]/35 via-transparent to-transparent opacity-60 transition group-hover:opacity-20" />
        {product.badge ? (
          <span className="absolute left-3.5 top-3.5 rounded-xs border border-white/15 bg-[#0F1114]/80 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F5F2EC] backdrop-blur-md">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between pt-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#5C5750] uppercase">
            <span className="text-[#C23B4E]">{product.region_name}</span>
            <span className="text-[#B89B6A]">·</span>
            <span>{product.duration || CATEGORY_LABELS[product.category]}</span>
          </div>
          <h3
            className={`mt-1.5 font-serif-kr font-medium leading-snug text-[#141413] transition group-hover:text-[#C23B4E] ${
              featured ? "text-xl sm:text-2xl" : "text-[17px]"
            }`}
          >
            {product.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#5C5750]">{product.subtitle}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#E3DDD2] pt-3">
          <span className="tabular-nums text-[15px] font-semibold tracking-tight text-[#0F1114]">
            {product.price_label}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5C5750] transition group-hover:translate-x-0.5 group-hover:text-[#C23B4E]">
            여정 커스터마이즈
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
