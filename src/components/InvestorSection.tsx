
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building, Award, Target, TrendingUp } from 'lucide-react';

const InvestorSection = () => {
  const investors = [
    {
      name: "Venture Capital Partners",
      type: "VC Fund",
      focus: "Series A-B",
      sectors: ["FinTech", "HealthTech", "EdTech"],
      portfolio: 45,
      checkSize: "$1M - $5M",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=300&h=200&fit=crop"
    },
    {
      name: "Angel Investors Network",
      type: "Angel Group",
      focus: "Seed Stage",
      sectors: ["CleanTech", "AgriTech", "SaaS"],
      portfolio: 28,
      checkSize: "$50K - $500K",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=200&fit=crop"
    },
    {
      name: "Tech Accelerator Fund",
      type: "Accelerator",
      focus: "Pre-Seed",
      sectors: ["AI/ML", "IoT", "Blockchain"],
      portfolio: 60,
      checkSize: "$25K - $250K",
      image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=300&h=200&fit=crop"
    }
  ];

  const benefits = [
    {
      icon: <Target className="h-6 w-6 text-blue-600" />,
      title: "Targeted Matching",
      description: "AI-powered matching system connects you with startups that align with your investment thesis."
    },
    {
      icon: <Award className="h-6 w-6 text-green-600" />,
      title: "Verified Startups",
      description: "All startups undergo rigorous verification to ensure quality deal flow and reduce due diligence time."
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />,
      title: "Market Insights",
      description: "Access comprehensive market data, trends, and analytics to make informed investment decisions."
    }
  ];

  return (
    <section id="investors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Connect with Top Investors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join a network of verified investors and find the perfect funding partners for your startup journey.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 rounded-full bg-gray-50">
                  {benefit.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Investors */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Featured Investors</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {investors.map((investor, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img 
                    src={investor.image} 
                    alt={investor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl font-bold text-gray-900">{investor.name}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{investor.type}</span>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Focus Stage:</span>
                      <span className="text-sm text-gray-600 ml-2">{investor.focus}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Check Size:</span>
                      <span className="text-sm text-green-600 ml-2 font-medium">{investor.checkSize}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Portfolio:</span>
                      <span className="text-sm text-gray-600 ml-2">{investor.portfolio} companies</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {investor.sectors.map((sector, sectorIndex) => (
                      <Badge key={sectorIndex} variant="secondary" className="text-xs">
                        {sector}
                      </Badge>
                    ))}
                  </div>

                  <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    Connect
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3"
          >
            Join Investor Network
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InvestorSection;
