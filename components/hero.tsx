"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone, Download, Globe, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Hero() {
  return (
    <section id="home" className="py-6 sm:py-10 md:py-12 relative overflow-x-clip">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-0 -left-4 w-64 h-64 md:w-72 md:h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 -right-4 w-72 h-72 md:w-96 md:h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse-glow -z-10 pointer-events-none" style={{ animationDelay: "2s" }}></div>

      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center md:items-start md:text-left space-y-5 pt-1"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-2 w-full"
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs sm:text-sm font-medium bg-primary/10 text-primary rounded-full shadow-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                Available Immediately • Valid Transferable Iqama
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400 leading-tight"
              >
                Abuzar Waris Khan
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-lg sm:text-2xl md:text-3xl text-muted-foreground font-medium"
              >
                Full Stack Developer | Software Engineer
              </motion.h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Full Stack Developer with 3+ years of experience building production web and desktop applications for healthcare, digital media, and AI legal-tech clients—including on-site work in Dubai, UAE.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto group bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <Link href="#contact">
                  Contact Me <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto group border-primary/20 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <a href="/ab-cv01.pdf" download="Abuzar_Waris_Khan_CV.pdf">
                  <Download className="mr-2 h-4 w-4 group-hover:translate-y-1 transition-transform" /> Download CV
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-1 w-full"
            >
              <div className="flex items-center text-xs sm:text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full shadow-sm max-w-full">
                <MapPin className="h-4 w-4 mr-1.5 text-primary shrink-0" />
                <span className="truncate">Riyadh, Saudi Arabia (Iqama)</span>
              </div>
              <a
                href="mailto:abuzarktk123@gmail.com"
                className="flex items-center text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors bg-muted/50 px-3 py-1.5 rounded-full shadow-sm hover:shadow-md max-w-full"
              >
                <Mail className="h-4 w-4 mr-1.5 text-primary shrink-0" />
                <span className="truncate">abuzarktk123@gmail.com</span>
              </a>
              <a
                href="tel:+966506822620"
                className="flex items-center text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors bg-muted/50 px-3 py-1.5 rounded-full shadow-sm hover:shadow-md max-w-full"
              >
                <Phone className="h-4 w-4 mr-1.5 text-primary shrink-0" />
                <span>+966 50 682 2620 (WhatsApp)</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex justify-center md:justify-start gap-3 pt-1"
            >
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com/xarrkhan001"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-full bg-muted hover:bg-primary/10 transition-colors shadow-sm hover:shadow-md"
              >
                <Github className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                href="https://www.linkedin.com/in/abuzar-04529030a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-full bg-muted hover:bg-primary/10 transition-colors shadow-sm hover:shadow-md"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href="https://abuzar-portfolio-lat.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Portfolio"
                className="p-2.5 rounded-full bg-muted hover:bg-primary/10 transition-colors shadow-sm hover:shadow-md"
              >
                <Globe className="h-5 w-5" />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex justify-center py-6 md:py-0"
          >
            <div className="relative px-4 sm:px-8 md:px-10">
              {/* Solid Gradient Border using box-shadow */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3, ease: "easeInOut" }}
                className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl p-1"
                style={{
                  marginTop: "8px",
                  backgroundImage: "linear-gradient(45deg, #6366f1, #0ea5e9, #4f46e5, #6366f1)",
                  backgroundSize: "300% 300%",
                  animation: "gradient-shift 3s ease-in-out infinite",
                  boxShadow: "0 0 20px rgba(99, 102, 241, 0.4), inset 0 0 20px rgba(99, 102, 241, 0.1)",
                }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-background relative">
                  <Image
                    src="/abuzar-suit.jpg"
                    alt="Abuzar Waris Khan"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center 10%", transform: "scale(1.1)" }}
                    priority
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -top-3 left-6 sm:left-[12%] bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">React</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute top-[22%] -left-1 sm:-left-4 md:-left-6 bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">Next.js</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="absolute top-[68%] -left-1 sm:-left-4 md:-left-6 bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-green-500 to-emerald-400 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">Vue.js</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.5 }}
                className="absolute -top-3 right-6 sm:right-[10%] bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">Electron.js</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.5 }}
                className="absolute top-[22%] -right-1 sm:-right-4 md:-right-6 bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-green-600 to-green-400 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">Node.js</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
                className="absolute top-[55%] -right-2 sm:-right-6 md:-right-8 bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">TypeScript</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 2.2, duration: 0.5 }}
                className="absolute top-[84%] right-2 sm:right-0 bg-background rounded-full p-1 sm:p-1.5 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-sky-600 to-blue-500 rounded-full px-2.5 py-1 sm:p-2 shadow-md">
                  <span className="text-white font-bold text-[10px] sm:text-xs">Docker</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 2.4, duration: 0.5 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-background rounded-full p-1.5 sm:p-2 shadow-lg z-10"
              >
                <div className="bg-gradient-to-r from-indigo-600 to-primary rounded-full px-3 py-1.5 sm:p-3 shadow-md">
                  <code className="text-white font-bold text-xs sm:text-sm">{"<coder/>"}</code>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-8 hidden md:flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
            className="w-6 h-10 border-2 border-primary rounded-full flex justify-center p-1 shadow-md"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
              className="w-1 h-1 bg-primary rounded-full"
            ></motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
