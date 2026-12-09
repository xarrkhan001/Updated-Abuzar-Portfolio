"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

const highlightedSkills = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Vue.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Prisma ORM",
  "Electron.js",
  "React Native",
  "Docker",
]

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 relative">
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full shadow-sm"
          >
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold"
          >
            Professional Summary
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-primary to-purple-600 rounded-full mx-auto"
          ></motion.div>
        </div>

        <div className="max-w-3xl mx-auto pt-4 md:pt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <Card className="glass-card hover:border-primary/40 transition-all duration-500 shadow-2xl hover:shadow-primary/5">
              <CardContent className="p-5 sm:p-8 md:p-10 space-y-5">
                <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                  <span className="text-primary font-semibold">Full Stack Developer</span> with 3+ years of experience building production web and desktop applications for healthcare, digital media, and AI legal-tech clients. Strong in{" "}
                  <span className="text-primary font-semibold">React.js, Node.js, Express.js, MongoDB (MERN), TypeScript, Next.js, Vue.js, PostgreSQL</span>, and REST APIs.
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                  Delivered an offline-first pharmacy management system live across <span className="text-foreground font-medium">13 retail pharmacies</span> and a result-broadcast platform serving <span className="text-foreground font-medium">1,000+ students and faculty</span>. Experienced with Docker, CI/CD, and JWT/RBAC security, including on-site work in Dubai, UAE. Currently based in <span className="text-primary font-semibold">Riyadh, Saudi Arabia (Valid Transferable Iqama)</span> and available immediately.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {highlightedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 sm:px-4 sm:py-1.5 bg-primary/5 border border-primary/10 text-primary rounded-lg text-xs sm:text-sm font-medium hover:bg-primary/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
