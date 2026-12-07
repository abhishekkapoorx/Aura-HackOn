"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import MainHeader from "@/components/header"
import Footer from "@/components/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { SellerDetailProfile } from "@/lib/types"
import {
  Star,
  MapPin,
  Calendar,
  Award,
  Shield,
  Truck,
  Clock,
  RotateCcw,
  CheckCircle,
  MessageSquare,
  Store,
  Package,
  TrendingUp,
  Users,
  Heart,
  ThumbsUp,
  Verified,
} from "lucide-react"

export default function SellerProfilePage() {
  const params = useParams()
  const [seller, setSeller] = useState<SellerDetailProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [following, setFollowing] = useState(false)

  useEffect(() => {
    const fetchSeller = async () => {
      try {
        const res = await fetch(`/api/sellers/${params.id}`)
        if (res.ok) {
          const response = await res.json()
          setSeller(response.data)
        }
      } catch (error) {
        console.error("Error fetching seller:", error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchSeller()
    }
  }, [params.id])

  const getAuraScoreColor = (score: number): string => {
    if (score > 75) return "text-green-600"
    if (score >= 40) return "text-yellow-600"
    return "text-red-600"
  }

  const getAuraScoreBg = (score: number): string => {
    if (score > 75) return "bg-green-100 border-green-200"
    if (score >= 40) return "bg-yellow-100 border-yellow-200"
    return "bg-red-100 border-red-200"
  }

  const renderStars = (rating: number): React.ReactNode[] => {
    const stars: React.ReactNode[] = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />)
    }

    return stars
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MainHeader />
        <div className="mt-28 flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#ff9900]"></div>
        </div>
      </div>
    )
  }

  if (!seller) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MainHeader />
        <div className="mt-28 text-center py-16">
          <h1 className="text-2xl font-bold text-gray-900">Seller not found</h1>
          <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">
            Return to homepage
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MainHeader />

      <main className="mt-28">
        {/* Cover Image & Profile Header */}
        <div className="relative">
          <div className="h-64 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
            <Image
              src={seller.coverImage || "/placeholder.svg?height=256&width=1200"}
              alt="Store cover"
              fill
              className="object-cover mix-blend-overlay opacity-30"
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 relative">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16">
              {/* Store Logo */}
              <div className="relative">
                <div className="w-32 h-32 bg-white rounded-full border-4 border-white shadow-lg overflow-hidden">
                  <Image
                    src={seller.logo || "/placeholder.svg?height=128&width=128"}
                    alt={seller.sellerDisplayName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2">
                  <Badge className="bg-blue-600 text-white">
                    <Verified className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              </div>

              {/* Store Info */}
              <div className="flex-1 bg-white rounded-lg shadow-lg p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{seller.sellerDisplayName}</h1>
                    <p className="text-gray-600 mb-2">{seller.businessName}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {seller.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Joined {new Date(seller.joinDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* AURA Score */}
                    <div className={`${getAuraScoreBg(seller.auraScore)} rounded-lg p-4 text-center border`}>
                      <div className={`text-2xl font-bold ${getAuraScoreColor(seller.auraScore)}`}>
                        {seller.auraScore}
                      </div>
                      <div className="text-xs text-gray-600">AURA Score</div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2">
                      <Button
                        onClick={() => setFollowing(!following)}
                        variant={following ? "outline" : "default"}
                        className="flex items-center gap-2"
                      >
                        <Heart className={`w-4 h-4 ${following ? "fill-current text-red-500" : ""}`} />
                        {following ? "Following" : "Follow Store"}
                      </Button>
                      <Button variant="outline" className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Contact Seller
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Store Stats */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{seller.stats.totalProducts}</div>
                <div className="text-sm text-gray-600">Products</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{seller.stats.totalSales.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Sales</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <ThumbsUp className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{seller.stats.positiveRating}%</div>
                <div className="text-sm text-gray-600">Positive Rating</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{seller.stats.responseTime}</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="policies">Policies</TabsTrigger>
              <TabsTrigger value="trust">Trust Factors</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Store className="w-5 h-5" />
                        About Our Store
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 leading-relaxed mb-6">{seller.description}</p>

                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-900">Certifications & Badges</h4>
                        <div className="flex flex-wrap gap-2">
                          {seller.certifications.map((cert, index) => (
                            <Badge key={index} variant="outline" className="flex items-center gap-1">
                              <Award className="w-3 h-3" />
                              {cert}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        Trust Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Object.entries(seller.trustFactors).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                            <span>{value}%</span>
                          </div>
                          <Progress value={value} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Truck className="w-5 h-5" />
                        Quick Info
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Shipping Time</span>
                        <span className="font-medium">{seller.stats.shippingTime}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Return Rate</span>
                        <span className="font-medium">{seller.stats.returnRate}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Response Time</span>
                        <span className="font-medium">{seller.stats.responseTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="products" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Featured Products
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-gray-500">
                    <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Product listings will be displayed here</p>
                    <p className="text-sm">Connect to product API to show seller&apos;s inventory</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Customer Reviews
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {seller.recentReviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                              <Users className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{review.customerName}</div>
                              <div className="flex items-center gap-2">
                                <div className="flex">{renderStars(review.rating)}</div>
                                {review.verified && (
                                  <Badge variant="outline" className="text-xs">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Verified Purchase
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">{review.date}</div>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="policies" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <RotateCcw className="w-5 h-5" />
                      Returns
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{seller.policies.returns}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="w-5 h-5" />
                      Shipping
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{seller.policies.shipping}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Warranty
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{seller.policies.warranty}</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trust" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      AURA Trust Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <div className={`text-6xl font-bold ${getAuraScoreColor(seller.auraScore)} mb-2`}>
                        {seller.auraScore}
                      </div>
                      <div className="text-gray-600">Overall Trust Score</div>
                    </div>
                    <div className="space-y-4">
                      {Object.entries(seller.trustFactors).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</span>
                            <span className="font-medium">{value}%</span>
                          </div>
                          <Progress value={value} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Trust Highlights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <div>
                          <div className="font-medium text-green-800">Verified Seller</div>
                          <div className="text-sm text-green-600">Identity and business verified</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <Star className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="font-medium text-blue-800">High Customer Satisfaction</div>
                          <div className="text-sm text-blue-600">{seller.stats.positiveRating}% positive feedback</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <Clock className="w-5 h-5 text-purple-600" />
                        <div>
                          <div className="font-medium text-purple-800">Fast Response</div>
                          <div className="text-sm text-purple-600">Responds within {seller.stats.responseTime}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
