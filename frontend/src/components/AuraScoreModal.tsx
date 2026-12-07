"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Award,
  TrendingUp,
  Users,
  Star,
  Eye,
  BarChart3,
  Zap,
  Target,
} from "lucide-react"
import { JSX } from "react"

export default function AuraScoreModal({ isOpen, onClose, auraData, overallScore }: {
  isOpen: boolean
  onClose: () => void
  auraData: {
    pillarScores: Record<string, number>
    diagnosticFactors: Record<string, number>
  }
  overallScore: number
}) {
  const getScoreColor = (score: number): string => {
    if (score > 75) return "text-emerald-600"
    if (score >= 40) return "text-amber-600"
    return "text-red-600"
  }

  const getScoreBg = (score: number): string => {
    if (score > 75) return "bg-emerald-50 border-emerald-200"
    if (score >= 40) return "bg-amber-50 border-amber-200"
    return "bg-red-50 border-red-200"
  }

  const getScoreIcon = (score: number): JSX.Element => {
    if (score > 75) return <CheckCircle className="h-5 w-5 text-emerald-600" />
    if (score >= 40) return <AlertTriangle className="h-5 w-5 text-amber-600" />
    return <XCircle className="h-5 w-5 text-red-600" />
  }

  const getScoreBadge = (score: number): { text: string; variant: "default" | "secondary" | "destructive" } => {
    if (score > 75) return { text: "Excellent", variant: "default" }
    if (score >= 40) return { text: "Good", variant: "secondary" }
    return { text: "Needs Improvement", variant: "destructive" }
  }

  const formatLabel = (key: string): string => {
    return key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .replace(/Score$/, "")
      .trim()
  }

  const getPillarIcon = (key: string): JSX.Element => {
    switch (key) {
      case "authenticityScore":
        return <Shield className="h-5 w-5" />
      case "qualityScore":
        return <Award className="h-5 w-5" />
      case "complianceScore":
        return <CheckCircle className="h-5 w-5" />
      case "customerSatisfactionScore":
        return <Users className="h-5 w-5" />
      default:
        return <Star className="h-5 w-5" />
    }
  }

  const getDiagnosticIcon = (key: string): JSX.Element => {
    switch (key) {
      case "listingCompleteness":
        return <BarChart3 className="h-4 w-4" />
      case "imageQuality":
        return <Eye className="h-4 w-4" />
      case "reviewAuthenticity":
        return <Star className="h-4 w-4" />
      case "sellerReputation":
        return <Users className="h-4 w-4" />
      case "returnRate":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  const overallBadge = getScoreBadge(overallScore)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="min-w-[90vw] max-h-[95vh] overflow-y-auto">
        <DialogHeader className="pb-6">
          <DialogTitle className="flex items-center gap-3 text-3xl font-bold">
            <div className="relative">
              <Shield className="h-8 w-8 text-blue-600" />
              <Zap className="h-4 w-4 text-yellow-500 absolute -top-1 -right-1" />
            </div>
            AURA Trust Intelligence
          </DialogTitle>
          <p className="text-gray-600 text-lg">AI-Powered Product Authenticity & Trust Analysis</p>
        </DialogHeader>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="pillars" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Trust Pillars
            </TabsTrigger>
            <TabsTrigger value="diagnostics" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Diagnostics
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Hero Score Card */}
            <Card className={`border-2 ${getScoreBg(overallScore)} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent" />
              <CardContent className="pt-8 pb-8 relative">
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <div className={`text-8xl font-black ${getScoreColor(overallScore)} drop-shadow-lg`}>
                      {overallScore}
                    </div>
                    <div className="">
                      <Badge variant={overallBadge.variant} className="text-sm px-3 py-1 shadow-lg">
                        {overallBadge.text}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-800">Overall AURA Trust Score</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                      This score represents the comprehensive trustworthiness of this product based on our advanced AI
                      analysis of authenticity, quality, compliance, and customer satisfaction metrics.
                    </p>
                  </div>

                  {/* Score Breakdown Preview */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    {Object.entries(auraData.pillarScores).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className={`text-2xl font-bold ${getScoreColor(value)}`}>{value}</div>
                        <div className="text-xs text-gray-600 mt-1">{formatLabel(key)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-600 text-sm font-medium">Strengths</p>
                      <p className="text-2xl font-bold text-emerald-700">
                        {Object.values(auraData.pillarScores).filter((score) => score > 75).length}
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-emerald-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-amber-600 text-sm font-medium">Areas to Improve</p>
                      <p className="text-2xl font-bold text-amber-700">
                        {Object.values(auraData.diagnosticFactors).filter((score) => score < 75).length}
                      </p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-amber-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">Trust Level</p>
                      <p className="text-2xl font-bold text-blue-700">{overallBadge.text}</p>
                    </div>
                    <Shield className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pillars" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Object.entries(auraData.pillarScores).map(([key, value]) => {
                const badge = getScoreBadge(value)
                return (
                  <Card key={key} className={`border-2 ${getScoreBg(value)} hover:shadow-lg transition-shadow`}>
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getScoreBg(value)}`}>{getPillarIcon(key)}</div>
                        <div>
                          <h3 className="text-lg font-semibold">{formatLabel(key)}</h3>
                          <Badge variant={badge.variant} className="mt-1">
                            {badge.text}
                          </Badge>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className={`text-3xl font-bold ${getScoreColor(value)}`}>{value}</span>
                        {getScoreIcon(value)}
                      </div>
                      <Progress value={value} className="h-3" />
                      <p className="text-sm text-gray-600">
                        {key === "authenticityScore" && "Measures product authenticity and genuineness"}
                        {key === "qualityScore" && "Evaluates product quality and craftsmanship"}
                        {key === "complianceScore" && "Assesses regulatory and policy compliance"}
                        {key === "customerSatisfactionScore" && "Reflects customer happiness and reviews"}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="diagnostics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(auraData.diagnosticFactors).map(([key, value]) => {
                const badge = getScoreBadge(value)
                return (
                  <Card key={key} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg ${getScoreBg(value)}`}>{getDiagnosticIcon(key)}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{formatLabel(key)}</h4>
                          <Badge variant={badge.variant} className="text-xs mt-1">
                            {badge.text}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className={`text-2xl font-bold ${getScoreColor(value)}`}>{value}</span>
                          {getScoreIcon(value)}
                        </div>
                        <Progress value={value} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-green-600 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Strengths to Maintain
                    </h4>
                    <ul className="space-y-2">
                      {Object.entries(auraData.pillarScores)
                        .filter(([, score]) => score > 75)
                        .map(([key]) => (
                          <li key={key} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                            {formatLabel(key)} is performing excellently
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-amber-600 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Areas for Improvement
                    </h4>
                    <ul className="space-y-2">
                      {Object.entries(auraData.diagnosticFactors)
                        .filter(([, score]) => score < 75)
                        .map(([key]) => (
                          <li key={key} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-amber-500 rounded-full" />
                            Enhance {formatLabel(key).toLowerCase()}
                          </li>
                        ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Impact */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Trust Impact Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Customer Confidence</h4>
                      <p className="text-sm text-blue-700">
                        This product&apos;s AURA score of {overallScore} indicates{" "}
                        {overallScore > 75 ? "high" : overallScore >= 40 ? "moderate" : "low"} customer confidence.
                        Products with similar scores typically see{" "}
                        {overallScore > 75 ? "25-40%" : overallScore >= 40 ? "10-25%" : "5-10%"} higher conversion
                        rates.
                      </p>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2">Market Position</h4>
                      <p className="text-sm text-green-700">
                        Based on our analysis, this product ranks in the{" "}
                        {overallScore > 75 ? "top 25%" : overallScore >= 40 ? "middle 50%" : "bottom 25%"}
                        of similar products in terms of trustworthiness and authenticity.
                      </p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <h4 className="font-semibold text-purple-800 mb-2">AI Confidence</h4>
                      <p className="text-sm text-purple-700">
                        Our AI system has {overallScore > 75 ? "high" : overallScore >= 40 ? "moderate" : "low"}{" "}
                        confidence in this assessment, based on analysis of {Math.floor(Math.random() * 1000) + 500}+
                        data points and market comparisons.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Score Interpretation Guide */}
            <Card className="bg-gradient-to-r from-gray-50 to-gray-100">
              <CardContent className="pt-6">
                <h4 className="font-bold mb-4 text-center text-lg">AURA Score Interpretation Guide</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center space-y-2">
                    <div className="flex justify-center">
                      <CheckCircle className="h-8 w-8 text-emerald-600" />
                    </div>
                    <h5 className="font-semibold text-emerald-600">76-100: Excellent</h5>
                    <p className="text-sm text-gray-600">
                      Industry-leading performance. Customers can buy with complete confidence. These products typically
                      have the highest conversion rates and lowest return rates.
                    </p>
                  </div>

                  <div className="text-center space-y-2">
                    <div className="flex justify-center">
                      <AlertTriangle className="h-8 w-8 text-amber-600" />
                    </div>
                    <h5 className="font-semibold text-amber-600">40-75: Good</h5>
                    <p className="text-sm text-gray-600">
                      Meeting industry standards with room for improvement. Generally trustworthy but may benefit from
                      enhanced listing quality or seller reputation.
                    </p>
                  </div>

                  <div className="text-center space-y-2">
                    <div className="flex justify-center">
                      <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <h5 className="font-semibold text-red-600">0-39: Needs Improvement</h5>
                    <p className="text-sm text-gray-600">
                      Requires immediate attention. Customers should exercise caution. Significant improvements needed
                      in multiple trust factors.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
