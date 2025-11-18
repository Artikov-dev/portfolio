"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Github, Linkedin, Instagram, MessageCircle, Code, Twitter, ArrowUp, Heart } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Footer() {
  const { t } = useLanguage()
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitStatus("success")
      setEmail("")
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus("idle"), 3000)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const socialLinks = [
    { name: "GitHub", icon: Github, url: "https://github.com/rozimuhammad", color: "hover:text-gray-400" },
    { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/rozimuhammad", color: "hover:text-blue-400" },
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/rozimuhammad", color: "hover:text-pink-400" },
    { name: "Telegram", icon: MessageCircle, url: "https://t.me/rozimuhammad", color: "hover:text-blue-500" },
    {
      name: "Stack Overflow",
      icon: Code,
      url: "https://stackoverflow.com/users/rozimuhammad",
      color: "hover:text-orange-400",
    },
    { name: "Twitter", icon: Twitter, url: "https://twitter.com/rozimuhammad", color: "hover:text-sky-400" },
  ]

  const quickLinks = [
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.skills"), href: "#skills" },
    { name: t("nav.projects"), href: "#projects" },
    { name: "Blog", href: "#blog" },
    { name: t("nav.experience"), href: "#experience" },
    { name: t("nav.contact"), href: "#contact" },
  ]

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-4">
              Rozimuhammad
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Full-Stack Developer specializing in modern web technologies. Creating innovative digital solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.slice(0, 4).map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 transition-all duration-300 transform hover:scale-110 ${social.color}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {["Web Development", "Mobile Apps", "UI/UX Design", "Consulting", "Code Review", "Technical Writing"].map(
                (service) => (
                  <li key={service} className="text-gray-400">
                    {service}
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Stay updated with my latest projects and insights.</p>

            {/* Newsletter Form - Matching Hero Design */}
            <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 shadow-2xl">
              <div className="mb-3">
                <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-lg">
                  Newsletter
                </span>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email manzilingiz"
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                </button>
              </form>

              {submitStatus === "success" && (
                <div className="text-green-400 text-xs mt-2">✅ Successfully subscribed!</div>
              )}

              {submitStatus === "error" && (
                <div className="text-red-400 text-xs mt-2">❌ Something went wrong. Please try again.</div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">© 2024 Rozimuhammad. All rights reserved.</p>
              <Heart className="w-4 h-4 text-red-400 mx-2 animate-pulse" />
              <span className="text-gray-400 text-sm">Made with love</span>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center px-4 py-2 bg-slate-800 border border-slate-700 text-gray-400 rounded-lg hover:text-white hover:border-slate-600 transition-all duration-300 transform hover:scale-105"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              <span className="text-sm">Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
