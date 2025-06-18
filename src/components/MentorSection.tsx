
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, DollarSign, MessageCircle } from 'lucide-react';

const MentorSection = () => {
  const mentors = [
    {
      name: "Sarah Chen",
      title: "Former VP at Google",
      expertise: ["Product Strategy", "Go-to-Market", "Scaling Teams"],
      rating: 4.9,
      sessions: 120,
      rate: "$150/hour",
      experience: "15+ years",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=300&h=300&fit=crop",
      availability: "Available"
    },
    {
      name: "Michael Rodriguez",
      title: "Serial Entrepreneur",
      expertise: ["Fundraising", "Business Model", "Leadership"],
      rating: 4.8,
      sessions: 95,
      rate: "$120/hour",
      experience: "12+ years",
      image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=300&h=300&fit=crop",
      availability: "Busy"
    },
    {
      name: "Dr. Priya Sharma",
      title: "HealthTech Specialist",
      expertise: ["Healthcare Innovation", "Regulatory", "Clinical Trials"],
      rating: 5.0,
      sessions: 78,
      rate: "$180/hour",
      experience: "18+ years",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=300&h=300&fit=crop",
      availability: "Available"
    }
  ];

  return (
    <section id="mentors" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Learn from Industry Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get personalized guidance from successful entrepreneurs and industry veterans. 
            Book one-on-one sessions to accelerate your startup growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {mentors.map((mentor, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="relative mx-auto mb-4">
                  <img 
                    src={mentor.image} 
                    alt={mentor.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${
                    mentor.availability === 'Available' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{mentor.name}</CardTitle>
                <p className="text-sm text-gray-600 font-medium">{mentor.title}</p>
                <p className="text-xs text-gray-500">{mentor.experience} experience</p>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-medium">{mentor.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <MessageCircle className="h-4 w-4" />
                    <span>{mentor.sessions} sessions</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mb-4">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-green-600">{mentor.rate}</span>
                  <span className="text-sm text-gray-500">per session</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6 justify-center">
                  {mentor.expertise.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-4 text-sm justify-center">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className={`font-medium ${
                    mentor.availability === 'Available' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {mentor.availability}
                  </span>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  disabled={mentor.availability !== 'Available'}
                >
                  {mentor.availability === 'Available' ? 'Book Session' : 'Join Waitlist'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8 py-3 mr-4">
            View All Mentors
          </Button>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-3"
          >
            Become a Mentor
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MentorSection;
