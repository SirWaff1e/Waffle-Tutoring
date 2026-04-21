import { Facebook, Twitter, Instagram, Youtube, Linkedin, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 relative">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">



            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/footer-logo.jpeg"
                    alt="Paperfolio X Logo"
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </div>
                <span className="text-lg md:text-xl font-bold">Sir Waffle</span>
              </div>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Contact me using the socials below.
              </p>
              <div className="flex gap-3">
                              
                <a
                  href="https://www.instagram.com/sirwaffle.tutor/" target="_blank"
                  className="w-10 h-10 bg-[#FF6B7A] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.tiktok.com/@sir._waffle?_r=1&_t=ZN-95iua6URE6Y" target="_blank"
                  className="w-10 h-10  flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Image
                  src="/images/tiktok.jpg"
                  alt="Tiktok Icon"
                  width={32}
                    height={32}/>
                </a>
            
              </div>
            </div>





            <div>
              <h3 className="font-bold mb-4">Contact us</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:waffle.tutoring@gmail.com" className="hover:text-white transition-colors">
                    waffle.tutoring@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+447878131815" className="hover:text-white transition-colors">
                    +447878131815
                  </a>
                </li>
              </ul>
            </div>
          </div>


        </div>
      </div>
    </footer>
  )
}
