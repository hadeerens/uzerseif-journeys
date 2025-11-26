import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Clock, Star, Search } from "lucide-react";
import desertImg from "@/assets/trip-desert.jpg";
import beachImg from "@/assets/trip-beach.jpg";
import culturalImg from "@/assets/trip-cultural.jpg";
import mountainImg from "@/assets/trip-mountain.jpg";

const allTrips = [
  {
    id: 1,
    title: "الأقصر وأسوان",
    location: "الأقصر وأسوان",
    duration: "4 أيام",
    price: "2800",
    rating: 4.9,
    image: culturalImg,
    description: "استكشف الحضارة المصرية القديمة وزر معابد الكرنك والأقصر ومعبد فيلة",
    category: "ثقافية"
  },
  {
    id: 2,
    title: "الغردقة والبحر الأحمر",
    location: "الغردقة",
    duration: "5 أيام",
    price: "3500",
    rating: 5.0,
    image: beachImg,
    description: "استمتع بالشواطئ الرائعة والغوص في أجمل الشعاب المرجانية",
    category: "شواطئ"
  },
  {
    id: 3,
    title: "واحة سيوة",
    location: "سيوة، مطروح",
    duration: "3 أيام",
    price: "2200",
    rating: 4.8,
    image: desertImg,
    description: "رحلة سفاري صحراوية إلى واحة سيوة وزيارة معبد آمون والبحيرات المالحة",
    category: "مغامرات"
  },
  {
    id: 4,
    title: "شرم الشيخ",
    location: "شرم الشيخ، جنوب سيناء",
    duration: "5 أيام",
    price: "4200",
    rating: 4.9,
    image: mountainImg,
    description: "استمتع بجمال البحر الأحمر وزيارة محمية رأس محمد وسانت كاترين",
    category: "شواطئ"
  },
  {
    id: 5,
    title: "الإسكندرية الساحرة",
    location: "الإسكندرية",
    duration: "3 أيام",
    price: "1800",
    rating: 4.7,
    image: beachImg,
    description: "زيارة المدينة العروس واستكشاف قلعة قايتباي ومكتبة الإسكندرية",
    category: "ثقافية"
  },
  {
    id: 6,
    title: "دهب ونويبع",
    location: "دهب، جنوب سيناء",
    duration: "4 أيام",
    price: "2900",
    rating: 4.8,
    image: mountainImg,
    description: "استرخ في أجواء دهب الهادئة واستمتع بالغوص في البلو هول",
    category: "شواطئ"
  },
  {
    id: 7,
    title: "الواحات البحرية",
    location: "الواحات البحرية، الجيزة",
    duration: "2 أيام",
    price: "1500",
    rating: 4.6,
    image: desertImg,
    description: "رحلة سفاري إلى الصحراء البيضاء والواحات البحرية",
    category: "مغامرات"
  },
  {
    id: 8,
    title: "مرسى علم",
    location: "مرسى علم، البحر الأحمر",
    duration: "5 أيام",
    price: "4500",
    rating: 4.9,
    image: beachImg,
    description: "الغوص مع السلاحف البحرية والدلافين في أنقى مياه البحر الأحمر",
    category: "شواطئ"
  },
  {
    id: 9,
    title: "القاهرة والأهرامات",
    location: "القاهرة والجيزة",
    duration: "3 أيام",
    price: "2100",
    rating: 5.0,
    image: culturalImg,
    description: "زيارة الأهرامات وأبو الهول والمتحف المصري وخان الخليلي",
    category: "ثقافية"
  },
];

const Trips = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const categories = ["الكل", "مغامرات", "شواطئ", "ثقافية"];

  const filteredTrips = allTrips.filter((trip) => {
    const matchesSearch = trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "الكل" || trip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Page Header */}
      <section className="pt-32 pb-12 bg-off-white">
        <div className="container mx-auto px-4">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              جميع الرحلات
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              استكشف مجموعتنا الكاملة من الرحلات السياحية المميزة
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="ابحث عن وجهة أو رحلة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-12 py-6 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Trips */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "gradient-hero" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Trips Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip, index) => (
              <Card
                key={trip.id}
                className="overflow-hidden group hover:shadow-elegant transition-smooth animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1 space-x-reverse">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm font-bold">{trip.rating}</span>
                  </div>
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {trip.category}
                  </div>
                </div>

                <CardContent className="p-6">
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

                  <p className="text-sm text-muted-foreground mb-4">
                    {trip.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <span className="text-sm text-muted-foreground">السعر من</span>
                      <p className="text-2xl font-bold text-primary">
                        {trip.price} <span className="text-base">ج.م</span>
                      </p>
                    </div>
                    <Button className="gradient-hero">
                      احجز الآن
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTrips.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                لم يتم العثور على رحلات تطابق بحثك
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Trips;
