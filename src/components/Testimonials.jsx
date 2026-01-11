import { motion } from 'framer-motion'

const Testimonials = () => {
  const testimonials = [
    {
      rating: 5,
      text: "Kanchan transformed me into the most beautiful version of myself on my wedding day. Her attention to detail and understanding of what works for different face shapes is incredible.",
      name: "Priya Sharma",
      role: "Bride, Delhi",
      initial: "P"
    },
    {
      rating: 5,
      text: "Working with Kanchan for our fashion shoot was amazing. She understands lighting, camera angles, and creates looks that photograph beautifully. Highly professional!",
      name: "Arjun Malhotra",
      role: "Photographer, Mumbai",
      initial: "A"
    },
    {
      rating: 5,
      text: "Kanchan's makeup workshop was incredibly insightful. She shared professional techniques and tips that have elevated my own makeup game. Worth every penny!",
      name: "Sneha Gupta",
      role: "Aspiring MUA, Lucknow",
      initial: "S"
    }
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
            What Clients Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-[#D4B896]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 italic leading-relaxed mb-8 text-base">
                "{testimonial.text}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0 w-14 h-14 bg-[#D4B896] text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  {testimonial.initial}
                </div>

                {/* Name & Role */}
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
