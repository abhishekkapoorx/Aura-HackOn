"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, Shield, TrendingUp, Award } from "lucide-react";
import { JSX } from "react";
import { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const getAuraScoreColor = (score: number): string => {
    if (score > 75) return "from-green-500 to-emerald-600";
    if (score >= 40) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-red-600";
  };

  const getAuraScoreText = (score: number): string => {
    if (score > 75) return "Excellent";
    if (score >= 40) return "Good";
    return "Poor";
  };

  const getAuraScoreIcon = (score: number): JSX.Element => {
    if (score > 75) return <Award className="w-3 h-3" aria-hidden="true" />;
    if (score >= 40)
      return <TrendingUp className="w-3 h-3" aria-hidden="true" />;
    return <Shield className="w-3 h-3" aria-hidden="true" />;
  };

  const renderStars = (rating: number): JSX.Element[] => {
    const stars: JSX.Element[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={i}
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
          aria-hidden="true"
        />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star
          key="half"
          className="w-4 h-4 fill-yellow-400/50 text-yellow-400"
          aria-hidden="true"
        />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star
          key={`empty-${i}`}
          className="w-4 h-4 text-gray-300"
          aria-hidden="true"
        />
      );
    }

    return stars;
  };

  return (
    <Link
      href={`/products/${encodeURIComponent(product.id)}`}
      aria-label={`View product: ${product.productTitle}`}
      className="block" // Use 'block' to make the link a container
    >
      <article
        data-testid="product-card"
        tabIndex={0}
        role="button"
        aria-label={`Product Card: ${product.productTitle}`}
        className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-xl transition-all duration-300 cursor-pointer relative group overflow-hidden h-full flex flex-col focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {/* AURA Score */}
        <div className="absolute top-3 right-3 z-10">
          <div
            className="relative"
            aria-label={`AURA Score: ${
              product.currentAuraScore
            } - ${getAuraScoreText(product.currentAuraScore)} Trust`}
            role="status"
          >
            <div
              data-testid="aura-score-badge"
              aria-label={`AURA Score: ${
                product.currentAuraScore
              } - ${getAuraScoreText(product.currentAuraScore)} Trust`}
              className={`bg-gradient-to-r ${getAuraScoreColor(
                product.currentAuraScore
              )} text-white px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm`}
            >
              <div className="flex items-center space-x-1">
                {getAuraScoreIcon(product.currentAuraScore)}
                <span className="text-xs font-bold" aria-hidden="true">
                  {product.currentAuraScore}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Image */}
        <div className="aspect-square mb-4 relative mt-2">
          <Image
            src={product.mainImageUrl || "/placeholder.svg"}
            alt={"product image" + product.productTitle}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="flex flex-col flex-grow">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-blue-600 transition-colors">
            {product.productTitle}
          </h3>

          {product.sellerName && (
            <p className="text-xs text-gray-500 mb-2">
              by {product.sellerName}
            </p>
          )}

          <div
            className="flex items-center mb-3"
            aria-label={`Rating: ${product.rating} out of 5 stars based on ${product.reviewCount} reviews.`}
          >
            <div className="flex items-center" aria-hidden="true">
              {renderStars(product.rating)}
            </div>
            <span className="ml-2 text-sm text-gray-600" aria-hidden="true">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          <div className="mt-auto flex items-center justify-between">
            <div className="text-lg font-bold text-gray-900">
              ${product.price.amount.toFixed(2)}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
