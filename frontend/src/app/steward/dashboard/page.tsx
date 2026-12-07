"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import {
  AlertTriangle,
  Shield,
  TrendingUp,
  Flag,
  Bot,
  Zap,
  Activity,
  Star,
  BarChart3,
  PieChartIcon,
  Users,
  Eye,
  Search,
  Filter,
  Download,
  RefreshCw,
  Globe,
  Target,
  Award,
} from "lucide-react"
import { StewardOverview } from "@/lib/types"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"]

export default function StewardDashboard() {
  const [data, setData] = useState<StewardOverview | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedTimeframe, setSelectedTimeframe] = useState("30d")
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/steward/overview")
        if (res?.ok) {
          const overview = await res?.json()
          setData(overview.data)
        }
      } catch (error) {
        console?.error("Error fetching steward data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleRefresh = async () => {
    setRefreshing(true)
    // Simulate refresh
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setRefreshing(false)
  }

  const getThreatBadgeColor = (score: number) => {
    if (score >= 90) return "bg-red-100 text-red-800 border-red-200"
    if (score >= 70) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-green-100 text-green-800 border-green-200"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-8">
        <div className="flex justify-center items-center h-64">
          <div className="relative">
            <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-8">
        <div className="text-center py-16">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Unable to load dashboard</h1>
          <p className="text-gray-600">Please check your connection and try again</p>
          <Button onClick={handleRefresh} className="mt-4">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }
  console?.log(data)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Enhanced Header */}
      <div className="bg-white border-b border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  AURA Steward Command Center
                </h1>
                <p className="text-gray-600 text-lg mt-1">Advanced AI-Powered Ecosystem Intelligence & Security</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="px-4 py-2 bg-green-50 border-green-200 text-green-700">
                <Activity className="h-4 w-4 mr-2 animate-pulse" />
                Live Monitoring
              </Badge>
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e?.target?.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <Button onClick={handleRefresh} disabled={refreshing} variant="outline">
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-6 bg-white shadow-lg rounded-xl">
            <TabsTrigger
              value="overview"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white cursor-pointer"
            >
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="threats"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-600 data-[state=active]:text-white cursor-pointer"
            >
              <Shield className="h-4 w-4" />
              Threats
            </TabsTrigger>
            <TabsTrigger
              value="categories"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white cursor-pointer"
            >
              <PieChartIcon className="h-4 w-4" />
              Categories
            </TabsTrigger>
            <TabsTrigger
              value="ai-performance"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white cursor-pointer"
            >
              <Bot className="h-4 w-4" />
              AI Performance
            </TabsTrigger>
            <TabsTrigger
              value="trends"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white cursor-pointer"
            >
              <TrendingUp className="h-4 w-4" />
              Trends
            </TabsTrigger>
            <TabsTrigger
              value="insights"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-600 data-[state=active]:text-white cursor-pointer"
            >
              <Zap className="h-4 w-4" />
              Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Critical KPIs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-red-50 via-red-100 to-red-200 border-red-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-red-800">Critical Risks</CardTitle>
                  <div className="p-2 bg-red-200 rounded-full">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-700">{data.kpis?.criticalRisks}</div>
                  <p className="text-xs text-red-600 mt-1">🚨 Immediate attention required</p>
                  <Progress value={75} className="mt-3 h-2" />
                  <div className="flex justify-between text-xs text-red-600 mt-1">
                    <span>High Priority</span>
                    <span>75%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 border-amber-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-amber-800">Active Flags</CardTitle>
                  <div className="p-2 bg-amber-200 rounded-full">
                    <Flag className="h-5 w-5 text-amber-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-amber-700">{data.kpis?.totalFlagsActive?.toLocaleString()}</div>
                  <p className="text-xs text-amber-600 mt-1">📈 +12% from last week</p>
                  <Progress value={60} className="mt-3 h-2" />
                  <div className="flex justify-between text-xs text-amber-600 mt-1">
                    <span>Under Review</span>
                    <span>60%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 via-green-100 to-green-200 border-green-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-800">Platform AURA</CardTitle>
                  <div className="p-2 bg-green-200 rounded-full">
                    <Shield className="h-5 w-5 text-green-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-700">{data.kpis?.avgPlatformAuraScore}</div>
                  <p className="text-xs text-green-600 mt-1">📊 +2.3% improvement</p>
                  <Progress value={data.kpis?.avgPlatformAuraScore} className="mt-3 h-2" />
                  <div className="flex justify-between text-xs text-green-600 mt-1">
                    <span>Trust Score</span>
                    <span>{data.kpis?.avgPlatformAuraScore}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 border-blue-300 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-blue-800">AI Blocks (24h)</CardTitle>
                  <div className="p-2 bg-blue-200 rounded-full">
                    <Bot className="h-5 w-5 text-blue-600" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-700">{data.kpis?.aiBlockedSpam_30d?.toLocaleString()}</div>
                  <p className="text-xs text-blue-600 mt-1">🛡️ Threats neutralized</p>
                  <Progress value={85} className="mt-3 h-2" />
                  <div className="flex justify-between text-xs text-blue-600 mt-1">
                    <span>AI Efficiency</span>
                    <span>85%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Platform Health Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-xl bg-gradient-to-br from-white to-blue-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Globe className="h-6 w-6 text-blue-600" />
                    Global Platform Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600">{data.kpis?.totalSellers?.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Total Sellers</div>
                      <div className="text-xs text-blue-500 mt-1">🌍 Worldwide</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                      <div className="text-2xl font-bold text-green-600">
                        {data.kpis?.activeSellers_30d?.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">Active (30d)</div>
                      <div className="text-xs text-green-500 mt-1">📈 +5.2%</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600">
                        {(data.kpis?.totalProducts / 1000000)?.toFixed(1)}M
                      </div>
                      <div className="text-sm text-gray-600">Total Products</div>
                      <div className="text-xs text-purple-500 mt-1">🛍️ Catalog</div>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                      <div className="text-2xl font-bold text-orange-600">
                        ${(data.kpis?.platformRevenue_30d / 1000000)?.toFixed(1)}M
                      </div>
                      <div className="text-sm text-gray-600">Revenue (30d)</div>
                      <div className="text-xs text-orange-500 mt-1">💰 GMV</div>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={data.salesTrends}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" stroke="#6B7280" />
                      <YAxis stroke="#6B7280" />
                      <Tooltip
                        formatter={(value) => [`$${((value as number) / 1000000)?.toFixed(1)}M`, "Sales"]}
                        contentStyle={{ backgroundColor: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="sales"
                        stroke="#3B82F6"
                        fillOpacity={1}
                        fill="url(#colorSales)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-xl bg-gradient-to-br from-white to-yellow-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Star className="h-6 w-6 text-yellow-600" />
                    Trust Score Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-gray-600">Customer Satisfaction</div>
                        <div className="text-2xl font-bold text-yellow-600">{data.kpis?.customerSatisfaction}/5.0</div>
                      </div>
                      <div className="flex">
                        {[...Array(5)]?.map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${i < Math?.floor(data.kpis?.customerSatisfaction) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={data.trustMetrics}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="category" stroke="#6B7280" fontSize={12} />
                      <YAxis stroke="#6B7280" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "8px" }}
                      />
                      <Bar dataKey="trustScore" fill="#10B981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="improvement" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* AI Performance Summary */}
            <Card className="shadow-xl bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl">
                    <Bot className="h-8 w-8 text-white" />
                  </div>
                  AI Performance Intelligence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-6 bg-white rounded-xl shadow-md border border-purple-100">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {data.trendingData?.aiPerformance?.spamDetection?.accuracy}%
                    </div>
                    <div className="text-sm text-gray-600 mb-1">Spam Detection</div>
                    <div className="text-xs text-purple-500">🎯 Accuracy Rate</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-xl shadow-md border border-blue-100">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {data.trendingData?.aiPerformance?.trustImprovement?.sellersHelped?.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600 mb-1">Sellers Helped</div>
                    <div className="text-xs text-blue-500">🤝 AI Assistance</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-xl shadow-md border border-green-100">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {data.trendingData?.aiPerformance?.trustImprovement?.listingsImproved?.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600 mb-1">Listings Enhanced</div>
                    <div className="text-xs text-green-500">✨ Quality Boost</div>
                  </div>
                  <div className="text-center p-6 bg-white rounded-xl shadow-md border border-orange-100">
                    <div className="text-3xl font-bold text-orange-600 mb-2">
                      +{data.trendingData?.aiPerformance?.trustImprovement?.userTrustIncrease}%
                    </div>
                    <div className="text-sm text-gray-600 mb-1">Trust Increase</div>
                    <div className="text-xs text-orange-500">📈 User Confidence</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="threats" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-600 text-sm font-medium">High Risk Sellers</p>
                      <p className="text-3xl font-bold text-red-700">
                        {
                          Object.values(data.suspiciousSellersByCategory ?? {})
                            ?.flat()
                            ?.filter((seller) => seller?.threatScore >= 90)?.length
                        }
                      </p>
                    </div>
                    <AlertTriangle className="h-10 w-10 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-600 text-sm font-medium">Medium Risk</p>
                      <p className="text-3xl font-bold text-yellow-700">
                        {
                          Object.values(data.suspiciousSellersByCategory ?? {})
                            ?.flat()
                            ?.filter((seller) => seller?.threatScore >= 70 && seller?.threatScore < 90)?.length
                        }
                      </p>
                    </div>
                    <Flag className="h-10 w-10 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">Under Investigation</p>
                      <p className="text-3xl font-bold text-blue-700">
                        {Object.values(data.suspiciousSellersByCategory ?? {})?.flat()?.length}
                      </p>
                    </div>
                    <Search className="h-10 w-10 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Suspicious Sellers by Category */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-red-600" />
                  Threat Intelligence Dashboard
                </h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {Object.entries(data.suspiciousSellersByCategory ?? {})?.map(([category, sellers]) => (
                <Card key={category} className="shadow-lg border-l-4 border-l-red-500">
                  <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50">
                    <CardTitle className="text-xl font-semibold text-red-700 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      {category} ({sellers?.length} sellers)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {sellers?.map((seller) => (
                        <div
                          key={seller?.sellerId}
                          className="flex items-center justify-between p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow bg-white"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-gray-900 text-lg">{seller?.sellerName}</h3>
                              <Badge className={getThreatBadgeColor(seller?.threatScore)}>
                                Threat: {seller?.threatScore}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{seller?.reason}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>ID: {seller?.sellerId}</span>
                              <span>Category: {seller?.category}</span>
                              <span>Flagged: {seller?.flaggedDate}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="text-right">
                              <div className="text-sm font-medium text-gray-700">Risk Level</div>
                              <Progress value={seller?.threatScore} className="w-24 h-2 mt-1" />
                            </div>
                            <Button className="bg-red-600 hover:bg-red-700 text-white">
                              <Eye className="h-4 w-4 mr-2" />
                              Investigate
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChartIcon className="h-6 w-6 text-blue-600" />
                    Category Performance Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(data.categoryAnalytics ?? {})?.map(([name, data]) => ({
                          name,
                          value: data.totalSellers,
                          avgAuraScore: data.avgAuraScore,
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(data.categoryAnalytics ?? {})?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS?.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-6 w-6 text-green-600" />
                    Sales Growth by Category
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={Object.entries(data.categoryAnalytics ?? {})?.map(([name, data]) => ({
                        name,
                        growth: data.salesGrowth_30d,
                        auraScore: data.avgAuraScore,
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="growth" fill="#10B981" />
                      <Bar dataKey="auraScore" fill="#3B82F6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Category Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(data.categoryAnalytics ?? {})?.map(([category, analytics]) => (
                <Card key={category} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold flex items-center justify-between">
                      {category}
                      <Badge variant="outline">{analytics?.totalSellers?.toLocaleString()} sellers</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-xl font-bold text-blue-600">{analytics?.avgAuraScore}</div>
                        <div className="text-xs text-gray-600">Avg AURA</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-xl font-bold text-green-600">+{analytics?.salesGrowth_30d}%</div>
                        <div className="text-xs text-gray-600">Growth</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Scam Reports</span>
                        <span className="font-medium text-red-600">{analytics?.scamReports}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>User Visits (30d)</span>
                        <span className="font-medium">{analytics?.userVisits_30d?.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Profit Margin</span>
                        <span className="font-medium text-green-600">{analytics?.profitMargin}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ai-performance" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-600 text-sm font-medium">Spam Blocked</p>
                      <p className="text-2xl font-bold text-purple-700">
                        {data.trendingData?.aiPerformance?.spamDetection?.reviews?.toLocaleString()}
                      </p>
                    </div>
                    <Bot className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">AI Accuracy</p>
                      <p className="text-2xl font-bold text-blue-700">
                        {data.trendingData?.aiPerformance?.spamDetection?.accuracy}%
                      </p>
                    </div>
                    <Target className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-600 text-sm font-medium">Trust Improved</p>
                      <p className="text-2xl font-bold text-green-700">
                        +{data.trendingData?.aiPerformance?.trustImprovement?.userTrustIncrease}%
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-600 text-sm font-medium">Connections Made</p>
                      <p className="text-2xl font-bold text-orange-700">
                        {data.trendingData?.aiPerformance?.trustImprovement?.connectionsMade?.toLocaleString()}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Bot className="h-6 w-6 text-purple-600" />
                  AI Performance Metrics Over Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart
                    data={[
                      { month: "Jan", accuracy: 89, blocked: 8500, improved: 1200 },
                      { month: "Feb", accuracy: 91, blocked: 9200, improved: 1450 },
                      { month: "Mar", accuracy: 93, blocked: 9800, improved: 1680 },
                      { month: "Apr", accuracy: 94, blocked: 10200, improved: 1890 },
                      { month: "May", accuracy: 94.2, blocked: 10800, improved: 2100 },
                      { month: "Jun", accuracy: 94.2, blocked: 11200, improved: 2340 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="accuracy" stroke="#8B5CF6" strokeWidth={3} />
                    <Line type="monotone" dataKey="blocked" stroke="#EF4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="improved" stroke="#10B981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    Seasonal Trends Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {data.trendingData?.seasonal?.map((trend, index) => (
                      <div key={index} className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border">
                        <div className="flex justify-between items-center">
                          <div>
                            <h4 className="font-semibold">
                              {trend?.season} - {trend?.category}
                            </h4>
                            <p className="text-sm text-gray-600">{trend?.products?.toLocaleString()} products</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">+{trend?.growth}%</div>
                            <div className="text-xs text-gray-500">Growth Rate</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                    Platform Revenue Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data.salesTrends}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${((value as number) / 1000000)?.toFixed(1)}M`, "Revenue"]} />
                      <Area
                        type="monotone"
                        dataKey="sales"
                        stroke="#3B82F6"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-yellow-50 to-orange-100 border-yellow-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yellow-800">
                    <Award className="h-5 w-5" />
                    Top Performing Category
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-700 mb-2">Fashion</div>
                  <p className="text-sm text-yellow-600">Highest AURA score (81.7) and strong growth (+22.8%)</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-pink-100 border-red-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-800">
                    <AlertTriangle className="h-5 w-5" />
                    Attention Required
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-700 mb-2">Electronics</div>
                  <p className="text-sm text-red-600">Most scam reports (89) - needs enhanced monitoring</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-800">
                    <TrendingUp className="h-5 w-5" />
                    Growth Leader
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-700 mb-2">Sports</div>
                  <p className="text-sm text-green-600">Fastest growing category (+28.4%) with improving trust</p>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-xl bg-gradient-to-r from-indigo-50 to-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Zap className="h-6 w-6 text-indigo-600" />
                  Strategic Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-green-600 flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Immediate Actions
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        Increase monitoring in Electronics category due to high scam reports
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        Deploy additional AI resources to handle 23 critical risk cases
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        Leverage Fashion category success patterns for other categories
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-blue-600 flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Strategic Opportunities
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        Sports category shows 28.4% growth - invest in expansion
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        AI accuracy at 94.2% - explore advanced ML models
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        Platform AURA score improving - capitalize on trust momentum
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
