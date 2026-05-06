import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, Droplets } from 'lucide-react';
import heroImage from '../assets/images/hero_water_splash_1778051312181.png';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-700 dark:to-blue-900 rounded-2xl p-8 md:p-12 text-white shadow-xl">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-lg"
      >
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-white/20 uppercase tracking-widest mb-4">
          Freshness Guaranteed
        </span>
        <h2 className="text-3xl md:text-4xl font-black mb-3 italic tracking-tight">
          {t('hero_title')}
        </h2>
        <p className="text-blue-50 text-sm md:text-base opacity-90 leading-relaxed max-w-md">
          {t('hero_subtitle')}
        </p>
      </motion.div>
      
      <div className="absolute top-0 right-0 h-full w-1/3 opacity-20 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <path fill="#FFFFFF" d="M44.7,-76.4C58.1,-69.2,69.5,-57.4,77.3,-43.9C85.2,-30.4,89.6,-15.2,88.4,-0.7C87.2,13.8,80.4,27.6,71.5,39.6C62.6,51.6,51.7,61.9,39.1,69.5C26.5,77.2,12.2,82.3,-1.9,85.6C-16,88.9,-32,90.4,-45.4,84.1C-58.8,77.8,-69.7,63.7,-76.6,49.2C-83.5,34.7,-86.5,19.9,-85.4,5.8C-84.3,-8.2,-79.1,-21.5,-71.4,-33.5C-63.7,-45.5,-53.4,-56.2,-41.2,-64C-29,-71.8,-14.5,-76.7,0.7,-77.9C15.9,-79.1,31.3,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
    </div>
  );
}
