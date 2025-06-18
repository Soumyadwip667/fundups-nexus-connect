
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import RoleCards from '@/components/RoleCards';
import FeaturedStartups from '@/components/FeaturedStartups';
import InvestorSection from '@/components/InvestorSection';
import MentorSection from '@/components/MentorSection';
import StudentSection from '@/components/StudentSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <RoleCards />
      <FeaturedStartups />
      <InvestorSection />
      <MentorSection />
      <StudentSection />
      <Footer />
    </div>
  );
};

export default Index;
