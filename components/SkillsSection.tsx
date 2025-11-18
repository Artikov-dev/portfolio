"use client"

import { useState, useEffect } from "react"
import {
  Code,
  Database,
  Globe,
  Smartphone,
  Palette,
  GitBranch,
  Server,
  Monitor,
  Zap,
  Layers,
  Star,
  Sparkles,
} from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function SkillsSection() {
  const { t } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("skills")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: t("skills.frontend"),
      icon: <Monitor className="w-8 h-8" />,
      color: "from-blue-500 via-cyan-500 to-teal-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
      skills: [
        { name: "React", level: 95, icon: "⚛️", color: "bg-blue-500" },
        { name: "Next.js", level: 90, icon: "▲", color: "bg-black dark:bg-white" },
        { name: "TypeScript", level: 88, icon: "📘", color: "bg-blue-600" },
        { name: "Tailwind CSS", level: 92, icon: "🎨", color: "bg-cyan-500" },
        { name: "Vue.js", level: 80, icon: "💚", color: "bg-green-500" },
      ],
    },
    {
      title: t("skills.backend"),
      icon: <Server className="w-8 h-8" />,
      color: "from-green-500 via-emerald-500 to-teal-500",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢", color: "bg-green-600" },
        { name: "Python", level: 85, icon: "🐍", color: "bg-yellow-500" },
        { name: "PostgreSQL", level: 88, icon: "🐘", color: "bg-blue-700" },
        { name: "MongoDB", level: 82, icon: "🍃", color: "bg-green-700" },
        { name: "GraphQL", level: 78, icon: "📊", color: "bg-pink-500" },
      ],
    },
    {
      title: t("skills.tools"),
      icon: <Code className="w-8 h-8" />,
      color: "from-purple-500 via-pink-500 to-rose-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20",
      skills: [
        { name: "Git", level: 95, icon: "🔀", color: "bg-orange-500" },
        { name: "Docker", level: 80, icon: "🐳", color: "bg-blue-500" },
        { name: "AWS", level: 75, icon: "☁️", color: "bg-orange-400" },
        { name: "Figma", level: 85, icon: "🎯", color: "bg-purple-500" },
        { name: "Jest", level: 82, icon: "🧪", color: "bg-red-500" },
      ],
    },
  ]

  const techStack = [
    {
      name: "React",
      icon: <Globe className="w-8 h-8" />,
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      name: "Node.js",
      icon: <Server className="w-8 h-8" />,
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      name: "Database",
      icon: <Database className="w-8 h-8" />,
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      name: "Mobile",
      icon: <Smartphone className="w-8 h-8" />,
      color: "text-pink-500",
      bgColor: "bg-pink-100 dark:bg-pink-900/30",
    },
    {
      name: "Design",
      icon: <Palette className="w-8 h-8" />,
      color: "text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
    {
      name: "Git",
      icon: <GitBranch className="w-8 h-8" />,
      color: "text-red-500",
      bgColor: "bg-red-100 dark:bg-red-900/30",
    },
    {
      name: "Cloud",
      icon: <Zap className="w-8 h-8" />,
      color: "text-yellow-500",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
    },
    {
      name: "DevOps",
      icon: <Layers className="w-8 h-8" />,
      color: "text-indigo-500",
      bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
    },
  ]

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Creative Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-800 opacity-20 transform rotate-45 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200 dark:bg-purple-800 opacity-20 transform rotate-12 animate-bounce-slow"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-pink-200 dark:bg-pink-800 opacity-20 transform -rotate-45 animate-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 bg-yellow-200 dark:bg-yellow-800 opacity-20 transform rotate-90 animate-bounce-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-blue-500 mr-2 animate-pulse" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {t("skills.title")}
              </span>
            </h2>
            <Sparkles className="w-8 h-8 text-purple-500 ml-2 animate-pulse animation-delay-1000" />
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">Mening texnik ko'nikmalarim va tajribam</p>
        </div>

        {/* Floating Tech Icons with Creative Layout */}
        <div className="relative mb-16">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className={`group relative flex flex-col items-center p-6 ${tech.bgColor} rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-4 cursor-pointer ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onMouseEnter={() => setActiveCategory(index)}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>

                <div className={`${tech.color} group-hover:scale-125 transition-transform duration-300 relative z-10`}>
                  {tech.icon}
                </div>
                <span className="mt-3 text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 relative z-10">
                  {tech.name}
                </span>

                {/* Floating Stars */}
                {activeCategory === index && (
                  <>
                    <Star className="absolute -top-2 -right-2 w-4 h-4 text-yellow-400 animate-ping" />
                    <Star className="absolute -bottom-2 -left-2 w-3 h-3 text-blue-400 animate-ping animation-delay-500" />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`group relative ${category.bgColor} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 dark:border-gray-700 overflow-hidden ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${(index + 8) * 150}ms` }}
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>

              {/* Category Header */}
              <div className="flex items-center mb-8 relative z-10">
                <div
                  className={`p-4 rounded-2xl bg-gradient-to-r ${category.color} text-white mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Professional Level</p>
                </div>
              </div>

              {/* Skills List */}
              <div className="space-y-6 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group/skill">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div
                          className={`w-8 h-8 ${skill.color} rounded-lg flex items-center justify-center text-white text-xs font-bold mr-3 shadow-md`}
                        >
                          {skill.icon}
                        </div>
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300 group-hover/skill:text-blue-600 dark:group-hover/skill:text-blue-400 transition-colors duration-300">
                          {skill.name}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-bold mr-2">{skill.level}%</span>
                        <Star className="w-4 h-4 text-yellow-400" />
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
                      <div
                        className={`h-4 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out relative overflow-hidden`}
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${index * 200 + skillIndex * 100}ms`,
                        }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                          <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
