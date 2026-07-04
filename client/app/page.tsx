import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-blue-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                Compassionate Care for Your Loved Ones at Home
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Find verified and professional caregivers, nurses, and physiotherapists for elderly care. Reliable healthcare services delivered to your doorstep.
              </p>
              <div className="flex space-x-4">
                <Link href="/services" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
                  Book a Service
                </Link>
                <Link href="/caregivers" className="bg-white text-blue-600 border border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300">
                  Find Caregivers
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Elderly Care" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Specialized Services</h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
              We offer a wide range of home healthcare services tailored to the unique needs of senior citizens.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Nursing Care",
                  desc: "Professional medical care by registered nurses including injections, wound care, and monitoring.",
                  icon: "🩺"
                },
                {
                  title: "Elderly Attendant",
                  desc: "Compassionate daily assistance with bathing, grooming, feeding, and mobility support.",
                  icon: "🏠"
                },
                {
                  title: "Physiotherapy",
                  desc: "Home-based physical therapy to improve mobility, manage pain, and recover from injury.",
                  icon: "🚶"
                }
              ].map((service, idx) => (
                <div key={idx} className="p-8 border border-gray-100 rounded-xl hover:shadow-lg transition duration-300 bg-gray-50">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Why Choose ElderCare?</h2>
              <p className="text-blue-100">The most trusted platform for home healthcare services.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { label: "Verified Professionals", detail: "Background checked and trained caregivers." },
                { label: "Transparent Pricing", detail: "No hidden costs. Pay only for what you use." },
                { label: "Easy Booking", detail: "Schedule services in just a few clicks." },
                { label: "Personalized Care", detail: "Custom care plans based on medical needs." }
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl font-bold mb-2">{item.label}</div>
                  <p className="text-blue-100">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-2xl font-bold text-blue-400">ElderCare</span>
            <p className="mt-4 text-gray-400">Connecting families with compassionate healthcare professionals.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/caregivers">Caregivers</Link></li>
              <li><Link href="/about">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/faq">FAQs</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@eldercare.com</li>
              <li>Phone: +1 (555) 000-0000</li>
              <li>Location: 123 Healthcare Way</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center text-gray-500 border-t border-gray-800 pt-8">
          &copy; 2024 ElderCare Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
