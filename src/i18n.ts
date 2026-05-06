import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      'app_name': 'Milad Drinking Water',
      'hero_title': 'Pure Water for a Healthy Life',
      'hero_subtitle': 'Premium bottled water delivery service in Sylhet. Fresh, pure, and delivered to your doorstep.',
      'order_now': 'Order Now',
      'contact_us': 'Contact Us',
      'our_products': 'Our Products',
      'delivery_info': 'Fast & Reliable Delivery',
      'location': 'Azadi 54/1, Mirbox Tula, Sylhet, Bangladesh',
      'footer_text': '© 2026 Milad Drinking Water. All rights reserved.',
      'admin_login': 'Admin Login',
      'logout': 'Logout',
      'language': 'Language',
      'select_quantity': 'Select Quantity',
      'customer_details': 'Customer Details',
      'name': 'Name',
      'phone': 'Phone Number',
      'address': 'Delivery Address',
      'confirm_order': 'Confirm Order',
      'order_success': 'Order placed successfully!',
      'order_error': 'Something went wrong. Please try again.',
      'whatsapp_order': 'Order via WhatsApp',
      'total': 'Total',
      'pending': 'Pending',
      'confirmed': 'Confirmed',
      'cancelled': 'Cancelled',
      'dashboard': 'Dashboard',
      'manage_products': 'Manage Products',
      'manage_settings': 'Manage Settings',
      'recent_orders': 'Recent Orders',
      'price': 'Price',
      'size': 'Size',
      'actions': 'Actions',
      'edit': 'Edit',
      'delete': 'Delete',
      'add_product': 'Add New Product',
      'save': 'Save',
      'cancel': 'Cancel',
      'admin_username': 'Username',
      'admin_password': 'Password',
      'login': 'Login',
      'invalid_login': 'Invalid credentials'
    }
  },
  bn: {
    translation: {
      'app_name': 'মিলাদ ড্রিংকিং ওয়াটার',
      'hero_title': 'সুস্থ জীবনের জন্য বিশুদ্ধ পানি',
      'hero_subtitle': 'সিলেটে প্রিমিয়াম বোতলজাত পানি সরবরাহ সেবা। সতেজ, বিশুদ্ধ এবং সরাসরি আপনার দরজায় পৌঁছে দেওয়া হয়।',
      'order_now': 'অর্ডার করুন',
      'contact_us': 'যোগাযোগ করুন',
      'our_products': 'আমাদের পণ্যসমূহ',
      'delivery_info': 'দ্রুত এবং নির্ভরযোগ্য ডেলিভারি',
      'location': 'আজাদী ৫৪/১, মীরবক্সটুলা, সিলেট, বাংলাদেশ',
      'footer_text': '© ২০২৬ মিলাদ ড্রিংকিং ওয়াটার। সর্বস্বত্ব সংরক্ষিত।',
      'admin_login': 'অ্যাডমিন লগইন',
      'logout': 'লগআউট',
      'language': 'ভাষা',
      'select_quantity': 'পরিমাণ সিলেক্ট করুন',
      'customer_details': 'কাস্টমার ডিটেইলস',
      'name': 'নাম',
      'phone': 'ফোন নম্বর',
      'address': 'ডেলিভারি ঠিকানা',
      'confirm_order': 'অর্ডার কনফার্ম করুন',
      'order_success': 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!',
      'order_error': 'কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।',
      'whatsapp_order': 'হোয়াটসঅ্যাপে অর্ডার করুন',
      'total': 'মোট',
      'pending': 'অপেক্ষমান',
      'confirmed': 'নিশ্চিত',
      'cancelled': 'বাতিল',
      'dashboard': 'ড্যাশবোর্ড',
      'manage_products': 'পণ্য ম্যানেজ করুন',
      'manage_settings': 'সেটিংস ম্যানেজ করুন',
      'recent_orders': 'সাম্প্রতিক অর্ডার',
      'price': 'দাম',
      'size': 'সাইজ',
      'actions': 'অ্যাকশন',
      'edit': 'এডিট',
      'delete': 'ডিলিট',
      'add_product': 'নতুন পণ্য যোগ করুন',
      'save': 'সেভ',
      'cancel': 'বাতিল',
      'admin_username': 'ইউজারনেম',
      'admin_password': 'পাসওয়ার্ড',
      'login': 'লগইন',
      'invalid_login': 'ভুল তথ্য দিয়েছেন'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
