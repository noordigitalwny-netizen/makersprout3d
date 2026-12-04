// src/components/storefront/AboutSection.tsx
import { Leaf, Ruler, PackageCheck, Sparkles } from 'lucide-react';

const points = [
  {
    icon: Leaf,
    title: 'Plant-based filament',
    text: 'Most pieces are printed in PLA+, made from plants, or recycled PETG. Non-toxic and safe for all ages.',
  },
  {
    icon: Ruler,
    title: 'Fine 0.1 mm layers',
    text: 'Thin layers keep the details crisp, from castle bricks to dragon scales.',
  },
  {
    icon: PackageCheck,
    title: 'Checked before it ships',
    text: 'Every item is looked over, cleaned up and packed by hand.',
  },
  {
    icon: Sparkles,
    title: 'Custom orders',
    text: 'Want a different color, size or something new? Message us on Facebook or Instagram.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-14 sm:py-20" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="about-heading" className="max-w-xl font-display text-3xl font-extrabold text-ink sm:text-4xl">
          How we make them
        </h2>
        <p className="mt-2 max-w-xl text-ink-soft">
          A small print shop that cares about the details, one layer at a time.
        </p>

        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 border-t-2 border-ink pt-4 lg:flex-col lg:gap-3">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-sprout" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
