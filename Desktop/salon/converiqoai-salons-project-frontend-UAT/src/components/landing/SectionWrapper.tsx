'use client';

import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

type SectionWrapperProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function SectionWrapper({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      variants={variants}
      className={twMerge(
        'relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-0',
        className,
      )}
    >
      {(eyebrow || title || description) && (
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 inline-flex items-center justify-center rounded-full border border-[#E7D7C9] bg-[#FFF8FC] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#B59884] dark:border-[#2F2534] dark:bg-[#1A141F] dark:text-[#F2C94C]">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2
              className="text-3xl font-semibold text-[#1A1A1A] dark:text-white sm:text-4xl lg:text-[42px] lg:leading-tight"
              style={{ fontFamily: 'var(--font-manrope), var(--font-inter), sans-serif' }}
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-6 text-base text-gray-600 dark:text-gray-300">
              {description}
            </p>
          )}
        </div>
      )}
      <div className="mt-12">{children}</div>
    </motion.section>
  );
}

