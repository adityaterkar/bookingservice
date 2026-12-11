import { MapPin, Phone, Mail, Clock, ExternalLink, Instagram, Facebook, Home, MessageCircle } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/aditya_terkar_2025?jplx=MWY1MmV1anhkZm40cQ==',
  facebook:  'https://www.facebook.com/share/199F9LNhg1/',
}

const Contact = () => {
  const info = [
    { icon: Phone,  title: 'Call / WhatsApp', lines: ['9270425062'],                href: 'tel:9270425062',                    accent: true },
    { icon: Mail,   title: 'Email Us',        lines: ['aditterkar2009@gmail.com'],  href: 'mailto:aditterkar2009@gmail.com',    accent: true },
    { icon: MapPin, title: 'Head Office',     lines: ['Sus, Pune', 'Maharashtra, India'], href: 'https://www.google.com/maps/search/?api=1&query=18.5563005,73.7553272' },
    { icon: Clock,  title: 'Working Hours',   lines: ['Mon – Sat: 6 AM – 10 PM', 'Sunday: 8 AM – 8 PM'] },
  ]

  const igRef = useMagnetic(0.25)
  const fbRef = useMagnetic(0.25)
  const callRef = useMagnetic(0.2)
  const chatRef = useMagnetic(0.2)

  return (
    <section id="contact" className="section-padding bg-ivory-100 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-petrol-500/10 blur-3xl animate-float animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-terra-500/10 blur-3xl animate-float delay-700 animate-blob"></div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16 reveal">
          <span className="text-petrol-600 font-semibold text-sm uppercase tracking-wider">Contact</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-4">
            Get In <span className="text-petrol-600">Touch</span>
          </h2>
          <p className="text-charcoal-500 max-w-2xl mx-auto">
            Reach us directly — call, WhatsApp, email, or DM us on social. We respond within 30 minutes.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {info.map((item, i) => {
            const Card = item.href ? 'a' : 'div'
            return (
              <Card
                key={i}
                href={item.href}
                target={item.href?.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className={`reveal bg-stone-200/60 rounded-2xl p-6 text-center shadow-md hover:shadow-2xl shadow-petrol-900/10 transition-all duration-500 hover:-translate-y-2 group block border border-stone-300 conic-border ${
                  item.accent ? 'ring-2 ring-terra-500/30' : ''
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-[20deg] transition-transform duration-500 ${item.accent ? 'bg-terra-500' : 'bg-petrol-100'}`}>
                  <item.icon className={`w-7 h-7 ${item.accent ? 'text-ivory-100' : 'text-petrol-600'}`} />
                </div>
                <h4 className="font-bold text-charcoal-700 mb-2">{item.title}</h4>
                {item.lines.map((line, j) => (
                  <p key={j} className={`text-sm ${item.accent ? 'text-terra-600 font-semibold' : 'text-charcoal-500'}`}>{line}</p>
                ))}
                {item.href && (
                  <span className="inline-flex items-center gap-1 text-xs text-terra-600 font-semibold mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    Tap to connect <ExternalLink className="w-3 h-3" />
                  </span>
                )}
              </Card>
            )
          })}
        </div>

        {/* Direct Action Buttons */}
        <div className="reveal flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <a
            ref={callRef}
            href="tel:9270425062"
            className="btn-primary flex items-center justify-center gap-2 px-8 py-4 text-lg"
          >
            <Phone className="w-5 h-5" /> Call Now
          </a>
          <a
            ref={chatRef}
            href="https://wa.me/919270425062?text=Hi%2C%20I%20would%20like%20to%20book%20a%20vehicle."
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 text-lg rounded-xl text-white font-semibold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" /> Chat with Us
          </a>
        </div>

        {/* 1BHK / 1RK Flats Section (UPDATED WORDING) */}
        <div className="reveal mb-16">
          <div className="bg-gradient-to-br from-petrol-700 to-petrol-900 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-terra-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 md:w-2/3">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-terra-500 p-3 rounded-xl">
                  <Home className="w-6 h-6 text-ivory-100" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-ivory-100">1BHK / 1RK Flats Available</h3>
              </div>
              <p className="text-ivory-200/80 mb-6 text-base sm:text-lg leading-relaxed">
                Looking for a place to stay in Sus, Pune? We have well-maintained 1BHK and 1RK flats available for rent. Ideal for families, working professionals, and students. Contact us to check current availability and schedule a visit.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-ivory-100/10 border border-ivory-100/20 px-4 py-2 rounded-full text-sm text-ivory-100">1BHK & 1RK Options</span>
                <span className="bg-ivory-100/10 border border-ivory-100/20 px-4 py-2 rounded-full text-sm text-ivory-100">Prime Location</span>
                <span className="bg-ivory-100/10 border border-ivory-100/20 rounded-full px-4 py-2 text-sm text-ivory-100">Safe & Secure</span>
              </div>
            </div>
            <div className="relative z-10 w-full md:w-auto flex-shrink-0">
               <a
                href="https://wa.me/919270425062?text=Hi%2C%20I%20am%20interested%20in%20renting%20a%201BHK%20or%201RK%20flat.%20Please%20share%20the%20details."
                target="_blank"
                rel="noreferrer"
                className="btn-accent w-full md:w-auto text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                Book Flat Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="reveal mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-charcoal-700 mb-2">Follow Us On Social</h3>
            <p className="text-charcoal-500">Stay updated with our latest trips, fleet, and offers</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              ref={igRef}
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative w-full sm:w-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative p-6 text-white flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700">
                  <Instagram className="w-7 h-7 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-xs uppercase tracking-wider opacity-80">Follow on</p>
                  <p className="text-xl font-bold">Instagram</p>
                </div>
                <ExternalLink className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
            </a>

            <a
              ref={fbRef}
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="group relative w-full sm:w-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500"
            >
              <div className="absolute inset-0 bg-[#1877F2] group-hover:bg-[#0a5cc7] transition-colors"></div>
              <div className="relative p-6 text-white flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700">
                  <Facebook className="w-7 h-7 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-xs uppercase tracking-wider opacity-80">Follow on</p>
                  <p className="text-xl font-bold">Facebook</p>
                </div>
                <ExternalLink className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>
            </a>
          </div>
        </div>

        {/* Head Office Map */}
        <div className="reveal bg-ivory-50 rounded-2xl shadow-xl overflow-hidden border border-stone-300">
          <div className="p-5 border-b border-stone-300 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-petrol-600" />
            <h3 className="font-bold text-charcoal-700">Head Office — Sus, Pune, Maharashtra, India</h3>
          </div>
          <iframe
            title="Head Office — Sus, Pune, Maharashtra, India"
            src="https://www.google.com/maps?q=18.5563005,73.7553272&z=16&output=embed"
            width="100%"
            height="440"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default Contact