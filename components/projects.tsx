"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Code2, ArrowRight, Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

const projects = [
  {
    title: "Sehatkor: Healthcare & Telemedicine Platform",
    description:
      "Live healthcare marketplace (sehatkor.pk) connecting patients with doctors, labs, and pharmacies; featuring real-time WebSocket chat, JWT auth, granular RBAC, and appointment scheduling.",
    tags: ["Healthcare", "TypeScript", "React.js", "Node.js", "MongoDB", "WebSocket", "Redux Toolkit", "Docker", "NGINX"],
    image: "/images/projects.jpg",
    liveLink: "https://sehatkor.pk/",
  },
  {
    title: "Medicore PMS: Enterprise Desktop Pharmacy Management System",
    description:
      "Offline-first desktop POS live across 13 retail pharmacies, automating billing, batch inventory, and financial reports, with hybrid SQLite-to-PostgreSQL cloud sync.",
    tags: ["Desktop POS", "Electron.js", "React.js", "TypeScript", "Node.js", "PostgreSQL", "SQLite", "Docker"],
    image: "/images/pms-thumbnail.png",
    video: "/abu.mp4",
  },
  {
    title: "KCD Notify: Institutional Administration & Broadcast System",
    description:
      "Cut result distribution from days to seconds for 1,000+ students and faculty via an automated Email/WhatsApp Business API broadcast engine and RBAC admin dashboard.",
    tags: ["Broadcast System", "TypeScript", "React.js", "Node.js", "Express.js", "MongoDB", "WhatsApp API", "GitHub Actions"],
    image: "/images/projects6.webp",
    liveLink: "https://kcd-notify-5jq3.vercel.app/login",
  },
  {
    title: "Legal Assistant",
    description:
      "AI-powered Legal Document Management platform that generates and edits Word and PDF legal documents. Led frontend engineering under CodeBrill with TypeScript, React.js, Next.js, and Tailwind CSS.",
    tags: ["AI LegalTech", "TypeScript", "Next.js", "React.js", "Tailwind CSS", "PDF/Word"],
    image: "/images/projects3.webp",
    liveLink: "https://app.legalassistant.au/",
  },
  {
    title: "PodBCN",
    description:
      "Full-stack social link hub platform where creators and teams manage accounts and share multiple social media profiles through a single customizable page.",
    tags: ["SaaS", "React.js", "Next.js", "TypeScript", "UI/UX"],
    image: "/images/projects1.webp",
    liveLink: "https://podbcn.techemulsion.com/",
  },
  {
    title: "Rains E-commerce",
    description:
      "Modern e-commerce storefront featuring waterproof outerwear and accessories, engineered for responsive high-conversion shopping experiences across devices.",
    tags: ["E-commerce", "React.js", "Frontend", "Responsive UI"],
    image: "/images/projects2.webp",
    liveLink: "https://www.rains.com/",
  },
  {
    title: "Hospital Management System",
    description:
      "Comprehensive hospital management system with patient registration, appointment scheduling, medical records, staff management, billing, and real-time analytics.",
    tags: ["Healthcare", "Next.js", "React.js", "Full Stack"],
    image: "/images/projects5.webp",
    liveLink: "https://hospital-management-wheat-iota.vercel.app/",
  },
  {
    title: "Dukaan E-commerce",
    description:
      "Modern full-stack e-commerce platform built with Next.js featuring product catalog, shopping cart, authentication, order management, and admin dashboard.",
    tags: ["E-commerce", "Next.js", "Full Stack", "Admin Dashboard"],
    image: "/images/projects5.jpg",
    liveLink: "https://dukaan-henna.vercel.app/",
  },
]

export default function Projects() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [selectedTitle, setSelectedTitle] = useState("")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="projects" className="py-12 md:py-16 relative overflow-x-hidden">
      <div className="absolute top-40 right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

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
            My Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold"
          >
            Key Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-primary to-sky-400 rounded-full mx-auto"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto"
          >
            Production web platforms, offline-first desktop POS systems, and enterprise applications built across healthcare, legal-tech, and commerce.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <Card className="glass-card h-full flex flex-col overflow-hidden hover:border-primary/40 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-primary/10">
                <div
                  className={`relative overflow-hidden h-44 sm:h-48 ${project.video ? "cursor-pointer" : ""}`}
                  onClick={() => {
                    if (project.video) {
                      setSelectedVideo(project.video)
                      setSelectedTitle(project.title)
                    }
                  }}
                >
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>

                  {project.video && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 bg-primary/20 backdrop-blur-[1px]">
                      <div className="bg-white/25 p-3 sm:p-4 rounded-full border border-white/40 shadow-2xl backdrop-blur-md">
                        <Play className="h-6 w-6 sm:h-8 sm:w-8 text-white fill-white" />
                      </div>
                    </div>
                  )}

                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-background/85 backdrop-blur-sm shadow-sm text-xs">
                      <Code2 className="h-3 w-3 mr-1" /> {project.tags[0]}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-3">
                  <CardTitle className="group-hover:text-primary transition-colors duration-300 text-lg sm:text-xl leading-snug">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.slice(1).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="bg-primary/5 shadow-sm text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow p-4 sm:p-6 pt-1 sm:pt-2">
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{project.description}</p>
                </CardContent>
                <CardFooter className="flex gap-2 border-t p-4 mt-auto">
                  {project.liveLink ? (
                    <Button
                      variant="default"
                      size="sm"
                      asChild
                      className="w-full bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-700 transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" /> Live Demo
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      size="sm"
                      className="w-full bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-700 transition-all duration-300 shadow-sm hover:shadow-md"
                      onClick={() => {
                        setSelectedVideo(project.video!)
                        setSelectedTitle(project.title)
                      }}
                    >
                      <Play className="h-4 w-4 mr-2 fill-current" /> Watch Video Demo
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button asChild variant="outline" className="mt-4 group shadow-sm hover:shadow-md">
            <a href="https://github.com/xarrkhan001" target="_blank" rel="noopener noreferrer">
              View More on GitHub
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>

        {/* Video Dialog */}
        <Dialog open={!!selectedVideo} onOpenChange={(open) => !open && setSelectedVideo(null)}>
          <DialogContent className="w-[95vw] max-w-3xl p-0 overflow-hidden bg-black border-none ring-offset-0 focus:ring-0 rounded-xl">
            <DialogHeader className="flex flex-row items-center justify-between px-4 py-3 bg-zinc-900 border-b border-white/10">
              <DialogTitle className="text-sm sm:text-base font-semibold text-white pr-6 truncate">
                {selectedTitle}
              </DialogTitle>
              <DialogDescription className="sr-only">Video demo for {selectedTitle}</DialogDescription>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close video dialog"
                className="text-white hover:bg-white/20 transition-colors rounded-full h-8 w-8 shrink-0"
                onClick={() => setSelectedVideo(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogHeader>
            <div className="relative aspect-video w-full bg-black">
              {selectedVideo && (
                <video
                  src={selectedVideo}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>
    </section>
  )
}
