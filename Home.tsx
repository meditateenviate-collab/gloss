import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

const tiers = [
  {
    name: 'Exterior',
    price: '90',
    features: [
      'Waxing',
      'Glass Cleaning',
      'Hydrophobic Plates',
      'Complete Pressure Washing',
      'Shampoo and Conditioning',
      'Tire Shine',
      'Headlight Restoration',
      'Grime and Dirt Removing'
    ],
    highlight: false,
  },
  {
    name: 'Exterior & Interior',
    price: '100',
    features: [
     'Hand Wash & Pressure Wash',
     'Spray Wax & Tire Shine',
     'Glass/Window Care',
     'Car Mat Care',
     'Interior Vacuum',
     'Wheel Detail',
     'Hair/Dust Remover'

    ],
    highlight: false,
  },
  {
    name: 'Interior Deep Clean',
    price: '80',
    features: [
      'Car Mat Care',
      'Interior Vacuum',
      'Hair/Dust Remover',
      'Leather Care',
      ' Wheel Detail',
      'Interior Polish'
      
    ],
    highlight: true,
  },
  {
    name: 'Wheel & Tire Shine',
    price: '40',
    features: [
     'Ferrous particulate de-ionization',
     'pH-balanced non-acidic decontamination',
     ' Deep-pore rubber scrub',
     ' Inner barrel brake dust extraction',
     ' High-viscosity silicone-free nourishment',
     'Hydrophobic rim surface protection'

    ],
    highlight: false,
  },
  {
    name: 'Full Monthly Pass',
    price: '90',
    features: [
     'Full Interior Clean',
     'Full Exterior Deep Clean',
     '2 details per month subscription',
     'Priority Scheduling',
     'Wheel & Tire Shine',
     'Headlight Restoration'
    ],
    highlight: true,
  },
  {
    name: 'Headlight Restoration',
    price: '40',
    features: [
      'Multi-stage wet sanding (800/1500/3000 grit)',
       'Glass Polish',
       'Micro-porous surface leveling',
       'Nano-ceramic UV protection sealant',
      'Optical clarity refractive index optimization'
    ],
    highlight: false,
  },
];

export default function Pricing({ onSelectTier }: { onSelectTier: (tier: string) => void }) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const handleSelect = (tierName: string) => {
    setSelectedTier(tierName);
    onSelectTier(tierName.toLowerCase());
    
    // Reset selection state after animation
    setTimeout(() => setSelectedTier(null), 2000);
  };

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-display font-bold mb-4">Investment <span className="text-gradient-silver">Tiers</span></h2>
            <p className="text-white text-2xl font-bold uppercase tracking-wider">uncompromising quality.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ 
                y: -15,
                transition: { duration: 0.3 }
              }}
              animate={selectedTier === tier.name ? {
                scale: [1, 1.05, 1],
                borderColor: ['rgba(255,255,255,0.1)', '#0070F3', 'rgba(255,255,255,0.1)'],
              } : {}}
              className={`p-10 rounded-[3rem] relative group min-h-[600px] flex flex-col ${
                tier.highlight 
                  ? 'bg-white/5 border border-brand-blue electric-glow overflow-hidden' 
                  : 'border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors'
              }`}
            >
              <AnimatePresence>
                {selectedTier === tier.name && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="absolute inset-0 z-20 flex items-center justify-center bg-brand-blue/20 backdrop-blur-sm rounded-[3rem]"
                  >
                    <div className="bg-white rounded-full p-4 shadow-2xl shadow-brand-blue">
                      <Sparkles className="w-8 h-8 text-brand-blue animate-pulse" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {tier.highlight && (
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-blue/15 blur-[60px] pointer-events-none" />
              )}
              
              <div className="flex-grow">
                <h3 className="text-2xl font-display font-bold mb-1">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-3xl font-display font-bold text-gray-500">$</span>
                  <span className="text-6xl font-display font-bold">{tier.price}</span>
                </div>

                <ul className="space-y-5 mb-10">
                  {tier.features.map((feature) => (
                    <li 
                      key={feature}
                      className="flex items-center gap-4 text-gray-300 text-sm"
                    >
                      <div className="w-6 h-6 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-brand-blue" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button 
                onClick={() => handleSelect(tier.name)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-5 rounded-full text-sm font-bold transition-all relative z-10 mt-auto ${
                tier.highlight 
                  ? 'bg-brand-blue text-white hover:bg-blue-600 shadow-lg shadow-brand-blue/20' 
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}>
                Select {tier.name}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
