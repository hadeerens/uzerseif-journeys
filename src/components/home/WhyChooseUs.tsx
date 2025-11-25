import { Shield, Award, HeadphonesIcon, Plane } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "أمان وموثوقية",
    description: "نضمن لك رحلة آمنة ومريحة مع أفضل معايير الأمان والجودة"
  },
  {
    icon: Award,
    title: "جودة عالية",
    description: "نقدم خدمات سياحية متميزة تفوق توقعاتك في كل رحلة"
  },
  {
    icon: HeadphonesIcon,
    title: "دعم على مدار الساعة",
    description: "فريق خدمة العملاء متاح دائماً للإجابة على استفساراتك"
  },
  {
    icon: Plane,
    title: "أفضل الأسعار",
    description: "نوفر لك أفضل العروض والأسعار التنافسية لجميع الوجهات"
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            لماذا تختارنا؟
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نحن نقدم أفضل تجربة سياحية مع مزايا فريدة تجعل رحلتك استثنائية
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="bg-background hover:shadow-elegant transition-smooth group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-smooth">
                    <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-smooth" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
