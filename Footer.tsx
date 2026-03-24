import { Mail, Phone, MapPin, Facebook } from 'lucide-react';
import BookingForm from './BookingForm';

// Custom TikTok icon since it might not be in all lucide versions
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

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/10 blur-[120px] pointer-events-none opacity-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="glass-dark p-8 md:p-16 rounded-[4rem] border border-white/10 max-w-6xl mx-auto relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-blue/5 blur-3xl" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left Column: Contact Info */}
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">
                Get in <span className="text-gradient-blue">Touch</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12 font-light max-w-md">
                Ready to transform your vehicle? Reach out directly or use our booking form to reserve your spot.
              </p>

              <div className="space-y-4">
                {/* Contact Links */}
                {[
                  { icon: Phone, label: "Call Us", value: "+1 (437) 601 5887", href: "tel:14376015887" },
                  { icon: Mail, label: "Email Us", value: "autoglossy32@gmail.com", href: "mailto:autoglossy32@gmail.com" },
                  { icon: MapPin, label: "Location", value: "Scarborough, Toronto", href: "#" },
                  { icon: Facebook, label: "Facebook", value: "@autoglossy", href: "https://www.facebook.com/profile.php?id=61586338970722" },
                  { icon: TikTokIcon, label: "TikTok", value: "@autoglossy1", href: "https://www.tiktok.com/@autoglossy1" }
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "Facebook" || item.label === "TikTok" ? "_blank" : undefined}
                    rel={item.label === "Facebook" || item.label === "TikTok" ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.02] transition-all group hover:bg-white/5 hover:translate-x-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center group-hover:bg-brand-blue transition-colors">
                      <item.icon className="w-4 h-4 text-brand-blue group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-0.5">{item.label}</p>
                      <p className="text-sm font-bold text-white">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/5">
                <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em]">Available 7 Days a Week</p>
                <p className="text-xs text-gray-400 mt-2">Scarborough • North York • Markham • Pickering</p>
              </div>
            </div>

            {/* Right Column: Booking Form */}
            <div className="relative flex flex-col gap-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
