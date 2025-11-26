import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Travel Destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
          اكتشف جمال مصر معنا
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow">
          رحلات سياحية مميزة إلى أجمل الوجهات السياحية في مصر. استكشف تاريخ الفراعنة، جمال البحر الأحمر، وسحر الواحات
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="gradient-hero shadow-elegant text-lg px-8 py-6">
            استكشف الرحلات
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-foreground text-lg px-8 py-6"
          >
            احجز الآن
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-16">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-card hover:bg-white/20 transition-smooth">
            <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-white mb-1">50+</h3>
            <p className="text-white/80 text-sm">وجهة سياحية</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-card hover:bg-white/20 transition-smooth">
            <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-white mb-1">200+</h3>
            <p className="text-white/80 text-sm">رحلة سنوياً</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-card hover:bg-white/20 transition-smooth">
            <Users className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-white mb-1">5000+</h3>
            <p className="text-white/80 text-sm">عميل سعيد</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
