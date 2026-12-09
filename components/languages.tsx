"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Languages as LanguagesIcon } from "lucide-react"

const languages = [
  {
    name: "English",
    level: "Professional Working Proficiency",
    proficiency: 90,
  },
  {
    name: "Urdu",
    level: "Native",
    proficiency: 100,
  },
  {
    name: "Pashto",
    level: "Native",
    proficiency: 100,
  },
  {
    name: "Arabic",
    level: "Basic",
    proficiency: 40,
  },
]

export default function Languages() {
  return (
    <section id="languages" className="py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="space-y-8 md:space-y-10 max-w-4xl mx-auto"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full shadow-sm">
            <LanguagesIcon className="h-3.5 w-3.5" />
            Communication
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Languages</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-purple-600 rounded-full mx-auto"></div>
        </div>

        <Card className="border-primary/10 hover:border-primary/30 transition-colors duration-300 shadow-lg">
          <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl">Language Proficiency</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-2 space-y-5">
            {languages.map((language, index) => (
              <div key={index} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium text-sm sm:text-base">{language.name}</span>
                  <span className="text-xs sm:text-sm text-muted-foreground">{language.level}</span>
                </div>
                <Progress value={language.proficiency} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
