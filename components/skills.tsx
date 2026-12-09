"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Languages & Frontend",
    icon: "💻",
    skills: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "Python" },
      { name: "SQL" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Vue.js" },
      { name: "Redux Toolkit" },
      { name: "Tailwind CSS" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    title: "Backend, Auth & Databases",
    icon: "🗄️",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "JWT Authentication" },
      { name: "RBAC" },
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "Prisma ORM" },
      { name: "SQLite" },
    ],
  },
  {
    title: "Mobile & Desktop",
    icon: "📱",
    skills: [
      { name: "React Native" },
      { name: "Electron.js" },
      { name: "Offline-First Sync" },
      { name: "Responsive UI" },
    ],
  },
  {
    title: "DevOps, Cloud & Tools",
    icon: "🚀",
    skills: [
      { name: "Docker" },
      { name: "GitHub Actions (CI/CD)" },
      { name: "NGINX" },
      { name: "AWS" },
      { name: "Git" },
      { name: "Jest" },
      { name: "Agile/Scrum" },
    ],
  },
]

const proficiencies = [
  { label: "Frontend (React / Next.js / Vue.js)", value: 95 },
  { label: "Backend & REST APIs (Node / Express)", value: 90 },
  { label: "Databases & ORM (MongoDB / PostgreSQL / Prisma)", value: 88 },
  { label: "Mobile & Desktop (React Native / Electron.js)", value: 85 },
  { label: "DevOps & CI/CD (Docker / GitHub Actions / NGINX)", value: 82 },
]

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-12 md:py-16 relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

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
            My Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold"
          >
            Technical Skills
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-primary to-purple-600 rounded-full mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Card className="h-full border-primary/10 hover:border-primary/30 transition-colors duration-300 shadow-lg">
              <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-4">
                <CardTitle className="text-lg sm:text-xl">Technical Proficiency</CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-2 space-y-5">
                {proficiencies.map((item, idx) => (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{item.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        transition={{ duration: 0.9, delay: 0.2 + idx * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-primary to-purple-600 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6"
          >
            {skillCategories.map((category, index) => (
              <motion.div key={index} variants={itemVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
                <Card className="h-full border-primary/10 hover:border-primary/30 transition-colors duration-300 overflow-hidden shadow-md hover:shadow-lg relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                  <CardHeader className="p-4 sm:p-6 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl sm:text-2xl">{category.icon}</span>
                      <CardTitle className="text-lg sm:text-xl">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-2">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, idx) => (
                        <motion.div key={idx} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Badge
                            variant="secondary"
                            className="px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm bg-primary/5 hover:bg-primary/10 transition-colors shadow-sm"
                          >
                            {skill.name}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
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
