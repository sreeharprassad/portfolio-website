"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github, Shield, FolderCog } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Cypher DVPN",
    description: "A fully decentralized VPN system built from scratch using Go and WireGuard, eliminating the need for a central server. Implemented peer-to-peer discovery using Kademlia Distributed Hash Table (DHT) via libp2p, inspired by architectures like Tailscale and ZeroTier.",
    techStack: ["Go", "WireGuard", "libp2p", "Kademlia DHT", "JavaScript", "React", "Node.js"],
    icon: Shield,
    githubLink: "https://github.com/sreeharprassad/cypher-dvpn",
  },
  {
    title: "AI-Powered Directory Management System",
    description: "A real-time file monitoring and management system that automatically classifies and organizes files using both extension-based rules and machine learning-based document categorization for smarter file handling.",
    techStack: ["Python", "CustomTkinter", "File System Monitoring", "Machine Learning"],
    icon: FolderCog,
    githubLink: "https://github.com/sreeharprassad/ai-directory-manager",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <project.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
