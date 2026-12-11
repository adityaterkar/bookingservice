import { Award, Users, Truck, MapPin } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users,  value: '1,000+', label: 'Happy Customers' },
    { icon: Truck,  value: '20+',    label: 'Vehicles' },
    { icon: MapPin, value: '40+',    label: 'Cities Covered' },
    { icon: Award,  value: '2+',     label: 'Years Experience' },
  ]

  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-ivory-100 overflow-hidden w-full">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          
          {/* Image Container */}
          <div className="relative w-full lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80"
              alt="About RentEase"
              className="rounded-2xl shadow-2xl shadow-petrol-900/20 w-full h-64 sm:h-80 lg:h-96 object-cover" 
            />
            {/* Floating Badge - Only on Desktop */}
            <div className="absolute -bottom-6 -right-6 bg-terra-500 text-ivory-100 rounded-2xl p-6 shadow-xl hidden lg:block">
              <p className="text-4xl font-extrabold">2+</p>
              <p className="text-sm">Years of Trust</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 break-words">
            <span className="text-petrol-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-700 mt-2 mb-4 sm:mb-6 break-words">
              Your Trusted <span className="text-petrol-600">Rental Partner</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-500 mb-3 sm:mb-4 leading-relaxed">
              With over 2 years of experience, RentEase has become a trusted name for
              reliable bus booking, Tata Haiwa transport, crane services, and heavy-duty vehicle rentals
              across Maharashtra.
            </p>
            <p className="text-sm sm:text-base text-charcoal-500 mb-6 sm:mb-8 leading-relaxed">
              We also offer well-maintained 1BHK and 1RK flats for rent in Sus, Pune. 
              Safety, punctuality, and customer satisfaction are the foundation of our business.
            </p>

            {/* Stats Grid - Restored the box color */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full">
              {stats.map((stat, i) => (
                <div 
                  key={i}
                  className="bg-stone-200 rounded-xl p-4 sm:p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group border border-stone-300"
                >
                  <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-petrol-600 mb-1 sm:mb-2 group-hover:rotate-12 transition-transform duration-500" />
                  <p className="text-xl sm:text-2xl font-bold text-charcoal-700">{stat.value}</p>
                  <p className="text-[10px] sm:text-sm text-charcoal-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About