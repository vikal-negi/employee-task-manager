'use client';

import { motion } from 'framer-motion';

type FeatureCardProps = {
  title: string;
  description: string;
  accent?: string;
};

const gradients = [
  'from-[#FFF5F9] to-[#FFF1F4]',
  'from-[#FDF7E8] to-[#FFF0D7]',
  'from-[#F2F6FF] to-[#E9ECFF]',
  'from-[#F4F0FF] to-[#EDE6FF]',
];

const pickGradient = (key: string) => {
  const hash = Array.from(key).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return gradients[hash % gradients.length];
};

export function FeatureCard({ title, description, accent }: FeatureCardProps) {
  const gradient = pickGradient(title);
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group h-full rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_30px_60px_rgba(218,208,195,0.35)] backdrop-blur dark:border-white/5 dark:bg-[#161616] dark:shadow-[0_25px_50px_rgba(17,17,17,0.6)]"
    >
      <div
        className={`inline-flex rounded-full bg-gradient-to-r ${gradient} px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B59884] dark:text-[#F2C94C]`}
      >
        {accent || 'PREMIUM'}
      </div>
      <h3 className="mt-5 text-xl font-semibold text-[#1A1A1A] dark:text-white">{title}</h3>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{description}</p>
      <div className="mt-6 inline-flex items-center text-sm font-semibold text-[#B59884] transition-colors group-hover:text-[#D4AF37] dark:text-[#F2C94C]">
        Explore →
      </div>
    </motion.div>
  );
}

