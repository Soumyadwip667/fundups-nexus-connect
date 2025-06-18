
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Rocket, TrendingUp, Users, Lightbulb } from 'lucide-react';

const RoleCards = () => {
  const roles = [
    {
      icon: <Rocket className="h-8 w-8 text-blue-600" />,
      title: "For Startups",
      description: "Create compelling profiles, upload pitch decks, and connect with the right investors and mentors to accelerate your growth.",
      features: ["Profile Creation", "Pitch Deck Upload", "Investor Matching", "Mentor Booking"],
      cta: "Start Your Journey",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "For Investors",
      description: "Discover verified startups, filter by your investment criteria, and connect with promising founders for funding opportunities.",
      features: ["Startup Discovery", "Advanced Filtering", "Due Diligence Tools", "Direct Communication"],
      cta: "Start Investing",
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "For Mentors",
      description: "Share your expertise, set your availability, and earn by guiding the next generation of entrepreneurs.",
      features: ["Profile Setup", "Flexible Scheduling", "Session Management", "Fee Setting"],
      cta: "Become a Mentor",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-orange-600" />,
      title: "For Students",
      description: "Submit your innovative startup ideas, get valuable feedback, and connect with investors interested in fresh concepts.",
      features: ["Idea Submission", "Feedback System", "Investor Interest", "Concept Validation"],
      cta: "Submit Your Idea",
      gradient: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Path to Success
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're building the next big thing or looking to invest in innovation, 
            FundUps provides the tools and connections you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roles.map((role, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors">
                  {role.icon}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{role.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-6 leading-relaxed">{role.description}</p>
                
                <div className="space-y-2 mb-6">
                  {role.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                      {feature}
                    </div>
                  ))}
                </div>

                <Button 
                  className={`w-full bg-gradient-to-r ${role.gradient} hover:shadow-lg transition-all duration-300`}
                >
                  {role.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleCards;
