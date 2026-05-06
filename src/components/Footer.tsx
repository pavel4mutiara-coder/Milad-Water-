import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-white">
                {t('app_name')}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 max-w-sm">
              Providing pure, clean, and healthy drinking water to the heart of Sylhet since 2006.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{t('contact_us')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-600 dark:text-gray-400">
                <MapPin size={20} className="text-blue-600 shrink-0" />
                <span>{t('location')}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <Phone size={20} className="text-blue-600 shrink-0" />
                <span>+8801711102448</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <Mail size={20} className="text-blue-600 shrink-0" />
                <span>miladdrinkingwater@gmail.com</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 hover:text-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 hover:text-blue-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 hover:text-blue-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 dark:text-gray-500 text-sm">
          {t('footer_text')}
        </div>
      </div>
    </footer>
  );
}
