export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-4">UniversityHub</h3>
          <p className="text-sm">Empowering minds, shaping the future. A place for excellence in global education and research.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/admissions" className="hover:text-white transition">Apply Now</a></li>
            <li><a href="/programs" className="hover:text-white transition">Academics</a></li>
            <li><a href="/faculties" className="hover:text-white transition">Faculty Directory</a></li>
            <li><a href="/news" className="hover:text-white transition">Latest News</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Library</a></li>
            <li><a href="#" className="hover:text-white transition">Student Portal</a></li>
            <li><a href="#" className="hover:text-white transition">Campus Map</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Info</h4>
          <ul className="space-y-2 text-sm">
            <li>123 University Avenue</li>
            <li>Innovation City, ST 98765</li>
            <li>Phone: (555) 123-4567</li>
            <li>Email: info@universityhub.edu</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center md:text-left flex flex-col md:flex-row justify-between">
        <p>&copy; {new Date().getFullYear()} UniversityHub. All rights reserved.</p>
        <p className="Space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a> | 
          <a href="#" className="hover:text-white ml-2">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
}