/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Scale, 
  Gavel, 
  Briefcase, 
  Users, 
  Home, 
  ShieldCheck,
  Menu,
  X,
  ChevronRight,
  Star
} from "lucide-react";
import { useState, useEffect } from "react";

const services = [
  {
    title: "Αστικό Δίκαιο",
    description: "Εξειδικευμένες συμβουλές σε θέματα ενοχικού, εμπραγμάτου και κληρονομικού δικαίου.",
    icon: Scale,
  },
  {
    title: "Ποινικό Δίκαιο",
    description: "Υπεράσπιση και εκπροσώπηση σε όλα τα στάδια της ποινικής διαδικασίας.",
    icon: Gavel,
  },
  {
    title: "Εμπορικό Δίκαιο",
    description: "Νομική υποστήριξη επιχειρήσεων, εταιρικό δίκαιο και εμπορικές συμβάσεις.",
    icon: Briefcase,
  },
  {
    title: "Οικογενειακό Δίκαιο",
    description: "Διαζύγια, επιμέλεια τέκνων και ρύθμιση περιουσιακών σχέσεων συζύγων.",
    icon: Users,
  },
  {
    title: "Εργατικό Δίκαιο",
    description: "Επίλυση εργατικών διαφορών, συμβάσεις εργασίας και αποζημιώσεις.",
    icon: ShieldCheck,
  },
  {
    title: "Δίκαιο Ακινήτων",
    description: "Έλεγχος τίτλων, αγοραπωλησίες και μισθωτικές διαφορές.",
    icon: Home,
  },
];

const reviews = [
  { name: "Γιάννης Π.", text: "Εξαιρετικός επαγγελματίας, με βαθιά γνώση του αντικειμένου.", rating: 5 },
  { name: "Μαρία Κ.", text: "Άμεση ανταπόκριση και αποτελεσματικότητα σε δύσκολη υπόθεση.", rating: 5 },
  { name: "Νίκος Α.", text: "Εμπιστοσύνη και ειλικρίνεια από την πρώτη στιγμή.", rating: 5 },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-gold/30">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div 
            className="flex flex-col cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-navy uppercase leading-none">
              Κυριάκος Φ. Χουσέας
            </span>
            <span className="text-[10px] md:text-xs font-sans font-medium tracking-[0.2em] text-gold uppercase mt-1">
              & Συνεργάτες • Δικηγορικό Γραφείο
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {["Υπηρεσίες", "Το Γραφείο", "Επικοινωνία"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item === "Υπηρεσίες" ? "services" : item === "Το Γραφείο" ? "about" : "contact")}
                className="text-sm font-medium text-navy/70 hover:text-gold transition-colors uppercase tracking-widest"
              >
                {item}
              </button>
            ))}
            <a 
              href="tel:6944296084"
              className="flex items-center space-x-2 bg-navy text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-navy/90 transition-all shadow-lg shadow-navy/10"
            >
              <Phone size={16} />
              <span>694 429 6084</span>
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 py-6 px-6 lg:hidden"
          >
            <div className="flex flex-col space-y-6">
              {["Υπηρεσίες", "Το Γραφείο", "Επικοινωνία"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item === "Υπηρεσίες" ? "services" : item === "Το Γραφείο" ? "about" : "contact")}
                  className="text-lg font-medium text-navy text-left uppercase tracking-widest"
                >
                  {item}
                </button>
              ))}
              <a 
                href="tel:6944296084"
                className="flex items-center justify-center space-x-2 bg-navy text-white py-4 rounded-xl text-lg font-semibold"
              >
                <Phone size={20} />
                <span>694 429 6084</span>
              </a>
            </div>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-navy/[0.02] -skew-x-12 transform origin-top-right" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-xs font-bold tracking-[0.3em] uppercase rounded-full mb-6">
                  Νομικές Υπηρεσίες Υψηλού Επιπέδου
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-navy leading-[1.1] mb-8">
                  Συνέπεια.<br />
                  Εμπειρία.<br />
                  <span className="text-gold">Αποτελεσματικότητα.</span>
                </h1>
                <p className="text-lg md:text-xl text-slate max-w-2xl mb-10 leading-relaxed font-light">
                  Νομικές υπηρεσίες στον Άγιο Ιωάννη Ρέντη, με επίκεντρο τον άνθρωπο και την επίλυση των προβλημάτων σας. Δεσμευόμαστε για την προστασία των συμφερόντων σας με επαγγελματισμό και ακεραιότητα.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="bg-navy text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-navy/90 transition-all flex items-center justify-center group"
                  >
                    Κλείστε Ραντεβού
                    <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>
                  <a 
                    href="tel:6944296084"
                    className="border-2 border-navy/10 text-navy px-8 py-4 rounded-full text-lg font-semibold hover:bg-navy/5 transition-all text-center"
                  >
                    Άμεση Επικοινωνία
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Decorative Element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none"
          >
            <Scale size={600} strokeWidth={0.5} className="text-navy" />
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Τομείς Δικαίου</h2>
              <div className="w-20 h-1 bg-gold mx-auto mb-8" />
              <p className="text-slate text-lg font-light">
                Παρέχουμε ολοκληρωμένη νομική κάλυψη σε ένα ευρύ φάσμα δικαίου, προσαρμοσμένη στις ανάγκες κάθε πελάτη.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-10 rounded-3xl border border-gray-100 hover:border-gold/30 hover:shadow-2xl hover:shadow-navy/5 transition-all group cursor-default"
                >
                  <div className="w-14 h-14 bg-navy/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gold/10 transition-colors">
                    <service.icon className="text-navy group-hover:text-gold transition-colors" size={28} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-4">{service.title}</h3>
                  <p className="text-slate leading-relaxed font-light">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 relative">
                <div className="aspect-[4/5] bg-navy rounded-[40px] overflow-hidden relative z-10">
                  {/* Placeholder for professional photo */}
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <Users size={120} strokeWidth={1} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <p className="text-gold font-serif italic text-2xl mb-2">"Η δικαιοσύνη είναι η σταθερή και διαρκής θέληση να αποδίδεται στον καθένα το δίκαιό του."</p>
                    <p className="text-white/60 text-sm uppercase tracking-widest">— Ιουστινιανός</p>
                  </div>
                </div>
                {/* Decorative frames */}
                <div className="absolute -top-6 -left-6 w-full h-full border-2 border-gold/20 rounded-[40px] -z-10" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl -z-10" />
              </div>

              <div className="lg:w-1/2">
                <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Ποιοι Είμαστε</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-8">Κυριάκος Φ. Χουσέας & Συνεργάτες</h2>
                <div className="space-y-6 text-slate text-lg leading-relaxed font-light">
                  <p>
                    Το γραφείο μας ιδρύθηκε με όραμα την παροχή νομικών υπηρεσιών υψηλής ποιότητας, συνδυάζοντας την παραδοσιακή νομική επιστήμη με τη σύγχρονη πρακτική.
                  </p>
                  <p>
                    Υπό την καθοδήγηση του Κυριάκου Φ. Χουσέα, η ομάδα μας διακρίνεται για την προσωπική ενασχόληση με κάθε υπόθεση. Πιστεύουμε ότι κάθε νομικό πρόβλημα απαιτεί μια μοναδική, εξατομικευμένη προσέγγιση.
                  </p>
                  <p>
                    Με έδρα τον Άγιο Ιωάννη Ρέντη, εξυπηρετούμε πελάτες σε όλη την Αττική, προσφέροντας λύσεις που βασίζονται στην εμπειρία, την ειλικρίνεια και τη μαχητικότητα.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 mt-12">
                  <div>
                    <p className="text-4xl font-serif font-bold text-navy mb-1">15+</p>
                    <p className="text-sm text-slate uppercase tracking-widest">Έτη Εμπειρίας</p>
                  </div>
                  <div>
                    <p className="text-4xl font-serif font-bold text-navy mb-1">1000+</p>
                    <p className="text-sm text-slate uppercase tracking-widest">Υποθέσεις</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-24 bg-navy text-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold mb-4">Εμπιστοσύνη Πελατών</h2>
              <div className="flex justify-center items-center space-x-1 text-gold mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-white/60 tracking-widest uppercase text-xs">Google Reviews 5/5</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 p-8 rounded-3xl border border-white/10"
                >
                  <div className="flex space-x-1 text-gold mb-4">
                    {[...Array(review.rating)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-white/80 italic mb-6 font-light">"{review.text}"</p>
                  <p className="font-semibold text-gold">{review.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="lg:w-1/2">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-8">Επικοινωνία</h2>
                <p className="text-slate text-lg mb-12 font-light">
                  Είμαστε εδώ για να συζητήσουμε την υπόθεσή σας και να βρούμε την καλύτερη δυνατή λύση. Καλέστε μας για να προγραμματίσουμε μια συνάντηση.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-navy/5 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="text-navy" size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-slate uppercase tracking-widest mb-1">Τηλέφωνο</p>
                      <a href="tel:6944296084" className="text-xl font-semibold text-navy hover:text-gold transition-colors">
                        694 429 6084
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-navy/5 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="text-navy" size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-slate uppercase tracking-widest mb-1">Διεύθυνση</p>
                      <p className="text-xl font-semibold text-navy">
                        Λεωφ. Φλέμινγκ 8,<br />
                        Άγιος Ιωάννης Ρέντης, 182 33
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-8 bg-gold/5 rounded-3xl border border-gold/10">
                  <h4 className="text-navy font-bold mb-2">Ώρες Λειτουργίας</h4>
                  <div className="flex justify-between text-sm text-slate">
                    <span>Δευτέρα - Παρασκευή:</span>
                    <span className="font-semibold">09:00 - 21:00</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate mt-2">
                    <span>Σάββατο:</span>
                    <span className="font-semibold">Κατόπιν Ραντεβού</span>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2">
                <div className="w-full h-[500px] bg-gray-100 rounded-[40px] overflow-hidden border border-gray-200 shadow-inner relative">
                  {/* Google Maps Embed Placeholder */}
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3145.7441585848!2d23.6644!3d37.9614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1bc6388484848%3A0x4848484848484848!2zzpvOtc-Jz4YuIM6mzrvOrc68zrnOvc6zzrogOCwgzobOs865zr_PgiDOmc-JzqzOvc69zrfPgiDOoc6tzr3PhM63z4IgMTgyIDMz!5e0!3m2!1sel!2sgr!4v1712710000000!5m2!1sel!2sgr" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Τοποθεσία Γραφείου"
                    className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-lg font-serif font-bold text-navy uppercase tracking-tight">
                Κυριάκος Φ. Χουσέας
              </span>
              <span className="text-[10px] font-sans font-medium tracking-[0.2em] text-gold uppercase mt-1">
                & Συνεργάτες • Δικηγορικό Γραφείο
              </span>
            </div>
            
            <div className="text-sm text-slate font-light">
              © {new Date().getFullYear()} • Με επιφύλαξη παντός νόμιμου δικαιώματος.
            </div>

            <div className="flex space-x-6">
              {/* Social links could go here */}
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-navy/40 hover:text-gold transition-colors">
                Επιστροφή στην κορυφή
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

