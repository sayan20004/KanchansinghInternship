import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Journey = () => {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%'
        }
      })

      gsap.from(contentRef.current.children, {
        x: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%'
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image Section */}
          <div ref={imageRef} className="order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/personimage.png"
                alt="Kanchan Singh - Miss UP 2024"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Content Section */}
          <div ref={contentRef} className="order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 lg:mb-8">
              My Journey
            </h2>

            <div className="space-y-6 text-gray-700 text-base sm:text-lg leading-relaxed">
              <p>
                From walking the runway as Miss Uttar Pradesh 2024 to creating stunning makeup transformations, my journey has been about celebrating beauty in all its forms. What started as a passion for modeling evolved into a deep love for makeup artistry.
              </p>

              <p>
                With years of experience in the fashion industry and extensive training in professional makeup techniques, I bring a unique perspective that combines high-fashion aesthetics with personalized beauty solutions.
              </p>

              <p>
                Today, I'm not just creating looks – I'm building confidence, one face at a time. My upcoming makeup studio represents the next chapter in making professional beauty services accessible to everyone.
              </p>
            </div>

            {/* Achievement Badges */}
            <div className="grid grid-cols-3 gap-4 mt-8 lg:mt-10">
              <div className="bg-[#D4B896]/10 border border-[#D4B896]/30 rounded-xl px-4 py-5 text-center">
                <p className="text-[#D4B896] font-semibold text-sm sm:text-base">
                  Miss UP 2024
                </p>
              </div>
              <div className="bg-[#D4B896]/10 border border-[#D4B896]/30 rounded-xl px-4 py-5 text-center">
                <p className="text-[#D4B896] font-semibold text-sm sm:text-base">
                  500K+ Followers
                </p>
              </div>
              <div className="bg-[#D4B896]/10 border border-[#D4B896]/30 rounded-xl px-4 py-5 text-center">
                <p className="text-[#D4B896] font-semibold text-sm sm:text-base">
                  Certified Artist
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journey
