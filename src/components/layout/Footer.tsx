import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-off-white border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <img src={logo} alt="Uzerseif" className="h-12 w-auto" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              نقدم لك أفضل تجارب السفر والرحلات السياحية المميزة حول العالم. استمتع برحلات لا تُنسى معنا.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-titles-brown font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-smooth">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/trips" className="text-muted-foreground hover:text-primary transition-smooth">
                  الرحلات
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-smooth">
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-smooth">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-titles-brown font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-reverse space-x-3 text-muted-foreground">
                <Phone size={18} className="text-primary" />
                <span className="text-sm">+20 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-reverse space-x-3 text-muted-foreground">
                <Mail size={18} className="text-primary" />
                <span className="text-sm">info@uzerseif.com</span>
              </li>
              <li className="flex items-start space-x-reverse space-x-3 text-muted-foreground">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm">القاهرة، مصر</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-titles-brown font-bold mb-4">تابعنا</h3>
            <div className="flex space-x-reverse space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground flex items-center justify-center transition-smooth"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground flex items-center justify-center transition-smooth"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground flex items-center justify-center transition-smooth"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Uzerseif. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
