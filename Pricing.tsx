import { Facebook } from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/5 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display font-bold tracking-tighter text-gradient-silver">
                AUTOGLOSSY
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              We combine passion with precision to deliver unparalleled results for your prized vehicle.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61586338970722" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-gray-400 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
              >
                <Facebook className="w-5 h-5" />
                @autoglossy
              </a>
              <a 
                href="https://www.tiktok.com/@autoglossy1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-gray-400 hover:text-white hover:bg-white/10 transition-all text-sm font-medium"
              >
                <TikTokIcon className="w-5 h-5" />
                @autoglossy1
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="/tiers" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Pricing</a></li>
              <li><a href="/#contact" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-display font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Exterior Care</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Interior Care</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Headlight Restoration</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Wheel & Tire Shine</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-blue text-sm transition-colors">Monthly Pass</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} autoglossy Luxury Detailing. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
