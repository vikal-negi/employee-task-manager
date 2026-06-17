import React, { useState } from 'react';
import { Briefcase, ChartBar, Info, HelpCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  iconBgColor?: string;
  tips?: string[];
  breadcrumbs?: Array<{ label: string; href?: string }>;
  onConfigureClick?: () => void;
  onHelpClick?: () => void;
  showHelpButton?: boolean;
  showInfoIcon?: boolean;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  icon = <Briefcase className="w-6 h-6 text-white" />,
  iconBgColor = "bg-brand-500", // Default to Gold
  tips = [],
  breadcrumbs = [
    { label: "Home", href: "/" }
  ],
  onConfigureClick,
  onHelpClick,
  showHelpButton = true,
  showInfoIcon = true
}) => {
  const [showTips, setShowTips] = useState(false);
  const router = useRouter();

  const handleBreadcrumbClick = (href: string) => {
    if (href) {
      router.push(href);
    }
  };

  return (
    <header className="w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm p-6 mb-8 overflow-hidden relative group">
      {/* Background decoration - Using Theme Colors */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full -translate-y-32 translate-x-32 blur-3xl group-hover:bg-brand-500/10 transition-colors duration-700"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-200/5 rounded-full translate-y-24 -translate-x-24 blur-3xl group-hover:bg-brand-200/10 transition-colors duration-700"></div>

      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`w-14 h-14 rounded-2xl ${iconBgColor} flex items-center justify-center shadow-lg shadow-brand-500/20`}
          >
            {icon}
          </motion.div>
          <div>
            <nav className="flex items-center text-xs font-medium tracking-widest uppercase text-gray-400 dark:text-gray-500 mb-1">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className="mx-2 opacity-30">/</span>}
                  {crumb.href ? (
                    <button
                      className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                      onClick={() => handleBreadcrumbClick(crumb.href!)}
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="text-gray-500 dark:text-gray-300">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white flex items-center gap-3">
              {title}
              <div className="flex items-center gap-1">
                {onConfigureClick && (
                  <button
                    title="Configure"
                    className="p-1.5 text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={onConfigureClick}
                  >
                    <ChartBar className="w-5 h-5" />
                  </button>
                )}

                {showInfoIcon && (
                  <button
                    title="Toggle Tips"
                    className={`p-1.5 transition-colors rounded-lg ${showTips ? 'text-brand-600 bg-brand-50 dark:bg-brand-500/10' : 'text-gray-400 hover:text-brand-600 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                    onClick={() => setShowTips(!showTips)}
                  >
                    <Info className="w-5 h-5" />
                  </button>
                )}

                {showHelpButton && onHelpClick && (
                  <button
                    title="Help"
                    className="p-1.5 text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={onHelpClick}
                  >
                    <HelpCircle className="w-5 h-5" />
                  </button>
                )}
              </div>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1.5 text-sm leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showTips && showInfoIcon && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-6 p-5 bg-brand-50/50 dark:bg-brand-500/5 rounded-2xl border border-brand-100 dark:border-brand-500/20 relative">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                  <Info className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-brand-800 dark:text-brand-200 mb-2">Expert Tips</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                    {tips.map((tip, index) => (
                      <li key={`${title}-${index}`} className="text-sm text-brand-700/80 dark:text-brand-300/80 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-brand-400 flex-shrink-0"></span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default PageHeader;