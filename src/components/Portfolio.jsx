import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const headerRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%'
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const portfolioItems = [
    { id: 1, image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80', category: 'bridal', alt: 'Bridal Makeup' },
    { id: 2, image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80', category: 'editorial', alt: 'Editorial Makeup' },
    { id: 3, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80', category: 'editorial', alt: 'Editorial Makeup' },
    { id: 4, image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', category: 'bridal', alt: 'Bridal Makeup' },
    { id: 5, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80', category: 'fashion', alt: 'Fashion Makeup' },
    { id: 6, image: 'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?w=800&q=80', category: 'fashion', alt: 'Fashion Makeup' },
    { id: 7, image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80', category: 'bridal', alt: 'Bridal Makeup' },
    { id: 8, image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&q=80', category: 'editorial', alt: 'Editorial Makeup' },
    { id: 9, image: 'https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=800&q=80', category: 'fashion', alt: 'Fashion Makeup' },
  ]

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'editorial', label: 'Editorial' },
  ]

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter)

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
            Portfolio
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 sm:mb-12">
            Explore my work across different styles and occasions
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all ${
                  activeFilter === category.id
                    ? 'bg-[#D4B896] text-white shadow-md'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#D4B896] hover:text-[#D4B896]'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[4/3]"
              >
              <motion.img
                src={item.image}
                alt={item.alt}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-lg font-semibold">{item.alt}</p>
                </div>
              </div>
            </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        
      </div>
    </section>
  )
}

export default Portfolio
