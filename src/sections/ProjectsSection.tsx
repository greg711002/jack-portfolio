import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'

interface Project {
  number: string
  category: string
  title: string
  col1: [string, string]
  col2: string
}

const projects: Project[] = [
  {
    number: '01',
    category: 'Client',
    title: 'Nextlevel Studio',
    col1: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    ],
    col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    number: '02',
    category: 'Personal',
    title: 'Aura Brand Identity',
    col1: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    ],
    col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    number: '03',
    category: 'Client',
    title: 'Solaris Digital',
    col1: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    ],
    col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
]

const TOTAL = projects.length

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pb-24 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-32 md:pt-32"
      style={{ backgroundColor: '#0C0C0C' }}
    >
      <FadeIn>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <ProjectsStack />
    </section>
  )
}

// useScroll must live inside a motion.create-wrapped component (framer-motion 12).
const ProjectsStack = motion.create(() => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // MotionValues cannot be passed via JSX props into motion components
  // (they get unpacked), so share it through a holder object instead.
  const holder: { progress: MotionValue<number> } = { progress: scrollYProgress }

  return (
    <div ref={containerRef}>
      {projects.map((project, i) => {
        const targetScale = 1 - (TOTAL - 1 - i) * 0.03
        return (
          <ProjectCard
            key={project.number}
            index={i}
            project={project}
            holder={holder}
            targetScale={targetScale}
          />
        )
      })}
    </div>
  )
})

interface ProjectCardProps {
  index: number
  project: Project
  holder: { progress: MotionValue<number> }
  targetScale: number
}

function ProjectCard({ index, project, holder, targetScale }: ProjectCardProps) {
  const range: [number, number] = [index / TOTAL, 1]
  return (
    <div className="h-[85vh]">
      <ProjectCardMotion
        index={index}
        project={project}
        holder={holder}
        range={range}
        targetScale={targetScale}
      />
    </div>
  )
}

// useTransform must live inside a motion.create-wrapped component (framer-motion 12).
const ProjectCardMotion = motion.create(
  ({
    index,
    project,
    holder,
    range,
    targetScale,
  }: ProjectCardProps & { range: [number, number] }) => {
    const scale = useTransform(holder.progress, range, [1, targetScale])
    return (
      <motion.div
        className="sticky top-24 md:top-32"
        style={{ scale, top: `${index * 28}px` }}
      >
        <div className="rounded-[40px] border-2 border-[#D7E2EA] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8 bg-[#0C0C0C]">
          {/* Top row: number, category, name, live button */}
          <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col items-start gap-1">
              <span
                className="font-medium uppercase text-[#D7E2EA]"
                style={{ fontSize: 'clamp(0.7rem, 1.2vw, 1.1rem)' }}
              >
                {project.category}
              </span>
              <h3
                className="font-black uppercase leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.4rem, 3.2vw, 2.6rem)' }}
              >
                {project.title}
              </h3>
            </div>
            <LiveProjectButton />
          </div>

          {/* Bottom row: two-column image grid */}
          <div className="flex gap-2 sm:gap-3 md:gap-4">
            <div className="flex w-[40%] flex-col gap-2 pt-2 sm:gap-3 sm:pt-3 md:gap-4">
              <img
                src={project.col1[0]}
                alt={`${project.title} view 1`}
                loading="lazy"
                className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1[1]}
                alt={`${project.title} view 2`}
                loading="lazy"
                className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            <div className="flex w-[60%] items-start pt-2 sm:pt-3">
              <img
                src={project.col2}
                alt={`${project.title} main view`}
                loading="lazy"
                className="h-full w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              />
            </div>
          </div>
        </div>
      </motion.div>
    )
  },
)