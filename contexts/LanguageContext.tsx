"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type Language = "uz" | "en" | "ru"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  uz: {
    // Navigation
    "nav.about": "Men haqimda",
    "nav.skills": "Ko'nikmalar",
    "nav.projects": "Loyihalar",
    "nav.experience": "Tajriba",
    "nav.contact": "Aloqa",

    // Hero Section
    "hero.greeting": "Assalomu alaykum, men",
    "hero.name": "Rozimuhammad",
    "hero.description":
      "Men zamonaviy web texnologiyalar bo'yicha mutaxassis Full-Stack dasturchiman. React, Next.js va backend texnologiyalar yordamida yuqori sifatli web ilovalar yarataman.",
    "hero.cta.work": "Ishlarimni Ko'rish",
    "hero.cta.cv": "CV Yuklab Olish",
    "hero.stats.experience": "Yillik Tajriba",
    "hero.stats.projects": "Loyihalar",
    "hero.stats.quality": "Sifat Kafolati",

    // About Section
    "about.title": "Men Haqimda",
    "about.text":
      "Men zamonaviy web texnologiyalar bo'yicha tajribaga ega bo'lgan ishtiyoqli Full-Stack dasturchiman. Haqiqiy muammolarni hal qiladigan innovatsion raqamli yechimlarni yaratishni yaxshi ko'raman.",

    // Skills Section
    "skills.title": "Ko'nikmalar va Texnologiyalar",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.tools": "Vositalar va Boshqalar",

    // Projects Section
    "projects.title": "Asosiy Loyihalar",
    "projects.viewAll": "Barcha Loyihalarni Ko'rish",
    "projects.viewLive": "Jonli Ko'rish",
    "projects.viewCode": "Kodni Ko'rish",

    // Experience Section
    "experience.title": "Ish Tajribasi",

    // Contact Section
    "contact.title": "Bog'lanish",
    "contact.subtitle": "Menga xabar yuboring va hamkorlik qilaylik",
    "contact.form.name": "Ismingiz",
    "contact.form.email": "Email manzilingiz",
    "contact.form.message": "Xabaringiz",
    "contact.form.send": "Xabar Yuborish",
    "contact.info.email": "rozimuhammad@example.com",
    "contact.info.phone": "+998 90 123 45 67",
    "contact.info.location": "Toshkent, O'zbekiston",
    "contact.social.title": "Ijtimoiy Tarmoqlar",
    "contact.social.linkedin": "LinkedIn",
    "contact.social.github": "GitHub",
    "contact.social.instagram": "Instagram",
    "contact.social.telegram": "Telegram",
    "contact.social.stackoverflow": "Stack Overflow",
    "contact.social.twitter": "Twitter",
  },
  en: {
    // Navigation
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",

    // Hero Section
    "hero.greeting": "Hello, I'm",
    "hero.name": "Rozimuhammad",
    "hero.description":
      "I'm a Full-Stack Developer specializing in modern web technologies. I create high-quality web applications using React, Next.js, and backend technologies.",
    "hero.cta.work": "View My Work",
    "hero.cta.cv": "Download CV",
    "hero.stats.experience": "Years Experience",
    "hero.stats.projects": "Projects",
    "hero.stats.quality": "Quality Guarantee",

    // About Section
    "about.title": "About Me",
    "about.text":
      "I'm a passionate Full-Stack developer with expertise in modern web technologies. I love creating innovative digital solutions that solve real-world problems.",

    // Skills Section
    "skills.title": "Skills & Technologies",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.tools": "Tools & Others",

    // Projects Section
    "projects.title": "Featured Projects",
    "projects.viewAll": "View All Projects",
    "projects.viewLive": "View Live",
    "projects.viewCode": "View Code",

    // Experience Section
    "experience.title": "Work Experience",

    // Contact Section
    "contact.title": "Get In Touch",
    "contact.subtitle": "Send me a message and let's collaborate",
    "contact.form.name": "Your Name",
    "contact.form.email": "Your Email",
    "contact.form.message": "Your Message",
    "contact.form.send": "Send Message",
    "contact.info.email": "rozimuhammad@example.com",
    "contact.info.phone": "+998 90 123 45 67",
    "contact.info.location": "Tashkent, Uzbekistan",
    "contact.social.title": "Social Networks",
    "contact.social.linkedin": "LinkedIn",
    "contact.social.github": "GitHub",
    "contact.social.instagram": "Instagram",
    "contact.social.telegram": "Telegram",
    "contact.social.stackoverflow": "Stack Overflow",
    "contact.social.twitter": "Twitter",
  },
  ru: {
    // Navigation
    "nav.about": "Обо мне",
    "nav.skills": "Навыки",
    "nav.projects": "Проекты",
    "nav.experience": "Опыт",
    "nav.contact": "Контакты",

    // Hero Section
    "hero.greeting": "Привет, я",
    "hero.name": "Розимухаммад",
    "hero.description":
      "Я Full-Stack разработчик, специализирующийся на современных веб-технологиях. Создаю высококачественные веб-приложения используя React, Next.js и backend технологии.",
    "hero.cta.work": "Посмотреть Работы",
    "hero.cta.cv": "Скачать CV",
    "hero.stats.experience": "Лет Опыта",
    "hero.stats.projects": "Проектов",
    "hero.stats.quality": "Гарантия Качества",

    // About Section
    "about.title": "Обо Мне",
    "about.text":
      "Я увлеченный Full-Stack разработчик с экспертизой в современных веб-технологиях. Люблю создавать инновационные цифровые решения, которые решают реальные проблемы.",

    // Skills Section
    "skills.title": "Навыки и Технологии",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.tools": "Инструменты и Другое",

    // Projects Section
    "projects.title": "Избранные Проекты",
    "projects.viewAll": "Посмотреть Все Проекты",
    "projects.viewLive": "Посмотреть Live",
    "projects.viewCode": "Посмотреть Код",

    // Experience Section
    "experience.title": "Опыт Работы",

    // Contact Section
    "contact.title": "Связаться",
    "contact.subtitle": "Отправьте мне сообщение и давайте сотрудничать",
    "contact.form.name": "Ваше Имя",
    "contact.form.email": "Ваш Email",
    "contact.form.message": "Ваше Сообщение",
    "contact.form.send": "Отправить Сообщение",
    "contact.info.email": "rozimuhammad@example.com",
    "contact.info.phone": "+998 90 123 45 67",
    "contact.info.location": "Ташкент, Узбекистан",
    "contact.social.title": "Социальные Сети",
    "contact.social.linkedin": "LinkedIn",
    "contact.social.github": "GitHub",
    "contact.social.instagram": "Instagram",
    "contact.social.telegram": "Telegram",
    "contact.social.stackoverflow": "Stack Overflow",
    "contact.social.twitter": "Twitter",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("uz")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
