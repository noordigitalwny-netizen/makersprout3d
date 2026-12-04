// src/components/storefront/AboutSection.tsx
import { Leaf, Zap, Heart, Package } from 'lucide-react';

const features = [
  {
    icon: <Leaf className="w-6 h-6" />,
    title: 'Eco-Friendly Filaments',
    description: 'We use PLA+ and recycled PETG — biodegradable, non-toxic, and safe for all ages.',
    color: 'text-primary-600 bg-primary-100',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Precision Printing',
    description: 'High-resolution 0.1mm layer prints for crisp details on every single piece.',
    color: 'text-amber-600 bg-amber-100',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Made With Love',
    description: 'Every item is quality-checked and packed with care before shipping.',
    color: 'text-secondary-600 bg-secondary-100',
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: 'Custom Orders',
    description: 'Want something unique? We offer custom designs — just reach out on Facebook or Etsy!',
    color: 'text-purple-600 bg-purple-100',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4"
          >
            Why Choose <span className="text-primary-500">MakerSprout</span>
            <span className="text-secondary-500">3D</span>?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We're passionate makers who believe great design and quality materials
            can bring joy to everyday life — one layer at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center p-6 rounded-3xl border border-gray-100 shadow-card hover:shadow-card-hover transition-shadow bg-surface-subtle"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
