import { ArrowRight, BookOpen, Users, Award, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white">
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 flex flex-col items-start">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight max-w-3xl">Shaping the Future of Knowledge.</h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl text-blue-100">Join a global community of innovators and leaders dedicated to academic excellence and groundbreaking research.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/programs" className="bg-white text-blue-900 px-8 py-4 rounded-md font-bold text-lg hover:bg-gray-100 transition shadow-lg">Explore Programs</Link>
            <Link to="/admissions" className="border-2 border-white px-8 py-4 rounded-md font-bold text-lg hover:bg-white hover:text-blue-900 transition">Apply Today</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-blue-900">
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">150+</p>
              <p className="text-gray-600 font-medium tracking-wide text-sm uppercase">Global Programs</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">30k</p>
              <p className="text-gray-600 font-medium tracking-wide text-sm uppercase">Students enrolled</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">95%</p>
              <p className="text-gray-600 font-medium tracking-wide text-sm uppercase">Employment rate</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">#5</p>
              <p className="text-gray-600 font-medium tracking-wide text-sm uppercase">National Ranking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links / Faculties */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Discover Your Path</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Engineering & Tech", icon: <Award size={40} className="mb-4 text-blue-600" />, desc: "Pioneering the future of technology and sustainable infrastructure." },
              { title: "Business School", icon: <Users size={40} className="mb-4 text-blue-600" />, desc: "Developing future-ready leaders for the global economy." },
              { title: "Arts & Humanities", icon: <BookOpen size={40} className="mb-4 text-blue-600" />, desc: "Cultivating critical thinking and creative expression." }
            ].map((faculty, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                {faculty.icon}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faculty.title}</h3>
                <p className="text-gray-600 mb-6">{faculty.desc}</p>
                <Link to="/faculties" className="text-blue-600 font-semibold flex items-center hover:text-blue-800">
                  Read more <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Updates</h2>
              <p className="text-gray-600">News, events, and stories from campus.</p>
            </div>
            <Link to="/news" className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-800">
              View all news <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row">
              <div className="bg-blue-200 h-48 md:h-auto md:w-1/3 p-6 flex flex-col justify-center items-center text-blue-900">
                <Calendar size={32} />
                <span className="font-bold text-xl mt-2">Oct 15</span>
              </div>
              <div className="p-8 md:w-2/3">
                <span className="text-blue-600 font-bold text-sm uppercase tracking-wide">Event</span>
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">Fall Open House 2026</h3>
                <p className="text-gray-600 mb-4">Join us on campus to explore facilities, meet faculty, and discover programs.</p>
                <Link to="/news" className="text-blue-600 font-medium">Learn more</Link>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row">
              <div className="bg-indigo-200 h-48 md:h-auto md:w-1/3 p-6 flex flex-col justify-center items-center text-indigo-900">
                <Award size={32} />
              </div>
              <div className="p-8 md:w-2/3">
                <span className="text-indigo-600 font-bold text-sm uppercase tracking-wide">Research</span>
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">Breakthrough in Quantum Computing</h3>
                <p className="text-gray-600 mb-4">Our engineering researchers have achieved a new benchmark in quantum stability.</p>
                <Link to="/news" className="text-blue-600 font-medium">Read article</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}