import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Globe, Users } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "رؤيتنا",
      description: "أن نكون الخيار الأول للمسافرين العرب في تنظيم رحلات سياحية مميزة حول العالم"
    },
    {
      icon: Heart,
      title: "مهمتنا",
      description: "تقديم تجارب سفر استثنائية تترك ذكريات لا تُنسى في قلوب عملائنا"
    },
    {
      icon: Globe,
      title: "قيمنا",
      description: "الجودة، الأمانة، الاحترافية، والاهتمام بأدق التفاصيل في كل رحلة"
    },
    {
      icon: Users,
      title: "فريقنا",
      description: "فريق محترف من خبراء السياحة المتفانين في خدمتك"
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        </div>
        <div className="relative z-10 text-center text-white animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">من نحن</h1>
          <p className="text-xl md:text-2xl">رفيقك المثالي في عالم السفر والمغامرات</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-6">قصتنا</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              بدأت Uzerseif من حلم بسيط: جعل السفر حول العالم تجربة سهلة ومميزة للجميع. منذ تأسيسنا، عملنا على تقديم أفضل الخدمات السياحية التي تجمع بين الجودة والأسعار التنافسية.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              اليوم، نفخر بأننا ساعدنا الآلاف من المسافرين في اكتشاف وجهات جديدة وخلق ذكريات لا تُنسى. فريقنا المتخصص يعمل على مدار الساعة لضمان أن كل رحلة تكون تجربة استثنائية.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="bg-off-white hover:shadow-elegant transition-smooth group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-smooth">
                      <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-smooth" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-off-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in-up">
              <h3 className="text-5xl font-bold text-primary mb-2">50+</h3>
              <p className="text-muted-foreground">وجهة سياحية</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <h3 className="text-5xl font-bold text-primary mb-2">200+</h3>
              <p className="text-muted-foreground">رحلة سنوياً</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <h3 className="text-5xl font-bold text-primary mb-2">5000+</h3>
              <p className="text-muted-foreground">عميل سعيد</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              <h3 className="text-5xl font-bold text-primary mb-2">98%</h3>
              <p className="text-muted-foreground">نسبة الرضا</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
