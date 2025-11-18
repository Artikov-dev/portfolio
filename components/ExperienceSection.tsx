"use client"

import { useState } from "react"
import { Calendar, MapPin, Building, Award, TrendingUp, Users, Briefcase, Star, Zap } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function ExperienceSection() {
  const { t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)

  const experiences = [
    {
      title: t("experience.job1.title"),
      company: t("experience.job1.company"),
      period: t("experience.job1.period"),
      location: "New York, NY",
      type: "Full-time",
      descriptions: [t("experience.job1.desc1"), t("experience.job1.desc2"), t("experience.job1.desc3")],
      achievements: [
        { label: "10,000+ foydalanuvchi", icon: Users, color: "text-blue-500" },
        { label: "40% tezlik oshishi", icon: TrendingUp, color: "text-green-500" },
        { label: "2 ta mentor", icon: Award, color: "text-purple-500" },
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
      color: "from-blue-500 via-purple-500 to-pink-500",
      bgGradient:
        "bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/10 dark:via-purple-900/10 dark:to-pink-900/10",
    },
    {
      title: t("experience.job2.title"),
      company: t("experience.job2.company"),
      period: t("experience.job2.period"),
      location: "San Francisco, CA",
      type: "Full-time",
      descriptions: [t("experience.job2.desc1"), t("experience.job2.desc2"), t("experience.job2.desc3")],
      achievements: [
        { label: "15+ mijoz", icon: Briefcase, color: "text-orange-500" },
        { label: "Pixel-perfect UI", icon: Star, color: "text-yellow-500" },
        { label: "50% tezroq yuklash", icon: Zap, color: "text-green-500" },
      ],
      technologies: ["Vue.js", "JavaScript", "SCSS", "Figma", "Git"],
      color: "from-green-500 via-teal-500 to-cyan-500",
      bgGradient:
        "bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50 dark:from-green-900/10 dark:via-teal-900/10 dark:to-cyan-900/10",
    },
  ]

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Creative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-blue-200 dark:bg-blue-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-50 animate-blob"></div>
        <div className="absolute bottom-1/4 -right-20 w-40 h-40 bg-purple-200 dark:bg-purple-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-pink-200 dark:bg-pink-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8 text-blue-500 mr-3 animate-bounce" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {t("experience.title")}
              </span>
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">Mening professional rivojlanish yo'lim</p>
        </div>

        <div className="relative">
          {/* Enhanced Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-lg"></div>

          {/* Experience Cards */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {/* Enhanced Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white dark:bg-gray-900 border-4 border-transparent rounded-full z-10 shadow-xl">
                  <div
                    className={`w-full h-full bg-gradient-to-r ${exp.color} rounded-full animate-pulse flex items-center justify-center`}
                  >
                    <Building className="w-3 h-3 text-white" />
                  </div>
                </div>

                {/* Enhanced Content Card */}
                <div
                  className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}
                >
                  <div
                    className={`group ${exp.bgGradient} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-white/50 dark:border-gray-700/50 backdrop-blur-sm ${
                      activeIndex === index ? "ring-2 ring-blue-500 dark:ring-blue-400 scale-105" : ""
                    }`}
                  >
                    {/* Enhanced Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center mb-3">
                          <div className={`p-3 rounded-xl bg-gradient-to-r ${exp.color} text-white mr-3 shadow-lg`}>
                            <Building className="w-5 h-5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="px-3 py-1 bg-white/80 dark:bg-gray-800/80 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-full shadow-md">
                              {exp.type}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                          {exp.title}
                        </h3>
                        <p className={`text-lg font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Enhanced Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center bg-white/60 dark:bg-gray-800/60 px-3 py-1 rounded-full">
                        <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                        <span className="font-medium">{exp.period}</span>
                      </div>
                      <div className="flex items-center bg-white/60 dark:bg-gray-800/60 px-3 py-1 rounded-full">
                        <MapPin className="w-4 h-4 mr-2 text-green-500" />
                        <span className="font-medium">{exp.location}</span>
                      </div>
                    </div>

                    {/* Enhanced Achievements */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      {exp.achievements.map((achievement, achIndex) => {
                        const IconComponent = achievement.icon
                        return (
                          <div
                            key={achIndex}
                            className="text-center p-4 bg-white/70 dark:bg-gray-800/70 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                          >
                            <div className={`${achievement.color} mb-2 flex justify-center`}>
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <p className="text-xs text-gray-700 dark:text-gray-300 font-bold">{achievement.label}</p>
                          </div>
                        )
                      })}
                    </div>

                    {/* Enhanced Descriptions */}
                    <ul className="space-y-3 mb-6">
                      {exp.descriptions.map((desc, descIndex) => (
                        <li key={descIndex} className="flex items-start group/item">
                          <div
                            className={`w-3 h-3 bg-gradient-to-r ${exp.color} rounded-full mt-2 mr-3 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300 shadow-md`}
                          ></div>
                          <span className="text-gray-700 dark:text-gray-300 group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors duration-300 leading-relaxed">
                            {desc}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Enhanced Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`px-4 py-2 bg-gradient-to-r ${exp.color} text-white text-xs font-bold rounded-full hover:scale-110 transition-all duration-300 cursor-default shadow-md hover:shadow-lg`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
