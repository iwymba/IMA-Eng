"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookA, Check, RotateCcw, Trophy, X } from "lucide-react";
import clsx from "clsx";
import { quiz, vocab, whatsappLink } from "@/lib/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

type Face = (typeof vocab)[number]["face"];

function ExpressionFace({ face }: { face: Face }) {
  const s = "currentColor";
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full text-primary" fill="none" stroke={s} strokeWidth={3} strokeLinecap="round" aria-hidden>
      <circle cx="60" cy="60" r="52" className="fill-primary-soft" />
      {face === "stare" && (
        <>
          <line x1="32" y1="34" x2="50" y2="34" />
          <line x1="70" y1="34" x2="88" y2="34" />
          <circle cx="41" cy="50" r="10" />
          <circle cx="79" cy="50" r="10" />
          <circle cx="41" cy="50" r="3" fill={s} />
          <circle cx="79" cy="50" r="3" fill={s} />
          <line x1="46" y1="84" x2="74" y2="84" />
        </>
      )}
      {face === "glare" && (
        <>
          <line x1="30" y1="36" x2="52" y2="46" />
          <line x1="90" y1="36" x2="68" y2="46" />
          <path d="M33 54 Q41 49 49 54" />
          <path d="M71 54 Q79 49 87 54" />
          <circle cx="41" cy="54" r="2.5" fill={s} />
          <circle cx="79" cy="54" r="2.5" fill={s} />
          <path d="M44 88 Q60 80 76 88" />
        </>
      )}
      {face === "frown" && (
        <>
          <path d="M32 40 Q44 34 54 42" />
          <path d="M88 40 Q76 34 66 42" />
          <line x1="58" y1="38" x2="58" y2="46" strokeWidth={2} />
          <line x1="62" y1="38" x2="62" y2="46" strokeWidth={2} />
          <circle cx="42" cy="54" r="4" fill={s} />
          <circle cx="78" cy="54" r="4" fill={s} />
          <path d="M42 90 Q60 74 78 90" />
        </>
      )}
      {face === "gasp" && (
        <>
          <path d="M30 32 Q41 22 52 32" />
          <path d="M68 32 Q79 22 90 32" />
          <circle cx="41" cy="48" r="7" />
          <circle cx="79" cy="48" r="7" />
          <circle cx="41" cy="48" r="2.5" fill={s} />
          <circle cx="79" cy="48" r="2.5" fill={s} />
          <ellipse cx="60" cy="84" rx="10" ry="13" />
        </>
      )}
    </svg>
  );
}

function VocabCard() {
  const [active, setActive] = useState(0);
  const v = vocab[active];
  return (
    <div className="flex h-full flex-col rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-8">
      <p className="flex items-center gap-2 font-heading font-bold text-fg">
        <BookA className="h-5 w-5 text-primary" /> Word power
      </p>
      <p className="mt-1 text-sm text-muted">These four words are easy to mix up. Tap one to learn the difference.</p>

      <div className="mt-6 grid grid-cols-4 gap-2" role="tablist" aria-label="Words">
        {vocab.map((w, i) => (
          <button
            key={w.word}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={clsx(
              "min-h-11 truncate rounded-xl border px-1 py-2.5 text-[13px] font-semibold capitalize transition sm:px-2 sm:text-sm",
              i === active
                ? "border-brand bg-brand text-on-primary"
                : "border-line text-muted hover:border-primary hover:text-fg",
            )}
          >
            {w.word}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={v.word}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mt-7 flex flex-1 flex-col gap-6 sm:flex-row sm:items-start"
        >
          <div className="mx-auto h-28 w-28 shrink-0 sm:mx-0">
            <ExpressionFace face={v.face} />
          </div>
          <div>
            <p className="font-heading text-2xl font-bold capitalize text-fg sm:text-3xl">
              {v.word} <span className="font-sans text-base font-normal text-muted">{v.ipa}</span>
            </p>
            <p className="mt-2 leading-relaxed text-muted">
              <span className="font-medium text-fg">verb:</span> {v.meaning}
            </p>
            <p className="mt-4 border-l-4 border-accent pl-4 font-medium text-fg italic">&ldquo;{v.example}&rdquo;</p>
            <p className="mt-4 rounded-xl bg-soft px-4 py-3 text-sm text-muted">
              <span className="font-semibold text-fg">Actor&apos;s tip:</span> {v.actorNote}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Quiz() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = index >= quiz.length;

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === quiz[index].answer) setScore((n) => n + 1);
  };
  const next = () => {
    setPicked(null);
    setIndex((n) => n + 1);
  };
  const reset = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  const progress = Math.min(index + (picked !== null ? 1 : 0), quiz.length) / quiz.length;

  return (
    <div className="flex h-full flex-col rounded-3xl border border-line bg-card p-5 shadow-soft sm:p-8">
      <div className="flex items-center justify-between">
        <p className="font-heading font-bold text-fg">Quick quiz</p>
        {!done && (
          <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-muted">
            {index + 1} of {quiz.length}
          </span>
        )}
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-soft">
        <motion.div className="h-full rounded-full bg-brand" animate={{ width: `${progress * 100}%` }} />
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="mt-6 flex flex-1 flex-col sm:mt-8"
          >
            <p className="font-heading text-xl font-bold leading-snug text-fg sm:text-2xl">{quiz[index].q}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {quiz[index].options.map((opt, i) => {
                const correct = i === quiz[index].answer;
                const state = picked === null ? "idle" : correct ? "correct" : picked === i ? "wrong" : "muted";
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => choose(i)}
                    disabled={picked !== null}
                    className={clsx(
                      "flex items-center justify-center gap-2 min-h-14 rounded-2xl border-2 px-3 py-3 text-base font-semibold transition sm:px-4 sm:py-4 sm:text-lg",
                      state === "idle" && "border-line text-fg hover:border-primary hover:bg-primary-soft",
                      state === "correct" &&
                        "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
                      state === "wrong" && "border-red-500 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300",
                      state === "muted" && "border-line text-muted opacity-60",
                    )}
                  >
                    {state === "correct" && <Check className="h-5 w-5" />}
                    {state === "wrong" && <X className="h-5 w-5" />}
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="mt-auto pt-6" aria-live="polite">
              {picked !== null && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-sm leading-relaxed text-muted">
                    <span
                      className={
                        picked === quiz[index].answer
                          ? "font-semibold text-emerald-600 dark:text-emerald-400"
                          : "font-semibold text-red-600 dark:text-red-400"
                      }
                    >
                      {picked === quiz[index].answer ? "Correct! " : "Not quite. "}
                    </span>
                    {quiz[index].why}
                  </p>
                  <button
                    type="button"
                    onClick={next}
                    className="mt-4 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-brand-strong"
                  >
                    {index === quiz.length - 1 ? "See my score" : "Next question →"}
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 flex flex-1 flex-col items-center justify-center text-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-soft">
              <Trophy className="h-8 w-8 text-accent" />
            </span>
            <p className="mt-4 font-heading text-5xl font-extrabold text-fg">
              {score}
              <span className="text-muted">/{quiz.length}</span>
            </p>
            <p className="mt-2 max-w-xs text-muted">
              {score === quiz.length
                ? "Perfect score! Imagine what 3 months of practice could do."
                : "Well done. These are exactly the mistakes we fix in class."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink(`Hi Ruwan sir, I scored ${score}/${quiz.length} on the website quiz. I'd like to join the free seminar!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-primary transition hover:bg-brand-strong"
              >
                Join the free seminar
              </a>
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-fg transition hover:border-primary"
              >
                <RotateCcw className="h-4 w-4" /> Try again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Challenge() {
  return (
    <section id="try" className="bg-bg py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Try a lesson"
          title="Try a 1-minute English lesson"
          intro="A small taste of how Ruwan teaches: precise vocabulary, common mistakes and instant practice."
        />
        <div className="mt-10 grid sm:mt-14 gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <VocabCard />
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <Quiz />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
