import { Injectable, signal, effect } from '@angular/core';

export type Language = 'en' | 'ar' | 'hi';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private currentLanguage = signal<Language>('en');

  public language = this.currentLanguage.asReadonly();

  private translations: Record<Language, Record<string, string>> = {
    en: {
      // Header & Navigation
      education: 'Education',
      games: 'Games',
      ai: 'AI',
      communities: 'Communities',
      blog: 'Blog',
      about: 'About',
      helpSupport: 'Help & Support',
      signIn: 'Sign In',
      daxAi: 'Dax AI',

      // Hero Section
      heroTitle: 'Modern Platform for Building Applications',
      heroDescription:
        'Experience the power of modern technology with Fusion. Build fast and reliable applications with ease using the latest web tools.',
      startFree: 'Start Free',
      learnMore: 'Learn More',
      trustedBy: 'Trusted by the best companies:',

      // Features Section
      mainFeatures: 'Main Features',
      featuresSubtitle:
        'Everything you need to build professional and modern applications in one place',
      fast: 'Very Fast',
      fastDesc: 'High performance and lightning-fast loading',
      customizable: 'Customizable',
      customizableDesc: 'Unlimited customization options for your needs',
      secure: 'Safe and Reliable',
      secureDesc: 'High security standards and data protection',

      // Stats Section
      users: 'Active Users',
      uptime: 'Uptime',
      support: 'Support',

      // About Section
      whyFusion: 'Why Choose Fusion?',
      aboutDescription:
        'Fusion provides a comprehensive solution for all modern web development needs. With full support for the Arabic language and right-to-left direction.',
      fullArabicSupport: 'Full Arabic language and RTL support',
      modernDesign: 'Modern and reliable design',
      fullResponsive: 'Fully responsive on all devices',

      // CTA Section
      readyToStart: 'Ready to Get Started?',
      joinThousands:
        'Join thousands of developers building amazing applications with Fusion',
      startFreeNow: 'Start Free Now',

      // Footer
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
      pricing: 'Pricing',
      documentation: 'Documentation',
      ourBlog: 'Blog',
      careers: 'Careers',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      contactUs: 'Contact Us',
      twitter: 'Twitter',
      linkedIn: 'LinkedIn',
      github: 'GitHub',
      allRightsReserved: 'All rights reserved.',
    },
    ar: {
      // Header & Navigation
      education: 'التعليم',
      games: 'الألعاب',
      ai: 'الذكاء الاصطناعي',
      communities: 'المجتمعات',
      blog: 'المدونة',
      about: 'عننا',
      helpSupport: 'المساعدة والدعم',
      signIn: 'تسجيل الدخول',
      daxAi: 'Dax AI',

      // Hero Section
      heroTitle: 'منصة حديثة لبناء التطبيقات',
      heroDescription:
        'اختبر قوة التكنولوجيا الحديثة مع Fusion. بناء تطبيقات سريعة وموثوقة بسهولة وكفاءة باستخدام أحدث أدوات الويب.',
      startFree: 'ابدأ مجاناً',
      learnMore: 'اعرف المزيد',
      trustedBy: 'موثوق من قبل أفضل الشركات:',

      // Features Section
      mainFeatures: 'المميزات الرئيسية',
      featuresSubtitle:
        'كل ما تحتاجه لبناء تطبيقات احترافية وعصرية في مكان واحد',
      fast: 'سريع جداً',
      fastDesc: 'أداء عالي وسرعة فائقة في التحميل والتنفيذ',
      customizable: 'قابل للتخصيص',
      customizableDesc: 'خيارات تخصيص لا نهائية لتناسب احتياجاتك',
      secure: 'آمن وموثوق',
      secureDesc: 'معايير أمان عالية وحماية البيانات',

      // Stats Section
      users: 'مستخدم نشط',
      uptime: 'التوفر والعمل المستمر',
      support: 'دعم العملاء',

      // About Section
      whyFusion: 'لماذا تختار Fusion؟',
      aboutDescription:
        'Fusion تقدم حلاً متكاملاً لجميع احتياجات تطوير الويب الحديث. مع دعم كامل للغة العربية والاتجاه من اليمين إلى اليسار.',
      fullArabicSupport: 'دعم كامل للغة العربية وRTL',
      modernDesign: 'تصميم عصري وموثوق',
      fullResponsive: 'استجابة كاملة على جميع الأجهزة',

      // CTA Section
      readyToStart: 'جاهز للبدء؟',
      joinThousands:
        'انضم إلى آلاف المطورين الذين يستخدمون Fusion لبناء تطبيقات رائعة',
      startFreeNow: 'ابدأ مجاناً الآن',

      // Footer
      product: 'المنتج',
      company: 'الشركة',
      legal: 'ال��انونية',
      pricing: 'الأسعار',
      documentation: 'الوثائق',
      ourBlog: 'المدونة',
      careers: 'الوظائف',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      contactUs: 'اتصل بنا',
      twitter: 'تويتر',
      linkedIn: 'LinkedIn',
      github: 'GitHub',
      allRightsReserved: 'جميع الحقوق محفوظة.',
    },
    hi: {
      // Header & Navigation
      education: 'शिक्षा',
      games: 'खेल',
      ai: 'कृत्रिम बुद्धिमत्ता',
      communities: 'समुदाय',
      blog: 'ब्लॉग',
      about: 'हमारे बारे में',
      helpSupport: 'सहायता और समर्थन',
      signIn: 'साइन इन',
      daxAi: 'Dax AI',

      // Hero Section
      heroTitle: 'एप्लिकेशन निर्माण के लिए आधुनिक प्लेटफॉर्म',
      heroDescription:
        'Fusion के साथ आधुनिक तकनीक की शक्ति का अनुभव करें। नवीनतम वेब उपकरणों का उपयोग करके आसानी से तेज़ और विश्वसनीय एप्लिकेशन बनाएं।',
      startFree: 'मुफ्त शुरुआत करें',
      learnMore: 'और जानें',
      trustedBy: 'सर्वोत्तम कंपनियों द्वारा भरोसेमंद:',

      // Features Section
      mainFeatures: 'मुख्य विशेषताएं',
      featuresSubtitle:
        'पेशेवर और आधुनिक एप्लिकेशन बनाने के लिए आवश्यक सब कुछ एक स्थान पर',
      fast: 'बहुत तेज़',
      fastDesc: 'उच्च प्रदर्शन और बिजली की तरह तेज़ लोडिंग',
      customizable: 'अनुकूलन योग्य',
      customizableDesc: 'आपकी आवश्यकताओं के लिए असीमित अनुकूलन विकल्प',
      secure: 'सुरक्षित और विश्वसनीय',
      secureDesc: 'उच्च सुरक्षा मानक और डेटा सुरक्षा',

      // Stats Section
      users: 'सक्रिय उपयोगकर्ता',
      uptime: 'अपटाइम',
      support: 'समर्थन',

      // About Section
      whyFusion: 'Fusion क्यों चुनें?',
      aboutDescription:
        'Fusion सभी आधुनिक वेब विकास आवश्यकताओं के लिए एक व्यापक समाधान प्रदान करता है। हिंदी भाषा और बाएं से दाएं दिशा के लिए पूर्ण समर्थन के साथ।',
      fullArabicSupport: 'हिंदी भाषा और LTR का पूर्ण समर्थन',
      modernDesign: 'आधुनिक और विश्वसनीय डिज़ाइन',
      fullResponsive: 'सभी उपकरणों पर पूर्ण रूप से उत्तरदायी',

      // CTA Section
      readyToStart: 'शुरू करने के लिए तैयार हैं?',
      joinThousands:
        'Fusion के साथ अद्भुत एप्लिकेशन बनाने वाले हजारों डेवलपर्स से जुड़ें',
      startFreeNow: 'अभी मुफ्त शुरुआत करें',

      // Footer
      product: 'उत्पाद',
      company: 'कंपनी',
      legal: 'कानूनी',
      pricing: 'मूल्य निर्धारण',
      documentation: 'दस्तावेज़ीकरण',
      ourBlog: 'ब्लॉग',
      careers: 'करियर',
      privacy: 'गोपनीयता नीति',
      terms: 'उपयोग की शर्तें',
      contactUs: 'संपर्क करें',
      twitter: 'ट्विटर',
      linkedIn: 'LinkedIn',
      github: 'GitHub',
      allRightsReserved: 'सभी अधिकार सुरक्षित।',
    },
  };

  constructor() {
    // Load saved language from localStorage
    const saved = localStorage.getItem('language') as Language | null;
    if (saved && ['en', 'ar', 'hi'].includes(saved)) {
      this.currentLanguage.set(saved);
    }

    // Update document attributes when language changes
    effect(() => {
      const lang = this.currentLanguage();
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      localStorage.setItem('language', lang);
    });
  }

  toggleLanguage(): void {
    const currentLang = this.currentLanguage();
    const languages: Language[] = ['en', 'ar', 'hi'];
    const currentIndex = languages.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % languages.length;
    this.currentLanguage.set(languages[nextIndex]);
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.set(lang);
  }

  getLanguageName(lang: Language): string {
    const names = {
      en: 'EN',
      ar: 'عربي',
      hi: 'हिं',
    };
    return names[lang];
  }

  getNextLanguageName(): string {
    const currentLang = this.currentLanguage();
    const languages: Language[] = ['en', 'ar', 'hi'];
    const currentIndex = languages.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % languages.length;
    return this.getLanguageName(languages[nextIndex]);
  }

  t(key: string): string {
    const lang = this.currentLanguage();
    const translation = this.translations[lang][key];
    return typeof translation === 'string' ? translation : key;
  }
}
