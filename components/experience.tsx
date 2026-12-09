"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Briefcase, MapPin } from "lucide-react"

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Global Media Insight",
    industry: "Digital Media & Web Platforms",
    period: "Jul 2025 – Jun 2026",
    location: "Dubai Airport Free Zone, Dubai, UAE (On-site)",
    responsibilities: [
      "Built responsive, SEO-optimized web applications and client platforms using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Developed Node.js/Express REST APIs with MongoDB and Firebase for real-time data sync and user management.",
      "Created reusable UI component libraries from Figma designs, improving frontend delivery speed by 35%.",
      "Set up CI/CD and cloud deployments for zero-downtime releases with sub-200ms API latency.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "CodeBrill",
    industry: "AI & Legal Tech",
    period: "Aug 2024 – Mar 2025",
    location: "Lahore, Pakistan",
    responsibilities: [
      "Led frontend of an AI-powered Legal Document Management System using TypeScript, React.js, Next.js, and Tailwind CSS.",
      "Built Node.js services and REST APIs with AI document-processing workflows, JWT authentication, and RBAC.",
      "Containerized services with Docker and automated deployments via GitHub Actions; zero critical post-release defects.",
    ],
  },
  {
    title: "MERN Stack Developer",
    company: "Tech Emulsion",
    industry: "Software Development Agency",
    period: "Jul 2023 – Jul 2024",
    location: "Peshawar, Pakistan",
    responsibilities: [
      "Delivered 5+ full-stack MERN applications in TypeScript, from schema design to cloud deployment.",
      "Designed indexed MongoDB schemas and reusable React components, reducing project delivery time by 30%.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "Tech Pioneer",
    industry: "Software Development",
    period: "Jan 2023 – Jun 2023",
    location: "Peshawar, Pakistan",
    responsibilities: [
      "Built modular React.js components adopted into client-facing production codebases.",
    ],
  },
]

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="experience" className="py-12 md:py-16 relative">
      <div className="absolute top-40 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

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
            Work History
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold"
          >
            Work Experience
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-primary to-purple-600 rounded-full mx-auto"
          ></motion.div>
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5 md:space-y-6"
          >
            {experiences.map((exp, index) => (
              <motion.div key={index} variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
                <Card className="border-primary/10 hover:border-primary/30 transition-colors duration-300 shadow-md hover:shadow-lg">
                  <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="p-2.5 sm:p-3 rounded-full bg-gradient-to-br from-primary to-purple-600 shadow-md shrink-0 mt-0.5">
                        <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      <div className="space-y-1 min-w-0 flex-1">
                        <Badge variant="outline" className="mb-1 bg-primary/5 text-primary border-primary/20 shadow-sm text-xs">
                          {exp.period}
                        </Badge>
                        <CardTitle className="text-lg sm:text-xl leading-snug">{exp.title}</CardTitle>
                        <p className="text-base sm:text-lg font-medium text-primary">{exp.company}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground italic">{exp.industry}</p>
                        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground pt-0.5">
                          <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-2 sm:pt-3">
                    <ul className="space-y-2.5 text-sm sm:text-base">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
