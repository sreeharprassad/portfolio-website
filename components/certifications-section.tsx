"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Award, ExternalLink, X, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const certifications = [
  {
    title: "RHCSA Summer Training: Mastering Linux System Administration",
    organization: "Lovely Professional University",
    date: "June 10 - July 18, 2025",
    description: "Comprehensive training in Red Hat Enterprise Linux system administration with hands-on practical experience.",
    badge: "/certificates/rhcsa-badge.png",
    certificate: "/certificates/rhcsa.pdf",
    grade: "Grade A",
  },
  {
    title: "Responsive Web Design Developer Certification",
    organization: "freeCodeCamp",
    date: "November 30, 2023",
    description: "Approximately 300 hours of coursework covering HTML, CSS, Flexbox, Grid, and responsive design principles.",
    certificate: "/certificates/responsive-web.pdf",
    verifyLink: "https://www.freecodecamp.org/certification/sreehar_prassad/responsive-web-design",
  },
]

const certificates = [
  { title: "GIT Going Fast", file: "/certificates/cert1-git-going-fast.pdf" },
  { title: "Introduction to Cyber Security", file: "/certificates/cert2-intro-cyber-security.pdf" },
  { title: "Soft Skills Training", file: "/certificates/cert3-soft-skills.pdf" },
  { title: "TryHackMe Pre Security", file: "/certificates/cert4-thm-pre-security.pdf" },
  { title: "Red Hat System Administration I", file: "/certificates/cert5-red-hat-admin.pdf" },
  { title: "Mastering in C", file: "/certificates/cert6-mastering-c.pdf" },
  { title: "Hackathon Certificate", file: "/certificates/cert7-hackathon.pdf" },
  { title: "Quick Heal Digital Forensic Investigator ", file: "/certificates/cert8-sreehar.pdf" },
  { title: "Python (Basic) - HackerRank", file: "/certificates/cert9-python-hackerrank.pdf" },
  { title: "Marketing Psychology", file: "/certificates/cert10-marketing-psychology.pdf" },
  { title: "The Science of Well-Being", file: "/certificates/cert11-science-wellbeing.pdf" },
  { title: "PEPER Environmental Project", file: "/certificates/cert12-peper.jpg", isImage: true },
  { title: "C Programming Certificate", file: "/certificates/cert13-c-programming.pdf" },
]

export function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCert, setSelectedCert] = useState<typeof certificates[0] | null>(null)

  return (
    <section id="certifications" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Certificates & Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Featured Certifications */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl font-semibold text-foreground mb-8 flex items-center gap-3"
          >
            <Award className="w-6 h-6 text-primary" />
            Professional Certifications
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group p-6 rounded-xl bg-card border-2 border-primary/20 hover:border-primary/50 transition-all shadow-lg shadow-primary/5"
              >
                <div className="flex gap-4">
                  {cert.badge && (
                    <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-background">
                      <Image
                        src={cert.badge}
                        alt={cert.title}
                        width={80}
                        height={80}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-foreground mb-1">{cert.title}</h4>
                    <p className="text-sm text-primary mb-1">{cert.organization}</p>
                    <p className="text-xs text-muted-foreground mb-2">{cert.date}</p>
                    {cert.grade && (
                      <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-medium">
                        {cert.grade}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mt-4 mb-4">{cert.description}</p>
                <div className="flex gap-3">
                  <Button asChild variant="outline" size="sm" className="gap-2">
                    <a href={cert.certificate} target="_blank" rel="noopener noreferrer">
                      <FileText className="w-4 h-4" />
                      View Certificate
                    </a>
                  </Button>
                  {cert.verifyLink && (
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <a href={cert.verifyLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Verify
                      </a>
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certificates Gallery */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl font-semibold text-foreground mb-8 flex items-center gap-3"
          >
            <FileText className="w-6 h-6 text-primary" />
            Certificates Gallery
          </motion.h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {certificates.map((cert, index) => (
              <motion.button
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                onClick={() => setSelectedCert(cert)}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-primary/50 group-hover:text-primary group-hover:scale-110 transition-all" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-background/90 to-transparent">
                  <p className="text-xs text-foreground font-medium truncate">{cert.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-xl border border-border shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h4 className="text-lg font-semibold text-foreground">{selectedCert.title}</h4>
                  <div className="flex items-center gap-2">
                    <Button asChild variant="outline" size="sm" className="gap-2">
                      <a href={selectedCert.file} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Open
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedCert(null)}
                      className="w-8 h-8 p-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-4 h-[70vh] overflow-auto">
                  {selectedCert.isImage ? (
                    <Image
                      src={selectedCert.file}
                      alt={selectedCert.title}
                      width={800}
                      height={600}
                      className="w-full h-auto rounded-lg"
                    />
                  ) : (
                    <iframe
                      src={selectedCert.file}
                      className="w-full h-full rounded-lg"
                      title={selectedCert.title}
                    />
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
