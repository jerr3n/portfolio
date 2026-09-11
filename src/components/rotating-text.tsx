"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
  mql.addEventListener("change", onStoreChange)
  return () => mql.removeEventListener("change", onStoreChange)
}

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  )
}

// Spelling, not pronunciation: right for the common cases and, like every
// short rule for English, wrong about "hour" and "unicorn".
function articleSuffix(word: string) {
  return /^[aeiou]/i.test(word) ? "n" : ""
}

function RotatingText({
  words,
  article = false,
  hold = 2000,
  duration = 600,
  className,
  style,
  ...props
}: React.ComponentProps<"span"> & {
  words: string[]
  /**
   * Prefix the words with "a"/"an". The "a" stays put and only the "n"
   * travels with the word it belongs to.
   */
  article?: boolean
  hold?: number
  duration?: number
}) {
  const [index, setIndex] = React.useState(0)
  const [snapping, setSnapping] = React.useState(false)

  // Compare by content, not identity, so an inline array literal from the
  // caller does not restart the cycle on every parent render.
  const wordsKey = words.join(" ")
  const [prevWordsKey, setPrevWordsKey] = React.useState(wordsKey)
  if (prevWordsKey !== wordsKey) {
    setPrevWordsKey(wordsKey)
    setIndex(0)
    setSnapping(false)
  }

  const slide = usePrefersReducedMotion() ? 0 : duration
  const looping = words.length > 1

  React.useEffect(() => {
    if (!looping) return

    // Landed on the clone of words[0] - let the slide finish, then jump back
    // to the real first word with the transition switched off.
    if (index === words.length) {
      const timer = setTimeout(() => {
        setSnapping(true)
        setIndex(0)
      }, slide)
      return () => clearTimeout(timer)
    }

    // The timer starts when the slide starts, so the word only sits still
    // for the remainder of the period.
    const timer = setTimeout(() => setIndex((i) => i + 1), hold + slide)
    return () => clearTimeout(timer)
  }, [index, words.length, hold, slide, looping])

  // Re-enable the transition only once the snapped-back frame has painted.
  React.useEffect(() => {
    if (!snapping) return
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setSnapping(false))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [snapping])

  const items = looping ? [...words, words[0]] : words

  return (
    <span
      data-slot="rotating-text"
      className={cn(
        article ? "inline-flex" : "inline-block",
        "align-bottom",
        className
      )}
      style={{
        // The mask below is floored at 1.3em, so with tighter surrounding
        // leading it is taller than the line and its word rides half the
        // difference too high. This element keeps the ambient leading, so
        // 1lh here is the surrounding line height: pulling in by half the
        // overshoot drops the word back onto the shared baseline, and
        // because it is margin the line box does not grow either.
        marginBlock: "min(0px, calc((1lh - 1.3em) / 2))",
        ...style,
      }}
      {...props}
    >
      {article && (
        // Same height and leading as the mask below, so "a" and the word
        // that slides past it resolve to the same baseline.
        <span
          data-slot="rotating-text-article"
          className="block h-[1lh] leading-[max(1.3em,1lh)]"
        >
          a
        </span>
      )}
      <span
        data-slot="rotating-text-mask"
        // 1lh is resolved against the parent inside line-height itself, so
        // this keeps the ambient leading whenever it already clears the
        // font's glyph box. It has to: overflow-hidden on a mask only as
        // tall as text-6xl's line-height: 1 would slice off descenders.
        className="block h-[1lh] overflow-hidden leading-[max(1.3em,1lh)]"
      >
        <span
          data-slot="rotating-text-track"
          className="flex flex-col"
          style={{
            // Step by exact line heights. A percentage would resolve
            // against the track's own height (every word), not one line.
            transform: `translateY(calc(-1lh * ${index}))`,
            transitionProperty: "transform",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDuration: snapping ? "0ms" : `${slide}ms`,
          }}
        >
          {items.map((word, i) => (
            <span key={`${word}-${i}`} className="h-[1lh]">
              {article && `${articleSuffix(word)}\u00a0`}
              <span className="font-bold text-primary">{word}</span>
            </span>
          ))}
        </span>
      </span>
    </span>
  )
}

export { RotatingText }
