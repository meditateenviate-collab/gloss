@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";
@import "react-datepicker/dist/react-datepicker.css";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  
  --color-brand-black: #050505;
  --color-brand-silver: #C0C0C0;
  --color-brand-blue: #0070F3;
  --color-brand-accent: #00D1FF;
}

@layer base {
  body {
    @apply bg-brand-black text-white font-sans antialiased selection:bg-brand-blue selection:text-white;
  }
}

@layer utilities {
  .glass {
    @apply bg-white/5 backdrop-blur-xl border border-white/10;
  }
  
  .glass-dark {
    @apply bg-black/40 backdrop-blur-2xl border border-white/5;
  }
  
  .glossy-silver {
    @apply bg-gradient-to-br from-white/20 via-white/5 to-transparent border border-white/20;
  }

  .text-gradient-silver {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-gray-100 via-gray-400 to-gray-100;
  }
  
  .text-gradient-blue {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-accent;
  }
  
  .electric-glow {
    @apply shadow-[0_0_30px_rgba(0,112,243,0.3)];
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  .animate-spin-slow {
    animation: spin 3s linear infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }

  .mask-radial {
    mask-image: radial-gradient(circle at center, black, transparent 80%);
  }
}
