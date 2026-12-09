"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, Award, MapPin } from "lucide-react"

const certifications = [
  {
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Training",
  },
  {
    title: "Docker and Kubernetes Fundamentals",
    provider: "KodeKloud",
  },
  {
    title: "GitHub Actions: CI/CD Pipelines",
    provider: "LinkedIn Learning",
  },
  {
    title: "Meta React & JavaScript",
    provider: "Coursera",
  },
]

export default function Education() {
  return (
    <section id="education" className="py-12 md:py-16 relative overflow-x-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="space-y-8 md:space-y-10"
      >
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full shadow-sm"
          >
            Academic Background
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold"
          >
            Education & Certifications
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-primary to-purple-600 rounded-full mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="border-primary/10 hover:border-primary/30 transition-colors duration-300 h-full shadow-lg">
              <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 rounded-full bg-gradient-to-br from-primary to-purple-600 shadow-md shrink-0">
                    <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <CardTitle className="text-xl sm:text-2xl leading-snug">
                      Bachelor of Science in Software Engineering (BSSE)
                    </CardTitle>
                    <p className="text-base sm:text-lg font-medium text-primary">
                      Islamia College University
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className="text-xs sm:text-sm text-muted-foreground">Peshawar, Pakistan</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className="text-xs sm:text-sm text-muted-foreground">2020 – 2024</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-2 sm:pt-3">
                <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                  Completed a comprehensive 4-year undergraduate degree in Software Engineering covering software architecture, full-stack web engineering, database management systems, and agile software delivery.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-primary/5 shadow-sm text-xs">
                    Software Engineering
                  </Badge>
                  <Badge variant="secondary" className="bg-primary/5 shadow-sm text-xs">
                    Web Engineering
                  </Badge>
                  <Badge variant="secondary" className="bg-primary/5 shadow-sm text-xs">
                    Database Systems
                  </Badge>
                  <Badge variant="secondary" className="bg-primary/5 shadow-sm text-xs">
                    Data Structures & Algorithms
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="border-primary/10 hover:border-primary/30 transition-colors duration-300 h-full shadow-lg">
              <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 rounded-full bg-gradient-to-br from-primary to-purple-600 shadow-md shrink-0">
                    <Award className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl sm:text-2xl">Certifications & Training</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-2 sm:pt-3">
                <div className="grid grid-cols-1 gap-3">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -2 }}
                      className="p-3 sm:p-3.5 rounded-lg border border-primary/10 bg-primary/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <h3 className="font-semibold text-sm sm:text-base leading-snug">{cert.title}</h3>
                      <Badge variant="secondary" className="w-fit shrink-0 text-xs">
                        {cert.provider}
                      </Badge>
                    </motion.div>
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
