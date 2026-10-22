import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: CSSProperties
}

interface CharProps {
  char: string
  holder: ScrollHolder
  index: number
  total: number
}

interface ScrollHolder {
  progress: MotionValue<number> | undefined
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  return <AnimatedTextMotion text={text} className={className} style={style} />
}

// useScroll must live inside a motion.create-wrapped component (framer-motion 12).
const AnimatedTextMotion = motion.create(
  ({ text, className = '', style }: AnimatedTextProps) => {
    const ref = useRef<HTMLParagraphElement>(null)
    const { scrollYProgress } = useScroll({
      target: ref,
      offset: ['start 0.8', 'end 0.2'],
    })

    // MotionValues cannot be passed via JSX props into motion components
    // (they get unpacked), so we share it through a holder object instead.
    const holder: ScrollHolder = { progress: scrollYProgress }
    const characters = Array.from(text)

    return (
      <motion.p ref={ref} className={className} style={style}>
        {characters.map((char, i) => (
          <Char
            key={i}
            char={char}
            holder={holder}
            index={i}
            total={characters.length}
          />
        ))}
      </motion.p>
    )
  },
)

// Each character: invisible placeholder (keeps layout) + absolute animated copy.
function Char({ char, holder, index, total }: CharProps) {
  const display = char === ' ' ? '\u00A0' : char
  return (
    <span className="relative inline-block whitespace-pre">
      <span className="invisible">{display}</span>
      <CharMotion char={display} holder={holder} index={index} total={total} />
    </span>
  )
}

// useTransform also runs inside this motion component, reading from the holder.
const CharMotion = motion.create(
  ({ char, holder, index, total }: CharProps) => {
    const range: [number, number] = [index / total, (index + 1) / total]
    const opacity = useTransform(holder.progress!, range, [0.2, 1])
    return (
      <motion.span className="absolute left-0 top-0" style={{ opacity }} aria-hidden>
        {char}
      </motion.span>
    )
  },
)