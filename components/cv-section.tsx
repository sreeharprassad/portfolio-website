"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { FileText, Download, Shield, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CVSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="cv" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Download CV</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get a comprehensive overview of my skills, experience, and qualifications. 
            Choose the version that best suits your needs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">General CV</h3>
              <p className="text-muted-foreground text-sm mb-6">
                A comprehensive overview of all my skills, projects, and experience across various domains.
              </p>
              <Button asChild className="gap-2 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="/cv/general-cv.pdf" download>
                  <Download className="w-4 h-4" />
                  Download General CV
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Specialized CV</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Focused on Cyber Security and Blockchain expertise, certifications, and specialized projects.
              </p>
              <Button asChild variant="outline" className="gap-2 w-full border-accent text-accent hover:bg-accent/10">
                <a href="/cv/specialized-cv.pdf" download>
                  <Download className="w-4 h-4" />
                  Download Specialized CV
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <FileText className="w-4 h-4" />
            PDFs are optimized for both print and digital viewing
          </p>
        </motion.div>
      </div>
    </section>
  )
}
