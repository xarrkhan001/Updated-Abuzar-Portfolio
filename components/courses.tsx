"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Cloud, Container, GitBranch, Code2 } from "lucide-react"

const courses = [
  {
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Training",
    icon: Cloud,
  },
  {
    title: "Docker and Kubernetes Fundamentals",
    provider: "KodeKloud",
    icon: Container,
  },
  {
    title: "GitHub Actions: CI/CD Pipelines",
    provider: "LinkedIn Learning",
    icon: GitBranch,
  },
  {
    title: "Meta React & JavaScript",
    provider: "Coursera",
    icon: Code2,
  },
]

export default function Courses() {
  return (
    <section id="courses" className="py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="space-y-8 md:space-y-10"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full shadow-sm">
            <BookOpen className="h-3.5 w-3.5" />
            Continuous Learning
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Courses & Certifications</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-purple-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <Card className="h-full border-primary/10 hover:border-primary/30 transition-colors duration-300 shadow-md hover:shadow-lg flex flex-col justify-between">
                <CardHeader className="p-4 sm:p-5 pb-2">
                  <div className="p-2.5 w-fit rounded-lg bg-primary/10 mb-3">
                    <course.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-base leading-snug">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-5 pt-2">
                  <Badge variant="secondary" className="bg-primary/5 text-xs">
                    {course.provider}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
