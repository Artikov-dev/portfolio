"use client"

import { useState } from "react"
import { Calendar, User, ArrowRight, BookOpen, Tag, Eye, Heart } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"
import Image from "next/image"

export default function BlogSection() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState("all")

  const blogPosts = [
    {
      id: 1,
      title: "React 18 ning Yangi Xususiyatlari",
      excerpt: "React 18 da kelgan eng muhim yangiliklar va ulardan qanday foydalanish haqida batafsil ma'lumot.",
      content: "React 18 da concurrent features, automatic batching va boshqa ko'plab yangiliklar...",
      author: "Alex Johnson",
      date: "2024-01-15",
      readTime: "5 min",
      category: "React",
      tags: ["React", "JavaScript", "Frontend"],
      image: "/placeholder.svg?height=200&width=300",
      views: 1250,
      likes: 89,
      featured: true,
    },
    {
      id: 2,
      title: "Next.js 14 Performance Optimizatsiya",
      excerpt: "Next.js ilovalarini tezlashtirish uchun eng yaxshi usullar va amaliy maslahatlar.",
      content: "Next.js 14 da performance optimizatsiya qilish uchun...",
      author: "Alex Johnson",
      date: "2024-01-10",
      readTime: "7 min",
      category: "Next.js",
      tags: ["Next.js", "Performance", "Optimization"],
      image: "/placeholder.svg?height=200&width=300",
      views: 980,
      likes: 67,
      featured: false,
    },
    {
      id: 3,
      title: "TypeScript Best Practices 2024",
      excerpt: "TypeScript bilan ishlashda bilishingiz kerak bo'lgan eng muhim qoidalar va usullar.",
      content: "TypeScript da clean code yozish uchun...",
      author: "Alex Johnson",
      date: "2024-01-05",
      readTime: "6 min",
      category: "TypeScript",
      tags: ["TypeScript", "Best Practices", "Clean Code"],
      image: "/placeholder.svg?height=200&width=300",
      views: 1450,
      likes: 102,
      featured: true,
    },
  ]

  const categories = ["all", "React", "Next.js", "TypeScript", "JavaScript"]

  const filteredPosts =
    activeCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory)

  return (
    <section id="blog" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%239C92AC' fillOpacity='0.4'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-blue-500 mr-3 animate-pulse" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Blog & Maqolalar
              </span>
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">Dasturlash va texnologiya haqida foydali maqolalar</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {category === "all" ? "Barchasi" : category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <article
              key={post.id}
              className={`group bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 ${
                post.featured ? "ring-2 ring-blue-500/20" : ""
              }`}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Featured Badge */}
                {post.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full">
                    ⭐ Featured
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full">
                  {post.category}
                </div>

                {/* Stats Overlay */}
                <div className="absolute bottom-4 left-4 flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center text-white text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    {post.views}
                  </div>
                  <div className="flex items-center text-white text-sm">
                    <Heart className="w-4 h-4 mr-1" />
                    {post.likes}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <User className="w-4 h-4 mr-1" />
                  <span className="mr-4">{post.author}</span>
                  <Calendar className="w-4 h-4 mr-1" />
                  <span className="mr-4">{new Date(post.date).toLocaleDateString("uz-UZ")}</span>
                  <span className="text-blue-500 font-medium">{post.readTime} o'qish</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed">{post.excerpt}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300 group/btn">
                  Batafsil o'qish
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-900 dark:text-white font-bold rounded-xl hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Ko'proq maqolalar
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
