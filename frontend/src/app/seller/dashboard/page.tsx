"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  Package,
  Star,
  LogOut,
  ShoppingCart,
  Users,
  Eye,
  MessageSquare,
  Award,
  Target,
  Zap,
  BarChart3,
  PieChartIcon,
  Activity,
  AlertCircle,
  RefreshCw,
  Download,
  Settings,
  Bell,
} from "lucide-react";
import type { SellerDashboard } from "@/lib/types";
import Link from "next/link";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

export default function SellerDashboardPage() {
  const { status } = useSession();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<SellerDashboard>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      router.push("/seller/login");
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const res = await fetch("/api/seller/me");
        if (res.ok) {
          const data = await res.json();
          setDashboardData(data.data);
        } else if (res.status === 401) {
          router.push("/seller/login");
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [status, router]);

  const getAuraScoreColor = (score: number) => {
    if (score > 75) return "text-green-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getAuraScoreBg = (score: number) => {
    if (score > 75) return "bg-green-100 border-green-200";
    if (score >= 40) return "bg-yellow-100 border-yellow-200";
    return "bg-red-100 border-red-200";
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Package className="h-8 w-8 text-blue-600" />
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Unable to load dashboard
          </h1>
          <Button onClick={() => router.push("/seller/login")}>
            Return to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Enhanced Header */}
      <header className="bg-white border-b border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                <Package className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Seller Central Pro
                </h1>
                <p className="text-gray-600">
                  Welcome back, {dashboardData.sellerProfile.sellerDisplayName}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge
                variant="outline"
                className="px-4 py-2 bg-green-50 border-green-200 text-green-700"
              >
                <Activity className="h-4 w-4 mr-2" />
                Account Active
              </Badge>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/api/auth/signout")}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Enhanced Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen shadow-lg">
          <nav className="p-6">
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md"
                >
                  <BarChart3 className="h-5 w-5 mr-3" />
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Package className="h-5 w-5 mr-3" />
                  Inventory
                  <Badge className="ml-auto bg-blue-100 text-blue-800">
                    {dashboardData.kpis.totalProducts}
                  </Badge>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ShoppingCart className="h-5 w-5 mr-3" />
                  Orders
                  <Badge className="ml-auto bg-green-100 text-green-800">
                    {dashboardData.kpis.ordersThisMonth}
                  </Badge>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Star className="h-5 w-5 mr-3" />
                  Performance
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <BarChart3 className="h-5 w-5 mr-3" />
                  Analytics
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MessageSquare className="h-5 w-5 mr-3" />
                  Messages
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Users className="h-5 w-5 mr-3" />
                  Customers
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Enhanced KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-green-800">
                  Total Sales (30d)
                </CardTitle>
                <div className="p-2 bg-green-200 rounded-full">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-700">
                  ${dashboardData.kpis.totalSales_30d.toLocaleString()}
                </div>
                <p className="text-xs text-green-600 mt-1">
                  📈 +12% from last month
                </p>
                <Progress value={75} className="mt-2 h-2" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-blue-800">
                  Average AURA Score
                </CardTitle>
                <div className="p-2 bg-blue-200 rounded-full">
                  <Star className="h-5 w-5 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div
                  className={`text-3xl font-bold ${getAuraScoreColor(
                    dashboardData.kpis.avgAuraScore
                  )}`}
                >
                  {dashboardData.kpis.avgAuraScore}
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  🏆 Excellent performance
                </p>
                <Progress
                  value={dashboardData.kpis.avgAuraScore}
                  className="mt-2 h-2"
                />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-purple-800">
                  Conversion Rate
                </CardTitle>
                <div className="p-2 bg-purple-200 rounded-full">
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-700">
                  {dashboardData.kpis.conversionRate}%
                </div>
                <p className="text-xs text-purple-600 mt-1">🎯 Above average</p>
                <Progress
                  value={dashboardData.kpis.conversionRate * 10}
                  className="mt-2 h-2"
                />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-orange-800">
                  Orders This Month
                </CardTitle>
                <div className="p-2 bg-orange-200 rounded-full">
                  <ShoppingCart className="h-5 w-5 text-orange-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-700">
                  {dashboardData.kpis.ordersThisMonth}
                </div>
                <p className="text-xs text-orange-600 mt-1">
                  📦 +8% from last month
                </p>
                <Progress value={65} className="mt-2 h-2" />
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 bg-white shadow-lg rounded-xl ">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white cursor-pointer"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="products"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white cursor-pointer"
              >
                <Package className="h-4 w-4 mr-2" />
                Products
              </TabsTrigger>
              <TabsTrigger
                value="orders"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white cursor-pointer"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Orders
              </TabsTrigger>
              <TabsTrigger
                value="performance"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white cursor-pointer"
              >
                <Star className="h-4 w-4 mr-2" />
                Performance
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-600 data-[state=active]:text-white cursor-pointer"
              >
                <PieChartIcon className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Sales Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                      Sales Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={dashboardData.salesData}>
                        <defs>
                          <linearGradient
                            id="colorSales"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#3B82F6"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="95%"
                              stopColor="#3B82F6"
                              stopOpacity={0.1}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip
                          formatter={(value) => [`$${value}`, "Sales"]}
                        />
                        <Area
                          type="monotone"
                          dataKey="sales"
                          stroke="#3B82F6"
                          fillOpacity={1}
                          fill="url(#colorSales)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-6 w-6 text-green-600" />
                      Customer Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                        <div>
                          <div className="text-sm text-gray-600">
                            Customer Retention
                          </div>
                          <div className="text-2xl font-bold text-green-600">
                            {dashboardData.kpis.customerRetention}%
                          </div>
                        </div>
                        <Users className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <div>
                          <div className="text-sm text-gray-600">
                            Avg Order Value
                          </div>
                          <div className="text-2xl font-bold text-blue-600">
                            ${dashboardData.kpis.avgOrderValue}
                          </div>
                        </div>
                        <DollarSign className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                        <div>
                          <div className="text-sm text-gray-600">
                            Positive Feedback
                          </div>
                          <div className="text-2xl font-bold text-purple-600">
                            {dashboardData.kpis.positiveFeedback_90d}%
                          </div>
                        </div>
                        <Star className="h-8 w-8 text-purple-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-6 w-6 text-purple-600" />
                    Recent Activity & Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Recent Orders</h4>
                      <div className="space-y-3">
                        {dashboardData.recentOrders.map((order) => (
                          <div
                            key={order.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div>
                              <div className="font-medium">{order.product}</div>
                              <div className="text-sm text-gray-600">
                                {order.id}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">${order.amount}</div>
                              <Badge className={getStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Quick Actions</h4>
                      <div className="space-y-3">
                        <Button
                          className="w-full justify-start"
                          variant="outline"
                        >
                          <Package className="h-4 w-4 mr-2" />
                          Add New Product
                        </Button>
                        <Button
                          className="w-full justify-start"
                          variant="outline"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Analytics
                        </Button>
                        <Button
                          className="w-full justify-start"
                          variant="outline"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Reports
                        </Button>
                        <Button
                          className="w-full justify-start"
                          variant="outline"
                        >
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Customer Messages
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="products" className="space-y-6">
              <Card className="shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-6 w-6 text-blue-600" />
                    Your Products ({dashboardData.products.length})
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                    <Button size="sm">
                      <Package className="h-4 w-4 mr-2" />
                      Add Product
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dashboardData.products.map((product) => (
                      <div
                        key={product.productId}
                        className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-lg">
                              {product.productTitle}
                            </h3>
                            <div className="flex items-center gap-4 mt-2">
                              <Badge
                                className={getAuraScoreBg(
                                  product.productAuraScore
                                )}
                              >
                                <span
                                  className={getAuraScoreColor(
                                    product.productAuraScore
                                  )}
                                >
                                  AURA {product.productAuraScore}
                                </span>
                              </Badge>
                              <span className="text-sm text-gray-600">
                                {product.sales_30d} sales (30d)
                              </span>
                              <span className="text-sm font-medium text-green-600">
                                ${product.revenue_30d}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/products/${encodeURIComponent(
                                product.productId
                              )}`}
                            >
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </Button>
                            </Link>
                            <Button variant="outline" size="sm">
                              <Settings className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                          </div>
                        </div>
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span>AURA Score</span>
                            <span>{product.productAuraScore}/100</span>
                          </div>
                          <Progress
                            value={product.productAuraScore}
                            className="h-2"
                          />
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-gray-700">
                            AI Recommendations:
                          </h4>
                          {product.recommendations.map((rec, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <Zap className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-gray-600">{rec}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="orders" className="space-y-6">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="h-6 w-6 text-green-600" />
                    Recent Orders
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dashboardData.recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <ShoppingCart className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-semibold">{order.product}</div>
                            <div className="text-sm text-gray-600">
                              Order #{order.id}
                            </div>
                            <div className="text-xs text-gray-500">
                              {order.date}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg">
                            ${order.amount}
                          </div>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-6 w-6 text-yellow-600" />
                      Customer Satisfaction
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-green-600 mb-2">
                        {dashboardData.kpis.positiveFeedback_90d}%
                      </div>
                      <p className="text-sm text-gray-600">
                        Positive feedback (90 days)
                      </p>
                      <Progress
                        value={dashboardData.kpis.positiveFeedback_90d}
                        className="mt-4"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-xl font-bold text-blue-600">
                          {dashboardData.kpis.customerRetention}%
                        </div>
                        <div className="text-xs text-gray-600">
                          Retention Rate
                        </div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-xl font-bold text-green-600">
                          {dashboardData.kpis.conversionRate}%
                        </div>
                        <div className="text-xs text-gray-600">Conversion</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-6 w-6 text-purple-600" />
                      Account Health
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        Excellent
                      </div>
                      <p className="text-sm text-gray-600">
                        Account status:{" "}
                        {dashboardData.sellerProfile.accountStatus}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Member since:{" "}
                        {new Date(
                          dashboardData.sellerProfile.sellerStartDate
                        ).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Policy Compliance</span>
                        <Badge className="bg-green-100 text-green-800">
                          100%
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Response Time</span>
                        <Badge className="bg-blue-100 text-blue-800">
                          2 hours
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Shipping Performance</span>
                        <Badge className="bg-green-100 text-green-800">
                          Excellent
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChartIcon className="h-6 w-6 text-blue-600" />
                      Sales Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={dashboardData.products.map((p) => ({
                            name: p.productTitle.substring(0, 20) + "...",
                            value: p.revenue_30d,
                          }))}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {dashboardData.products.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => [`$${value}`, "Revenue"]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                      Growth Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={dashboardData.salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="orders"
                          stroke="#8884d8"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="sales"
                          stroke="#82ca9d"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
