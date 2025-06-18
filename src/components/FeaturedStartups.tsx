
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, MapPin } from 'lucide-react';

const FeaturedStartups = () => {
  const startups = [
    {
      name: "TechFlow Solutions",
      industry: "FinTech",
      stage: "Series A",
      location: "Mumbai, India",
      funding: "$2.5M",
      description: "AI-powered financial analytics platform helping SMEs make data-driven decisions.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=200&fit=crop",
      team: 12,
      growth: "+180%"
    },
    {
      name: "EcoVenture",
      industry: "CleanTech",
      stage: "Seed",
      location: "Bangalore, India",
      funding: "$800K",
      description: "Sustainable packaging solutions using biodegradable materials from agricultural waste.",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=200&fit=crop",
      team: 8,
      growth: "+220%"
    },
    {
      name: "HealthNet AI",
      industry: "HealthTech",
      stage: "Pre-Series A",
      location: "Delhi, India",
      funding: "$1.8M",
      description: "Telemedicine platform with AI-driven diagnosis assistance for rural healthcare.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=200&fit=crop",
      team: 15,
      growth: "+150%"
    }
  ];

  return (
    <section id="startups" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Startups
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover innovative startups that are already making waves in their industries. 
            Connect with verified founders and explore investment opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {startups.map((startup, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={startup.image} 
                  alt={startup.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl font-bold text-gray-900">{startup.name}</CardTitle>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {startup.stage}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4" />
                  {startup.location}
                  <span className="mx-2">•</span>
                  <span className="font-medium text-green-600">{startup.funding} raised</span>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-gray-600 mb-4 leading-relaxed">{startup.description}</p>
                
                <div className="flex justify-between items-center mb-4 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{startup.team} team members</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>{startup.growth} growth</span>
                  </div>
                </div>

                <Badge variant="outline" className="mb-4">
                  {startup.industry}
                </Badge>

                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8 py-3">
            Explore All Startups
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStartups;
