import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Star } from "lucide-react";
import desertImg from "@/assets/trip-desert.jpg";
import beachImg from "@/assets/trip-beach.jpg";
import culturalImg from "@/assets/trip-cultural.jpg";
import mountainImg from "@/assets/trip-mountain.jpg";

const trips = [
  {
    id: 1,
    title: "الأقصر وأسوان",
    location: "الأقصر وأسوان",
    duration: "4 أيام",
    price: "2800",
    rating: 4.9,
    image: culturalImg,
    description: "استكشف الحضارة المصرية القديمة وزر معابد الكرنك والأقصر ومعبد فيلة"
  },
  {
    id: 2,
    title: "الغردقة والبحر الأحمر",
    location: "الغردقة",
    duration: "5 أيام",
    price: "3500",
    rating: 5.0,
    image: beachImg,
    description: "استمتع بالشواطئ الرائعة والغوص في أجمل الشعاب المرجانية"
  },
  {
    id: 3,
    title: "واحة سيوة",
    location: "سيوة، مطروح",
    duration: "3 أيام",
    price: "2200",
    rating: 4.8,
    image: desertImg,
    description: "رحلة سفاري صحراوية إلى واحة سيوة وزيارة معبد آمون والبحيرات المالحة"
  },
  {
    id: 4,
    title: "شرم الشيخ",
    location: "شرم الشيخ، جنوب سيناء",
    duration: "5 أيام",
    price: "4200",
    rating: 4.9,
    image: mountainImg,
    description: "استمتع بجمال البحر الأحمر وزيارة محمية رأس محمد وسانت كاترين"
  },
];

const FeaturedTrips = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            رحلاتنا المميزة
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اختر من بين مجموعة واسعة من الرحلات السياحية المميزة إلى أجمل الوجهات
          </p>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trips.map((trip, index) => (
            <Card
              key={trip.id}
              className="overflow-hidden group hover:shadow-elegant transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1 space-x-reverse">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-bold">{trip.rating}</span>
                </div>
              </div>

              <CardContent className="p-5">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-smooth">
                  {trip.title}
                </h3>

                <div className="flex items-center text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4 ml-1" />
                  <span>{trip.location}</span>
                </div>

                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <Clock className="w-4 h-4 ml-1" />
                  <span>{trip.duration}</span>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {trip.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <span className="text-sm text-muted-foreground">السعر من</span>
                    <p className="text-2xl font-bold text-primary">
                      {trip.price} <span className="text-base">ج.م</span>
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    التفاصيل
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/trips">
            <Button size="lg" className="gradient-hero shadow-elegant">
              عرض جميع الرحلات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTrips;
