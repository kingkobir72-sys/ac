/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { 
  Phone, 
  MessageSquare, 
  CheckCircle, 
  Wrench, 
  Wind, 
  ShieldCheck, 
  Clock, 
  Star,
  Menu,
  X,
  ArrowRight,
  MapPin,
  ThumbsUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PHONE_NUMBER = "01570205393";
const WHATSAPP_LINK = `https://wa.me/8801570205393?text=I%20need%20AC%20service%20in%20Mohammadpur`;

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  const services = [
    {
      title: "AC Servicing",
      description: "Deep cleaning of indoor and outdoor units for maximum cooling efficiency.",
      icon: <Wind className="w-8 h-8 text-blue-600" />,
      price: "Starting from ৳800"
    },
    {
      title: "Gas Refill",
      description: "Top-up or full gas recharge with high-quality refrigerant for optimal performance.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      price: "Starting from ৳1500"
    },
    {
      title: "AC Installation",
      description: "Professional installation and uninstallation of split and window AC units.",
      icon: <Wrench className="w-8 h-8 text-blue-600" />,
      price: "Starting from ৳2000"
    },
    {
      title: "Repair & Parts",
      description: "Expert diagnosis and repair of compressor, PCB, and other electrical issues.",
      icon: <ThumbsUp className="w-8 h-8 text-blue-600" />,
      price: "Based on Diagnosis"
    }
  ];

  const benefits = [
    { title: "Fast Response", desc: "Service within 2 hours in Mohammadpur area.", icon: <Clock /> },
    { title: "Expert Technicians", desc: "Certified professionals with 10+ years experience.", icon: <Star /> },
    { title: "Affordable Price", desc: "Transparent pricing with no hidden charges.", icon: <CheckCircle /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Wind className="text-white w-6 h-6" />
            </div>
            <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
              Mohammadpur<span className="text-blue-600">AC</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className={`font-medium hover:text-blue-600 transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-700 md:text-white'}`}>Services</a>
            <a href="#about" className={`font-medium hover:text-blue-600 transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-700 md:text-white'}`}>Why Us</a>
            <a href="#contact" className={`font-medium hover:text-blue-600 transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-700 md:text-white'}`}>Contact</a>
            <a href={`tel:${PHONE_NUMBER}`} className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
              <Phone size={18} /> Call Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-slate-800">Services</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-slate-800">Why Us</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-slate-800">Contact</a>
              <div className="flex flex-col gap-4 mt-8">
                <a href={`tel:${PHONE_NUMBER}`} className="bg-blue-600 text-white py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3">
                  <Phone /> Call Now
                </a>
                <a href={WHATSAPP_LINK} className="bg-green-500 text-white py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3">
                  <MessageSquare /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 rounded-bl-[100px] hidden md:block"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <MapPin size={16} /> Serving Mohammadpur & Nearby Areas
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Expert <span className="text-blue-600">AC Repair</span> & Service in Mohammadpur
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                Don't let the heat ruin your comfort. Get professional AC servicing, gas refill, and installation by expert technicians at your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                  Book Service Now <ArrowRight size={20} />
                </a>
                <a href={`tel:${PHONE_NUMBER}`} className="bg-white border-2 border-slate-200 text-slate-800 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:border-blue-600 hover:text-blue-600 transition-all">
                  <Phone size={20} /> {PHONE_NUMBER}
                </a>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-10 h-10 rounded-full border-2 border-white" referrerPolicy="no-referrer" />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex text-yellow-400 mb-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-500 font-medium">500+ Happy Customers in Mohammadpur</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/acrepair/800/600" 
                  alt="AC Repair Service" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></div>
                    <span className="font-bold">Technicians Available Now</span>
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Warranty</p>
                    <p className="text-slate-900 font-bold text-lg">30 Days Service Warranty</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Professional AC Solutions</h3>
            <p className="text-slate-600 text-lg">We provide comprehensive AC services for all brands and models. Quality work guaranteed.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all"
              >
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">{service.description}</p>
                <p className="text-blue-600 font-bold">{service.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="about" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold mb-8">The Most Trusted AC Service in Mohammadpur</h3>
              <div className="space-y-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="bg-blue-600/20 p-4 rounded-2xl text-blue-400 shrink-0 h-fit">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{benefit.title}</h4>
                      <p className="text-slate-400 leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[40px] backdrop-blur-sm">
              <div className="text-center mb-10">
                <div className="text-5xl font-extrabold text-blue-500 mb-2">10+</div>
                <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Years of Excellence</p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">2000+</div>
                  <p className="text-slate-500 text-sm">ACs Repaired</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-1">100%</div>
                  <p className="text-slate-500 text-sm">Satisfaction</p>
                </div>
              </div>
              <div className="mt-12 pt-12 border-t border-white/10">
                <p className="italic text-slate-300 text-center mb-6">"Best AC service in Mohammadpur. They arrived on time and fixed my AC in no time. Highly recommended!"</p>
                <div className="flex items-center justify-center gap-4">
                  <img src="https://picsum.photos/seed/client/100/100" alt="Client" className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                  <div className="text-left">
                    <p className="font-bold">Rahman Ahmed</p>
                    <p className="text-xs text-slate-500">Mohammadpur Resident</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-slate-50 rounded-[40px] overflow-hidden shadow-2xl border border-slate-100">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-16 bg-blue-600 text-white">
                <h3 className="text-3xl font-extrabold mb-6">Book Your Service Today</h3>
                <p className="text-blue-100 mb-10 text-lg">Fill out the form and our team will contact you within 15 minutes to confirm your booking.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/10 p-3 rounded-xl">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm">Call for Instant Booking</p>
                      <p className="text-xl font-bold">{PHONE_NUMBER}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-white/10 p-3 rounded-xl">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-sm">WhatsApp Us</p>
                      <p className="text-xl font-bold">01570205393</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-white/10 rounded-2xl border border-white/10">
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Clock size={18} /> Working Hours
                  </h4>
                  <p className="text-blue-100 text-sm">Mon - Sun: 8:00 AM - 10:00 PM</p>
                  <p className="text-blue-100 text-xs mt-2">*Emergency services available 24/7</p>
                </div>
              </div>

              <div className="p-8 md:p-16">
                {formStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center"
                  >
                    <div className="bg-green-100 text-green-600 p-6 rounded-full mb-6">
                      <CheckCircle size={64} />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">Booking Received!</h4>
                    <p className="text-slate-600">Our technician will call you shortly at the provided number.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="e.g. Tanvir Ahmed" 
                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="01XXXXXXXXX" 
                        className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Service Type</label>
                      <select className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22currentColor%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m19%209-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_1.25rem_center] bg-no-repeat">
                        <option>AC Servicing</option>
                        <option>Gas Refill</option>
                        <option>AC Installation</option>
                        <option>Repair & Fix</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <button 
                      disabled={formStatus === 'submitting'}
                      type="submit" 
                      className="w-full bg-blue-600 text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3"
                    >
                      {formStatus === 'submitting' ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        <>Confirm Booking <ArrowRight size={20} /></>
                      )}
                    </button>
                    <p className="text-center text-slate-400 text-xs">By clicking, you agree to our service terms.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Wind className="text-white w-6 h-6" />
                </div>
                <span className="font-bold text-2xl tracking-tight text-slate-900">
                  Mohammadpur<span className="text-blue-600">AC</span>
                </span>
              </div>
              <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
                The leading AC repair and maintenance service provider in Mohammadpur, Dhaka. We are committed to providing high-quality service at the best price.
              </p>
              <div className="flex gap-4">
                <a href={WHATSAPP_LINK} className="bg-green-100 text-green-600 p-3 rounded-full hover:bg-green-600 hover:text-white transition-all">
                  <MessageSquare size={20} />
                </a>
                <a href={`tel:${PHONE_NUMBER}`} className="bg-blue-100 text-blue-600 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all">
                  <Phone size={20} />
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-6">Quick Links</h5>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-blue-600 transition-colors">Our Services</a></li>
                <li><a href="#about" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-blue-600 transition-colors">Book Now</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-900 mb-6">Service Areas</h5>
              <ul className="space-y-4 text-slate-500">
                <li>Mohammadpur</li>
                <li>Adabor</li>
                <li>Shyamoli</li>
                <li>Lalmatia</li>
                <li>Dhanmondi</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
            <p>© 2026 Mohammadpur AC Repair Service. All rights reserved.</p>
            <p>Designed for High Conversion</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTAs */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden flex gap-3">
        <a href={`tel:${PHONE_NUMBER}`} className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-2xl shadow-blue-500/40">
          <Phone size={20} /> Call
        </a>
        <a href={WHATSAPP_LINK} className="flex-1 bg-green-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-2xl shadow-green-500/40">
          <MessageSquare size={20} /> WhatsApp
        </a>
      </div>

      {/* Floating WhatsApp Button for Desktop */}
      <div className="fixed bottom-8 right-8 z-50 hidden md:block">
        <motion.a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full shadow-2xl shadow-green-500/40 group"
        >
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 group-hover:hidden"></span>
          <MessageSquare size={32} fill="currentColor" />
          <div className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl shadow-xl font-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-100">
            Chat with us on WhatsApp
          </div>
        </motion.a>
      </div>
    </div>
  );
}
