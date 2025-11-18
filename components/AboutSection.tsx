"use client"

import { useLanguage } from "@/contexts/LanguageContext"
import { Heart, Code2, Lightbulb, Target } from "lucide-react"

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-blue-900/10 relative overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-100 dark:bg-blue-800/20 rounded-full opacity-50 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-purple-100 dark:bg-purple-800/20 rounded-full opacity-50 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <Heart className="w-8 h-8 text-red-500 mr-3 animate-pulse" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t("about.title")}
              </span>
            </h2>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">{t("about.text")}</p>

            {/* Feature Icons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                <Code2 className="w-8 h-8 text-blue-500 mb-2" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Clean Code</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-2xl">
                <Lightbulb className="w-8 h-8 text-purple-500 mb-2" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Innovation</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl">
                <Target className="w-8 h-8 text-green-500 mb-2" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Goal-Oriented</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
