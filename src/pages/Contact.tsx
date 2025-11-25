import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً");
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "اتصل بنا",
      content: "+20 123 456 7890",
      link: "tel:+201234567890"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      content: "info@uzerseif.com",
      link: "mailto:info@uzerseif.com"
    },
    {
      icon: MapPin,
      title: "العنوان",
      content: "القاهرة، مصر",
      link: "#"
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      content: "السبت - الخميس: 9 صباحاً - 6 مساءً",
      link: "#"
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Page Header */}
      <section className="pt-32 pb-12 bg-off-white">
        <div className="container mx-auto px-4 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            تواصل معنا
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نحن هنا للإجابة على جميع استفساراتك ومساعدتك في تخطيط رحلتك القادمة
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in-up">
              <Card className="shadow-elegant">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6">أرسل لنا رسالة</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        الاسم الكامل
                      </label>
                      <Input
                        id="name"
                        placeholder="أدخل اسمك الكامل"
                        required
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        البريد الإلكتروني
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@email.com"
                        required
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        رقم الهاتف
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+20 123 456 7890"
                        required
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        الرسالة
                      </label>
                      <Textarea
                        id="message"
                        placeholder="اكتب رسالتك هنا..."
                        required
                        className="w-full min-h-32"
                      />
                    </div>

                    <Button type="submit" className="w-full gradient-hero shadow-elegant">
                      إرسال الرسالة
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div>
                <h2 className="text-3xl font-bold mb-6">معلومات الاتصال</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  لديك سؤال أو استفسار؟ لا تتردد في التواصل معنا. فريقنا جاهز لمساعدتك في أي وقت.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card
                      key={index}
                      className="hover:shadow-elegant transition-smooth"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-reverse space-x-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold mb-1">{info.title}</h3>
                            {info.link !== "#" ? (
                              <a
                                href={info.link}
                                className="text-muted-foreground hover:text-primary transition-smooth"
                              >
                                {info.content}
                              </a>
                            ) : (
                              <p className="text-muted-foreground">{info.content}</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Map Placeholder */}
              <Card className="overflow-hidden shadow-elegant">
                <div className="h-64 bg-gradient-to-br from-primary/20 to-primary-dark/20 flex items-center justify-center">
                  <MapPin className="w-16 h-16 text-primary" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
