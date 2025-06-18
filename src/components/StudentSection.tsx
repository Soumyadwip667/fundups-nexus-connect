
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Heart, Eye, MessageSquare } from 'lucide-react';

const StudentSection = () => {
  const studentIdeas = [
    {
      title: "Smart Campus Navigation",
      student: "Alex Kumar",
      university: "IIT Delhi",
      problem: "Students waste time finding classrooms and facilities",
      solution: "AR-based indoor navigation system for university campuses",
      category: "EdTech",
      likes: 45,
      views: 230,
      comments: 12,
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=200&fit=crop"
    },
    {
      title: "Food Waste Tracker",
      student: "Priya Patel",
      university: "BITS Pilani",
      problem: "Restaurants and cafeterias generate massive food waste",
      solution: "AI-powered system to predict demand and reduce food waste",
      category: "SustainTech",
      likes: 38,
      views: 180,
      comments: 8,
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop"
    },
    {
      title: "Mental Health Companion",
      student: "Rohit Singh",
      university: "NIT Trichy",
      problem: "Students lack accessible mental health support",
      solution: "AI chatbot providing 24/7 mental health guidance for students",
      category: "HealthTech",
      likes: 62,
      views: 340,
      comments: 15,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=200&fit=crop"
    }
  ];

  return (
    <section id="submit-idea" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Students Innovation Hub
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Share your innovative ideas with the world. Get feedback from industry experts, 
            connect with potential investors, and turn your concepts into reality.
          </p>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl p-8 mb-16 text-center text-white">
          <div className="max-w-2xl mx-auto">
            <Lightbulb className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Got a Game-Changing Idea?</h3>
            <p className="text-lg mb-6 opacity-90">
              Submit your startup concept and get it in front of investors, mentors, and industry experts. 
              Your next big breakthrough is just one submission away!
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3"
            >
              Submit Your Idea
            </Button>
          </div>
        </div>

        {/* Featured Student Ideas */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Featured Student Ideas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {studentIdeas.map((idea, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={idea.image} 
                    alt={idea.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg font-bold text-gray-900 line-clamp-2">{idea.title}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {idea.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    by <span className="font-medium">{idea.student}</span> • {idea.university}
                  </p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-xs font-medium text-red-600 mb-1">Problem:</p>
                      <p className="text-sm text-gray-700">{idea.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-green-600 mb-1">Solution:</p>
                      <p className="text-sm text-gray-700">{idea.solution}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      <span>{idea.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{idea.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{idea.comments}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8 py-3">
            Explore All Ideas
          </Button>
        </div>
      </div>
    </section>
  );
};

export default StudentSection;
