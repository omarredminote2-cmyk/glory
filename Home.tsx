import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Target, Zap, CheckCircle2, Users, DollarSign, Flame, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const budgetData = [
  { name: "Conversion", value: 60, fill: "#3b82f6" },
  { name: "Consideration", value: 30, fill: "#60a5fa" },
  { name: "Awareness", value: 10, fill: "#93c5fd" },
];

const timelineData = [
  { week: "1-2", awareness: 100000, leads: 200, revenue: 50000 },
  { week: "3-6", awareness: 800000, leads: 1200, revenue: 300000 },
  { week: "7-10", awareness: 2000000, leads: 2500, revenue: 600000 },
  { week: "11-12", awareness: 5000000, leads: 5000, revenue: 1000000 },
];

const competitorData = [
  { name: "Korkmaz", strength: 95, digital: 90, market: 85 },
  { name: "Sally", strength: 75, digital: 40, market: 70 },
  { name: "Glory", strength: 60, digital: 45, market: 55 },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-16 px-4">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
          </div>

          <div className="max-w-6xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">SOSTAC® Framework</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Glory Cookware<br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Marketing Strategy</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
              A comprehensive 90-day digital marketing plan designed to establish brand presence, drive online sales, and build customer loyalty in the Egyptian market.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">5M</div>
                <p className="text-sm text-slate-600">Target Impressions</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">1K</div>
                <p className="text-sm text-slate-600">New Customers</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">LE 1M</div>
                <p className="text-sm text-slate-600">Revenue Target</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <Tabs defaultValue="situation" className="w-full">
              <TabsList className="grid w-full grid-cols-5 lg:grid-cols-5 mb-8 bg-white shadow-sm">
                <TabsTrigger value="situation" className="text-xs md:text-sm">Situation</TabsTrigger>
                <TabsTrigger value="objectives" className="text-xs md:text-sm">Objectives</TabsTrigger>
                <TabsTrigger value="strategy" className="text-xs md:text-sm">Strategy</TabsTrigger>
                <TabsTrigger value="tactics" className="text-xs md:text-sm">Tactics</TabsTrigger>
                <TabsTrigger value="control" className="text-xs md:text-sm">Control</TabsTrigger>
              </TabsList>

              {/* Situation Tab */}
              <TabsContent value="situation" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Flame className="w-5 h-5 text-orange-500" />
                      Market Overview & SWOT Analysis
                    </CardTitle>
                    <CardDescription>Understanding the competitive landscape and Glory Cookware's position</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Strengths
                        </h4>
                        <ul className="space-y-2 text-sm text-green-800">
                          <li>✓ Modern and appealing product design</li>
                          <li>✓ E-commerce ready with Shopify platform</li>
                          <li>✓ Clear product segmentation (Premium, ECO, BIANCO)</li>
                        </ul>
                      </div>

                      <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-lg border border-red-200">
                        <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4" />
                          Weaknesses
                        </h4>
                        <ul className="space-y-2 text-sm text-red-800">
                          <li>✗ Inconsistent stock levels (many items "Sold Out")</li>
                          <li>✗ Low engagement on social media</li>
                          <li>✗ Lack of clear unique value proposition</li>
                        </ul>
                      </div>

                      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-900 mb-3">Opportunities</h4>
                        <ul className="space-y-2 text-sm text-blue-800">
                          <li>→ Growing demand for stylish, quality cookware</li>
                          <li>→ Influencer marketing with food/lifestyle bloggers</li>
                          <li>→ E-commerce boom and direct-to-consumer model</li>
                        </ul>
                      </div>

                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
                        <h4 className="font-semibold text-purple-900 mb-3">Threats</h4>
                        <ul className="space-y-2 text-sm text-purple-800">
                          <li>⚠ Intense competition from Korkmaz</li>
                          <li>⚠ Price sensitivity in the market</li>
                          <li>⚠ Potential supply chain disruptions</li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h4 className="font-semibold text-slate-900 mb-4">Competitor Landscape</h4>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={competitorData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="strength" fill="#3b82f6" name="Overall Strength" />
                          <Bar dataKey="digital" fill="#60a5fa" name="Digital Presence" />
                          <Bar dataKey="market" fill="#93c5fd" name="Market Share" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                      <p className="text-sm text-slate-700">
                        <strong>Market Growth:</strong> The Egyptian cookware market is growing at 4.6% - 6% CAGR, driven by urbanization, rising middle class, and e-commerce adoption. This presents a significant opportunity for direct-to-consumer brands like Glory Cookware.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Target Audience Segments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "The Modern Homemaker", age: "28-45", desc: "Values quality, durability, and aesthetics" },
                        { name: "The Newlywed Couple", age: "25-35", desc: "Budget-conscious but aspirational, setting up new homes" },
                        { name: "The Passionate Cook", age: "30-50", desc: "Interested in specialized cookware and performance" },
                      ].map((segment, idx) => (
                        <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <Users className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                          <div>
                            <h5 className="font-semibold text-slate-900">{segment.name}</h5>
                            <p className="text-sm text-slate-600">{segment.age} • {segment.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Objectives Tab */}
              <TabsContent value="objectives" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      SMART Objectives (90 Days)
                    </CardTitle>
                    <CardDescription>Specific, Measurable, Achievable, Relevant, Time-bound goals</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { icon: TrendingUp, title: "Brand Awareness", metric: "5M Impressions", desc: "Reach 500K unique Accounts Center accounts" },
                      { icon: Users, title: "Lead Generation", metric: "5K Emails", desc: "Increase social followers by 20%" },
                      { icon: DollarSign, title: "Revenue", metric: "LE 1M", desc: "Generate 1,000 new customers" },
                      { icon: CheckCircle2, title: "Conversion Rate", metric: "2.5%", desc: "Average conversion from paid traffic" },
                    ].map((obj, idx) => {
                      const Icon = obj.icon;
                      return (
                        <div key={idx} className="flex gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                          <Icon className="w-6 h-6 text-blue-600 flex-shrink-0" />
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-semibold text-slate-900">{obj.title}</h4>
                              <Badge className="bg-blue-600">{obj.metric}</Badge>
                            </div>
                            <p className="text-sm text-slate-600 mt-1">{obj.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Projected Growth Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <LineChart data={timelineData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="awareness" stroke="#3b82f6" strokeWidth={2} name="Impressions" />
                        <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue (LE)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Strategy Tab */}
              <TabsContent value="strategy" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Core Strategy & Positioning</CardTitle>
                    <CardDescription>How we'll position and reach our target audience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg">
                      <h3 className="text-2xl font-bold mb-2">Glory Cookware: The Art of Modern Cooking</h3>
                      <p className="text-blue-100">Premium Quality for Your Everyday Life</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900 mb-4">Customer Journey & Funnel</h4>
                      <div className="space-y-3">
                        {[
                          { stage: "Awareness", desc: "Visually stunning content, broad Meta targeting, micro-influencer collaborations" },
                          { stage: "Consideration", desc: "Educational content, recipes, product comparisons, retargeting campaigns" },
                          { stage: "Conversion", desc: "Customer testimonials, limited-time offers, dynamic product ads, urgency tactics" },
                          { stage: "Retention", desc: "Email marketing, exclusive customer content, responsive customer service" },
                        ].map((item, idx) => (
                          <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-semibold text-sm">{idx + 1}</div>
                            <div>
                              <h5 className="font-semibold text-slate-900">{item.stage}</h5>
                              <p className="text-sm text-slate-600">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-900 mb-4">Content Pillars</h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        {[
                          { title: "Inspire", desc: "High-quality videos & photos of Glory cookware in beautiful, modern kitchens" },
                          { title: "Educate", desc: "Recipes, cleaning tips, how-to guides for different cookware types" },
                          { title: "Convert", desc: "Customer reviews, testimonials, benefit-driven product descriptions" },
                        ].map((pillar, idx) => (
                          <div key={idx} className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
                            <h5 className="font-semibold text-slate-900 mb-2">{pillar.title}</h5>
                            <p className="text-sm text-slate-600">{pillar.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Tactics Tab */}
              <TabsContent value="tactics" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-500" />
                      Execution Tactics
                    </CardTitle>
                    <CardDescription>Specific channels and campaigns to drive results</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-4">Meta Ads Budget Allocation</h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        <ResponsiveContainer width="100%" height={250}>
                          <PieChart>
                            <Pie data={budgetData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name} ${value}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                              {budgetData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-3">
                          {budgetData.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                              <div className="w-4 h-4 rounded" style={{ backgroundColor: item.fill }}></div>
                              <div>
                                <p className="font-semibold text-slate-900">{item.name}</p>
                                <p className="text-sm text-slate-600">{item.value}% of budget</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h4 className="font-semibold text-slate-900 mb-4">Key Tactics by Channel</h4>
                      <div className="space-y-4">
                        {[
                          { channel: "Social Media", tactics: ["5-7 posts/week", "Short-form video Reels", "5-10 micro-influencer collaborations"] },
                          { channel: "Paid Ads", tactics: ["Top-funnel: Video & reach campaigns", "Mid-funnel: Retargeting campaigns", "Bottom-funnel: Dynamic product ads"] },
                          { channel: "Lead Generation", tactics: ["E-book lead magnet", "Email automation sequences", "Cart abandonment campaigns"] },
                        ].map((item, idx) => (
                          <div key={idx} className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                            <h5 className="font-semibold text-slate-900 mb-2">{item.channel}</h5>
                            <ul className="space-y-1">
                              {item.tactics.map((tactic, tidx) => (
                                <li key={tidx} className="text-sm text-slate-700 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                                  {tactic}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>90-Day Action Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { phase: "Week 1-2", actions: "Finalize messaging, set up tracking, develop lead magnet, plan influencer outreach" },
                        { phase: "Week 3-6", actions: "Launch awareness campaigns, begin influencer collaborations, publish educational content" },
                        { phase: "Week 7-10", actions: "Launch retargeting campaigns, analyze & optimize, run contests/giveaways" },
                        { phase: "Week 11-12", actions: "Launch conversion campaigns, promote testimonials, optimize website for conversions" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-semibold">{idx + 1}</div>
                          <div>
                            <h5 className="font-semibold text-slate-900">{item.phase}</h5>
                            <p className="text-sm text-slate-600">{item.actions}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Control Tab */}
              <TabsContent value="control" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-600" />
                      Performance Measurement & Control
                    </CardTitle>
                    <CardDescription>KPIs, analytics, and optimization framework</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-4">Key Performance Indicators (KPIs)</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          { objective: "Awareness", primary: "Impressions & Reach", secondary: "CPM, Video View Rate" },
                          { objective: "Lead Generation", primary: "Email Sign-ups", secondary: "Cost per Lead, Follower Growth" },
                          { objective: "Acquisition", primary: "New Customers & Revenue", secondary: "CPA, ROAS" },
                          { objective: "Conversion", primary: "Website Conversion Rate", secondary: "Add to Cart Rate, Abandonment Rate" },
                        ].map((kpi, idx) => (
                          <div key={idx} className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                            <h5 className="font-semibold text-slate-900 mb-2">{kpi.objective}</h5>
                            <p className="text-sm font-medium text-indigo-700 mb-1">{kpi.primary}</p>
                            <p className="text-xs text-slate-600">{kpi.secondary}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h4 className="font-semibold text-slate-900 mb-4">Analytics & Reporting</h4>
                      <div className="space-y-3">
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <h5 className="font-semibold text-slate-900 mb-2">Tools</h5>
                          <p className="text-sm text-slate-600">Meta Ads Manager • Google Analytics 4 • Shopify Analytics</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <h5 className="font-semibold text-slate-900 mb-2">Reporting Cadence</h5>
                          <ul className="space-y-1 text-sm text-slate-600">
                            <li>• Weekly: Performance dashboard with all primary KPIs</li>
                            <li>• Monthly: Comprehensive analysis and strategic recommendations</li>
                            <li>• Bi-weekly: Optimization meetings and budget reallocation</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <h5 className="font-semibold text-slate-900 mb-2">Optimization Process</h5>
                          <ul className="space-y-1 text-sm text-slate-600">
                            <li>• A/B test ad creatives, audiences, and messaging</li>
                            <li>• Reallocate budget to best-performing campaigns</li>
                            <li>• Adjust targeting based on performance data</li>
                            <li>• Scale successful tactics and pause underperformers</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Success Metrics Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                        <p className="text-sm text-slate-600 mb-1">Minimum Success Threshold</p>
                        <p className="text-2xl font-bold text-green-700">70% of Targets</p>
                        <p className="text-xs text-slate-600 mt-2">Indicates viable strategy needing optimization</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                        <p className="text-sm text-slate-600 mb-1">Target Achievement</p>
                        <p className="text-2xl font-bold text-blue-700">100% of Targets</p>
                        <p className="text-xs text-slate-600 mt-2">All objectives met within 90 days</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Execute This Strategy?</h2>
            <p className="text-blue-100 mb-8 text-lg">This comprehensive SOSTAC plan provides a clear roadmap for rapid growth. Let's transform Glory Cookware into a market leader.</p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Get Started Today
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
