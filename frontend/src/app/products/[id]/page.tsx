"use client";

import { useState, useEffect, JSX } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import MainHeader from "@/components/header";
import Footer from "@/components/Footer";
import AuraScoreModal from "@/components/AuraScoreModal";
import type { ProductDetail } from "@/lib/types";
import { Star, ShoppingCart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showAuraModal, setShowAuraModal] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        if (res.ok) {
          const response = await res.json();
          setProduct(response.data);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  const getAuraScoreColor = (score: number): string => {
    if (score > 75) return "bg-green-500";
    if (score >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  const renderStars = (rating: number): JSX.Element[] => {
    const stars: JSX.Element[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star
          key="half"
          className="w-5 h-5 fill-yellow-400/50 text-yellow-400"
        />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MainHeader />
        <div className="mt-28 flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#ff9900]"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MainHeader />
        <div className="mt-28 text-center py-16">
          <h1 className="text-2xl font-bold text-gray-900">
            Product not found
          </h1>
        </div>
      </div>
    );
  }

  const allImages = [product.mainImageUrl, ...product.additionalImages];

  return (
    <div className="min-h-screen bg-gray-50">
      <MainHeader />

      <main className="max-w-7xl mx-auto px-4 py-8 mt-28">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left side - Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={allImages[selectedImage] || "/placeholder.svg"}
                  alt={product.productTitle}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex space-x-2 overflow-x-auto">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${
                      selectedImage === index
                        ? "border-[#ff9900]"
                        : "border-gray-200"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.productTitle} ${index + 1}`}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right side - Product Info */}
            <div className="space-y-6">
              {/* Brand */}
               <Link
                href={`/sellers/${encodeURIComponent(product.sellerId || "")}`}
                className="text-[#007185] text-sm font-medium hover:underline"
              >
                Visit the {product.brand} Store
              </Link>

              {/* Title */}
              <h1 className="text-2xl font-normal text-gray-900">
                {product.productTitle}
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-[#007185]">{product.rating}</span>
                <span className="text-sm text-[#007185] underline cursor-pointer">
                  {product.reviewCount.toLocaleString()} ratings
                </span>
              </div>

              {/* AURA Score */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      AURA Trust Score
                    </h3>
                    <p className="text-sm text-gray-600">
                      AI-powered product authenticity rating
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAuraModal(true)}
                    className={`${getAuraScoreColor(
                      product.currentAggregateScore
                    )} text-white px-4 py-2 rounded-full font-bold hover:opacity-90 transition-opacity`}
                  >
                    {product.currentAggregateScore} / 100
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <div className="text-sm text-gray-600">Price:</div>
                <div className="text-3xl text-[#B12704] font-normal">
                  ${product.price.amount.toFixed(2)}
                </div>
              </div>

              {/* Stock Status */}
              <div className="text-[#007600] text-lg font-medium">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </div>

              {/* Bullet Points */}
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">About this item</h3>
                <ul className="space-y-1">
                  {product.bullet_points.map((point, index) => (
                    <li
                      key={index}
                      className="text-sm text-gray-700 flex items-start"
                    >
                      <span className="text-gray-400 mr-2">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  className="w-full bg-[#ff9900] hover:bg-[#e88b00] text-black font-medium py-3 rounded-full"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  className="w-full bg-[#ffa41c] hover:bg-[#e8940e] text-black font-medium py-3 rounded-full"
                  disabled={!product.inStock}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Buy Now
                </Button>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="mt-12 border-t pt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Product Description
            </h2>
            <div
              className="prose max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: product.description_html }}
            />
          </div>
        </div>
      </main>

      <Footer />

      {/* AURA Score Modal */}
      <AuraScoreModal
        isOpen={showAuraModal}
        onClose={() => setShowAuraModal(false)}
        auraData={product.aura_trust_ledger}
        overallScore={product.currentAggregateScore}
      />
    </div>
  );
}
