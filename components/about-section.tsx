"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Brain, Rocket, BookOpen } from "lucide-react"

const highlights = [
  {
    icon: Brain,
    title: "Problem Solver",
    description: "Strong analytical mindset with a passion for solving complex security challenges."
  },
  {
    icon: Rocket,
    title: "Hands-on Experience",
    description: "Practical project experience in penetration testing, cloud security, and blockchain."
  },
  {
    icon: BookOpen,
    title: "Continuous Learner",
    description: "Always staying updated with the latest security trends and emerging technologies."
  }
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A passionate B.Tech Computer Science student specializing in{" "}
              <span className="text-primary font-medium">Cyber Security</span> and{" "}
              <span className="text-accent font-medium">Blockchain</span> technologies.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I am deeply interested in ethical hacking, cloud security, penetration testing, 
              and decentralized systems. My goal is to build secure digital infrastructure 
              and contribute to making the internet a safer place.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With a strong foundation in programming and networking, I am constantly 
              exploring new security vulnerabilities and developing solutions to protect 
              against cyber threats.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
