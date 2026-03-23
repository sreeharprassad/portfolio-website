"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Code, Terminal, Globe, GitBranch, Server, Shield, 
  Cloud, Link, MessageSquare, Users, Lightbulb, Clock,
  Zap, Brain, Database
} from "lucide-react"

// Custom Python icon component using the official Python logo colors
const PythonIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.053 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85c.578 0 1.046.472 1.046 1.055 0 .583-.468 1.056-1.046 1.056-.579 0-1.047-.473-1.047-1.056 0-.583.468-1.055 1.047-1.055z" fill="#3776AB"/>
    <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121s3.9.445 3.9-5.735c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.053-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85c-.578 0-1.046-.472-1.046-1.055 0-.583.468-1.056 1.046-1.056.579 0 1.047.473 1.047 1.056 0 .583-.468 1.055-1.047 1.055z" fill="#FFD43B"/>
  </svg>
)

const technicalSkills = [
  { name: "Python", icon: PythonIcon },
  { name: "C / C++", icon: Code },
  { name: "HTML & CSS", icon: Globe },
  { name: "Node.js", icon: Server },
  { name: "MySQL", icon: Database },
  { name: "Git & GitHub", icon: GitBranch },
  { name: "Linux", icon: Terminal },
  { name: "Networking", icon: Globe },
  { name: "Cyber Security Tools", icon: Shield },
  { name: "Blockchain Basics", icon: Link },
  { name: "AWS / Cloud", icon: Cloud },
]

const securityTools = [
  "Burp Suite",
  "Nmap",
  "Wireshark",
  "Metasploit",
]

const softSkills = [
  { name: "Problem Solving", icon: Lightbulb },
  { name: "Critical Thinking", icon: Brain },
  { name: "Communication", icon: MessageSquare },
  { name: "Team Collaboration", icon: Users },
  { name: "Adaptability", icon: Zap },
  { name: "Time Management", icon: Clock },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">Technical Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {technicalSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="group p-4 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-default"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <skill.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground text-center">{skill.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">Security Tools</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {securityTools.map((tool, index) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">Soft Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                className="p-4 rounded-xl bg-card border border-border hover:border-accent/50 transition-colors text-center"
              >
                <skill.icon className="w-8 h-8 text-accent mx-auto mb-2" />
                <span className="text-sm font-medium text-foreground">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
