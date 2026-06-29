import { useState, useEffect, useRef } from 'react';
import {
  Scissors,
  Sparkles,
  Palette,
  Droplets,
  Heart,
  Crown,
  Flower2,
  HandMetal,
  Users,
  Star,
  MapPin,
  Phone,
  Clock,
  ChevronUp,
  Menu,
  X,
  MessageCircle,
  Calendar,
  Award,
  Leaf,
  Shield,
  HeartHandshake,
  TrendingUp,
  Headphones,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  ArrowRight,
  Play,
} from 'lucide-react';

const galleryImages = [
  { url: 'https://images.pexels.com/photos/1521309/pexels-photo-1521309.jpeg', title: 'Hair Transformation', span: 2 },
  { url: 'https://images.pexels.com/photos/3993362/pexels-photo-3993362.jpeg', title: 'Bridal Makeup', span: 1 },
  { url: 'https://images.pexels.com/photos/151692/pexels-photo-151692.jpeg', title: 'Salon Interior', span: 1 },
  { url: 'https://images.pexels.com/photos/3998428/pexels-photo-3998428.jpeg', title: 'Hair Coloring', span: 2 },
  { url: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg', title: 'Hair Styling', span: 1 },
  { url: 'https://images.pexels.com/photos/7988468/pexels-photo-7988468.jpeg', title: 'Hair Spa', span: 1 },
  { url: 'https://images.pexels.com/photos/7928246/pexels-photo-7928246.jpeg', title: 'Happy Client', span: 2 },
  { url: 'https://images.pexels.com/photos/3228163/pexels-photo-3228163.jpeg', title: 'Premium Products', span: 1 },
];

const reviews = [
  {
    name: 'Priya Sharma',
    rating: 5,
    text: 'Awesome experience at an affordable price with premium haircut services. The stylists are highly skilled and the ambiance is perfect.',
    date: '2 weeks ago',
  },
  {
    name: 'Rahul Menon',
    rating: 5,
    text: 'The environment is calm, hygienic, and the staff are very professional. Got my hair smoothening done and the results are amazing!',
    date: '1 month ago',
  },
  {
    name: 'Ananya Krishnan',
    rating: 5,
    text: 'Excellent customer service that truly values customer preferences. The bridal package was worth every penny. Highly recommended!',
    date: '3 weeks ago',
  },
  {
    name: 'Vikram Sundar',
    rating: 5,
    text: 'Best salon in Chennai! The keratin treatment I got here has transformed my hair. The staff is knowledgeable and friendly.',
    date: '2 months ago',
  },
  {
    name: 'Meena Rajan',
    rating: 5,
    text: 'Wonderful experience with the facial and cleanup services. My skin has never felt better. The products they use are premium quality.',
    date: '1 week ago',
  },
];

const services = {
  hair: [
    { name: 'Hair Cut', desc: 'Precision cutting tailored to your style', icon: Scissors },
    { name: 'Hair Styling', desc: 'From classic to contemporary looks', icon: Sparkles },
    { name: 'Hair Coloring', desc: 'Vibrant colors & natural highlights', icon: Palette },
    { name: 'Hair Spa', desc: 'Deep conditioning & rejuvenation', icon: Droplets },
    { name: 'Keratin Treatment', desc: 'Smooth, frizz-free hair', icon: Crown },
    { name: 'Smoothening', desc: 'Silky straight hair that lasts', icon: Sparkles },
  ],
  beauty: [
    { name: 'Facial', desc: 'Luxury skin treatments', icon: Flower2 },
    { name: 'Cleanup', desc: 'Deep pore cleansing', icon: Sparkles },
    { name: 'Bleach', desc: 'Safe & even skin brightening', icon: Palette },
    { name: 'Waxing', desc: 'Pain-minimized techniques', icon: Droplets },
    { name: 'Threading', desc: 'Precise eyebrow shaping', icon: Sparkles },
  ],
  nails: [
    { name: 'Manicure', desc: 'Nourishing hand & nail care', icon: HandMetal },
    { name: 'Pedicure', desc: 'Relaxing foot spa experience', icon: Droplets },
    { name: 'Nail Art', desc: 'Creative nail designs', icon: Palette },
    { name: 'Acrylic Nails', desc: 'Durable, stylish extensions', icon: Sparkles },
  ],
  bridal: [
    { name: 'Bridal Makeup', desc: 'Complete bridal transformation', icon: Crown },
    { name: 'Groom Makeup', desc: 'Natural, camera-ready look', icon: Sparkles },
    { name: 'Party Makeup', desc: 'Glamorous event looks', icon: Palette },
  ],
  skincare: [
    { name: 'Skin Treatments', desc: 'Advanced skincare solutions', icon: Heart },
    { name: 'Glow Therapy', desc: 'Radiant, luminous skin', icon: Sparkles },
  ],
};

const whyChooseUs = [
  { icon: Users, title: '2800+ Happy Customers', desc: 'Trusted by thousands' },
  { icon: Award, title: 'Professional Stylists', desc: 'Expert team trained by masters' },
  { icon: Crown, title: 'Affordable Luxury', desc: 'Premium at fair prices' },
  { icon: Sparkles, title: 'Premium Products', desc: 'Only the finest brands' },
  { icon: Shield, title: 'Hygienic Environment', desc: 'Clean, sanitized tools' },
  { icon: HeartHandshake, title: 'Personalized Styling', desc: 'Tailored to your needs' },
  { icon: TrendingUp, title: 'Latest Trends', desc: 'Modern techniques' },
  { icon: Headphones, title: 'Excellent Customer Care', desc: 'We listen to you' },
];

function App() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState('hair');
  const [visibleSection, setVisibleSection] = useState<string[]>([]);
  const [currentReview, setCurrentReview] = useState(0);
  const reviewSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSection((prev) => [...prev, entry.target.id]);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = ['Home', 'About', 'Services', 'Gallery', 'Reviews', 'Contact'];

  return (
    <div className="min-h-screen bg-matte-black text-white font-poppins">
      {/* Loading Screen */}
      <div className={`loading-screen ${!loading ? 'hidden' : ''}`}>
        <div className="text-center">
          <div className="loader mx-auto mb-6"></div>
          <h2 className="font-playfair text-2xl gold-gradient-text">Vibe Unisex Salon</h2>
          <p className="text-salon-gold/60 mt-2 text-sm tracking-wider">Loading Luxury...</p>
        </div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-matte-black/95 backdrop-blur-xl shadow-lg shadow-black/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <Scissors className="w-5 h-5 text-matte-black" />
              </div>
              <span className="font-playfair text-xl font-semibold gold-gradient-text">
                Vibe
              </span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-link text-white/80 hover:text-salon-gold transition-colors text-sm tracking-wider uppercase"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                className="btn-gold px-6 py-2.5 rounded-full font-medium text-sm tracking-wider"
              >
                Book Appointment
              </a>
            </div>

            <button
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 bg-matte-black/98 backdrop-blur-xl transition-all duration-300 overflow-hidden ${
            mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-white/80 hover:text-salon-gold transition-colors py-2 text-lg"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-gold px-6 py-3 rounded-full font-medium text-center block mt-4"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1521309/pexels-photo-1521309.jpeg"
            alt="Luxury Salon"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-matte-black/50 via-matte-black/40 to-matte-black"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-matte-black/60 via-transparent to-matte-black/60"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-salon-gold/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-4 glass-card px-6 py-3 rounded-full animate-fade-in-down">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-salon-gold text-salon-gold" />
                ))}
              </div>
              <span className="text-salon-gold font-semibold">4.9 Rating</span>
              <span className="text-white/40">|</span>
              <span className="text-white/80">2800+ Happy Clients</span>
            </div>

            <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight animate-fade-in-up">
              Luxury Hair.{' '}
              <span className="gold-gradient-text">Beauty.</span>
              <br />
              <span className="gold-gradient-text">Confidence.</span>
            </h1>

            <p className="text-white/70 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
              Experience premium haircuts, hair coloring, keratin treatments, facials, grooming,
              bridal makeovers, and luxury salon services in Chennai.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-400">
              <a
                href="#contact"
                className="btn-gold px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-3 shimmer-button"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </a>
              <a
                href="https://wa.me/916374679577"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-salon-gold/60 hover:text-salon-gold transition-colors animate-bounce"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-matte-black via-dark-grey to-matte-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-salon-gold rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-salon-gold rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className={`fade-in-section ${visibleSection.includes('about') ? 'visible' : ''}`}
            >
              <span className="text-salon-gold uppercase tracking-wider text-sm font-medium">
                About Us
              </span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 mb-6">
                Where <span className="gold-gradient-text">Luxury Meets Artistry</span>
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Welcome to Vibe Unisex Salon, Chennai's premier destination for luxury hair and
                beauty services. We believe that every individual deserves to feel confident and
                beautiful, and our mission is to bring out the best version of you.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                Our team of professional stylists brings years of expertise and passion to every
                service. From precision haircuts to elaborate bridal makeovers, we use only premium
                products and follow the latest beauty trends to deliver results that exceed
                expectations.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Award, text: 'Professional Stylists' },
                  { icon: Shield, text: 'Hygienic Environment' },
                  { icon: Crown, text: 'Affordable Premium' },
                  { icon: Leaf, text: 'Luxury Products' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-salon-gold/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-salon-gold" />
                    </div>
                    <span className="text-white/80 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`relative fade-in-section ${visibleSection.includes('about') ? 'visible' : ''}`}
              style={{ animationDelay: '200ms' }}
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3993362/pexels-photo-3993362.jpeg"
                  alt="Salon Interior"
                  className="rounded-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-matte-black/60 to-transparent"></div>
              </div>
              <div className="absolute -bottom-8 -left-8 glass-card-gold rounded-2xl p-8 max-w-xs">
                <div className="counter-num">8+</div>
                <p className="text-white/80 mt-2">Years of Excellence in Beauty Services</p>
              </div>
              <div className="absolute -top-8 -right-8 glass-card rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold gold-gradient-text mb-1">2800+</div>
                <p className="text-white/60 text-sm">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-matte-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in-section">
            <span className="text-salon-gold uppercase tracking-wider text-sm font-medium">
              Our Services
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4">
              Premium <span className="gold-gradient-text">Services</span>
            </h2>
            <p className="text-white/60 mt-4 max-w-2xl mx-auto">
              From stunning hair transformations to luxurious spa treatments, we offer a complete
              range of beauty services tailored to your needs.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(services).map((category) => (
              <button
                key={category}
                onClick={() => setActiveService(category)}
                className={`px-6 py-3 rounded-full font-medium capitalize transition-all duration-300 ${
                  activeService === category
                    ? 'btn-gold'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services[activeService as keyof typeof services].map((service, index) => (
              <div
                key={service.name}
                className="service-card rounded-2xl p-8 hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-salon-gold/10 flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-salon-gold/70 service-icon" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-3">{service.name}</h3>
                <p className="text-white/60 leading-relaxed">{service.desc}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-salon-gold mt-6 hover:gap-3 transition-all duration-300"
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-gradient-to-b from-matte-black via-dark-grey to-matte-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in-section">
            <span className="text-salon-gold uppercase tracking-wider text-sm font-medium">
              Our Gallery
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4">
              Stunning <span className="gold-gradient-text">Transformations</span>
            </h2>
            <p className="text-white/60 mt-4 max-w-2xl mx-auto">
              Discover the artistry and precision behind every transformation at Vibe Unisex Salon.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`gallery-item rounded-2xl overflow-hidden cursor-pointer ${
                  image.span === 2 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className={`w-full object-cover ${
                    image.span === 2 ? 'h-full min-h-[400px]' : 'h-64'
                  }`}
                />
                <div className="gallery-overlay">
                  <span className="text-white font-medium">{image.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-matte-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-salon-gold rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 fade-in-section">
            <span className="text-salon-gold uppercase tracking-wider text-sm font-medium">
              Why Choose Us
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4">
              The <span className="gold-gradient-text">Vibe Experience</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="why-us-card rounded-2xl p-8 text-center hover-lift"
              >
                <div className="w-16 h-16 rounded-full bg-salon-gold/10 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-salon-gold" />
                </div>
                <h3 className="font-playfair text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-gradient-to-b from-matte-black via-dark-grey to-matte-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in-section">
            <span className="text-salon-gold uppercase tracking-wider text-sm font-medium">
              Testimonials
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4">
              What Our <span className="gold-gradient-text">Clients Say</span>
            </h2>
          </div>

          <div className="relative">
            <div
              ref={reviewSliderRef}
              className="review-slider flex gap-6 overflow-x-auto pb-8 px-4 -mx-4"
            >
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="review-card glass-card rounded-2xl p-8 min-w-[350px] sm:min-w-[400px] hover-lift"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-salon-gold text-salon-gold" />
                    ))}
                  </div>
                  <p className="text-white/80 leading-relaxed mb-6">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-salon-gold/20 flex items-center justify-center">
                      <span className="text-salon-gold font-semibold">
                        {review.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{review.name}</h4>
                      <p className="text-white/50 text-sm">{review.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentReview === index ? 'bg-salon-gold w-8' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3998428/pexels-photo-3998428.jpeg"
            alt="Luxury Experience"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-matte-black via-matte-black/90 to-matte-black"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready for Your Next{' '}
            <span className="gold-gradient-text">Transformation?</span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Book your appointment today and experience the luxury of premium salon services at
            Vibe Unisex Salon.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="btn-gold px-10 py-4 rounded-full font-semibold text-lg flex items-center gap-3"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </a>
            <a
              href="https://wa.me/916374679577"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold px-10 py-4 rounded-full font-semibold text-lg flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-matte-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in-section">
            <span className="text-salon-gold uppercase tracking-wider text-sm font-medium">
              Get In Touch
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4">
              Visit <span className="gold-gradient-text">Our Salon</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="glass-card rounded-2xl p-8">
                <h3 className="font-playfair text-2xl font-semibold mb-6 gold-gradient-text">
                  Vibe Unisex Salon
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-salon-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-salon-gold" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Address</h4>
                      <p className="text-white/60 leading-relaxed">
                        3/15, Jawaharlal Nehru Salai,<br />
                        Ambal Nagar, Ekkatuthangal,<br />
                        Chennai – 600032
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-salon-gold/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-salon-gold" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Phone</h4>
                      <a
                        href="tel:+916374679577"
                        className="text-salon-gold hover:text-salon-gold-light transition-colors"
                      >
                        +91 63746 79577
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-salon-gold/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-salon-gold" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Business Hours</h4>
                      <p className="text-white/60">
                        Open Daily<br />
                        9:00 AM – 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <a
                    href="https://wa.me/916374679577"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex-1 py-4 rounded-xl font-medium flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                  <a
                    href="tel:+916374679577"
                    className="btn-outline-gold flex-1 py-4 rounded-xl font-medium flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-playfair text-2xl font-semibold mb-6">Book an Appointment</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-salon-gold"
                    />
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Phone</label>
                    <input
                      type="tel"
                      placeholder="Your phone"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-salon-gold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Email</label>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-salon-gold"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Service</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-salon-gold">
                      <option value="">Select service</option>
                      <option value="haircut">Hair Cut</option>
                      <option value="coloring">Hair Coloring</option>
                      <option value="keratin">Keratin Treatment</option>
                      <option value="facial">Facial</option>
                      <option value="bridal">Bridal Makeup</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-white/60 text-sm mb-2 block">Preferred Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-salon-gold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Message (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Any special requests?"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-salon-gold resize-none"
                  />
                </div>
                <button type="submit" className="btn-gold w-full py-4 rounded-xl font-semibold text-lg shimmer-button">
                  Book Appointment
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12 rounded-2xl overflow-hidden h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6!2d80.2!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vibe Unisex Salon Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-grey py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-matte-black" />
                </div>
                <span className="font-playfair text-xl font-semibold gold-gradient-text">
                  Vibe Unisex Salon
                </span>
              </div>
              <p className="text-white/60 leading-relaxed mb-6">
                Experience premium haircuts, hair coloring, keratin treatments, facials, and
                luxury salon services in Chennai.
              </p>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-salon-gold text-salon-gold" />
                ))}
                <span className="text-white/80 ml-2 font-medium">4.9/5</span>
              </div>
              <p className="text-white/50 text-sm">Based on 500+ Google Reviews</p>
            </div>

            <div>
              <h4 className="font-playfair text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-white/60 hover:text-salon-gold transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-playfair text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-3 text-white/60">
                <li>Hair Cut & Styling</li>
                <li>Hair Coloring</li>
                <li>Keratin Treatment</li>
                <li>Bridal Makeup</li>
                <li>Facial & Skincare</li>
                <li>Nail Art & Care</li>
              </ul>
            </div>

            <div>
              <h4 className="font-playfair text-lg font-semibold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-white/60">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-salon-gold mt-0.5 flex-shrink-0" />
                  <span>
                    3/15, Jawaharlal Nehru Salai,<br />
                    Ambal Nagar, Ekkatuthangal,<br />
                    Chennai – 600032
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-salon-gold flex-shrink-0" />
                  <a href="tel:+916374679577" className="hover:text-salon-gold transition-colors">
                    +91 63746 79577
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-salon-gold flex-shrink-0" />
                  <a href="mailto:info@vibeunisexsalon.com" className="hover:text-salon-gold transition-colors">
                    info@vibeunisexsalon.com
                  </a>
                </li>
              </ul>

              <div className="flex gap-4 mt-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-salon-gold/20 transition-colors group"
                >
                  <Instagram className="w-5 h-5 text-white/60 group-hover:text-salon-gold transition-colors" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-salon-gold/20 transition-colors group"
                >
                  <Facebook className="w-5 h-5 text-white/60 group-hover:text-salon-gold transition-colors" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-salon-gold/20 transition-colors group"
                >
                  <Twitter className="w-5 h-5 text-white/60 group-hover:text-salon-gold transition-colors" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © 2024 Vibe Unisex Salon. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-white/40 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-salon-gold fill-salon-gold" />
              <span>in Chennai</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <a
        href="https://wa.me/916374679577"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-transform floating-btn"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>

      <a
        href="tel:+916374679577"
        className="fixed bottom-24 left-6 z-50 w-14 h-14 bg-salon-gold rounded-full flex items-center justify-center shadow-lg shadow-salon-gold/30 hover:scale-110 transition-transform floating-btn"
        style={{ animationDelay: '0.5s' }}
      >
        <Phone className="w-6 h-6 text-matte-black" />
      </a>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-matte-black/90 backdrop-blur border border-salon-gold/30 rounded-full flex items-center justify-center hover:border-salon-gold transition-all duration-300 ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5 text-salon-gold" />
      </button>
    </div>
  );
}

export default App;
