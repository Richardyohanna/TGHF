
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Heart,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useInvolvementModal } from "./involvementModalContext";

const messages = [
  {
    emoji: "🥗",
    title: "Help put a smile on a child's face!",
    description: "Your gift can help provide nutritious meals for children.",
    action: "Feed a Child",
    type: "donation" as const,
  },
  {
    emoji: "📚",
    title: "Every child deserves a chance to learn!",
    description: "Help a child access education and build a brighter future.",
    action: "Support Education",
    type: "donation" as const,
  },
  {
    emoji: "💙",
    title: "Be part of a child's brighter tomorrow.",
    description: "Sponsor a programme and help create lasting change.",
    action: "Sponsor a Programme",
    type: "sponsorship" as const,
  },
  {
    emoji: "🌾",
    title: "Have food to share?",
    description: "Your surplus food could become a nourishing meal.",
    action: "Donate Food",
    type: "donation" as const,
  },
];

const FloatingDonateButton = () => {
  const reduceMotion = useReducedMotion();
  const { openModal } = useInvolvementModal();

  const [showMessage, setShowMessage] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || reduceMotion) return;

    const timer = window.setTimeout(() => {
      setShowMessage(true);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [dismissed, reduceMotion]);

  useEffect(() => {
    if (!showMessage || reduceMotion) return;

    const timer = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % messages.length);
    }, 9000);

    return () => window.clearInterval(timer);
  }, [showMessage, reduceMotion]);

  const currentMessage = messages[messageIndex];

  const handleMessageAction = () => {
    openModal(currentMessage.type === "sponsorship" ? "donation" : currentMessage.type);
    setShowMessage(false);
  };

  const handleDismiss = () => {
    setShowMessage(false);
    setDismissed(true);
  };

  return (
    <div
      className="fixed right-3 z-[55] flex flex-col items-end gap-2 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      {/* Compact Promotional Message */}
      <AnimatePresence mode="wait">
        {showMessage && !dismissed && (
          <motion.div
            key={messageIndex}
            initial={
              reduceMotion ? false : { opacity: 0, y: 10, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="relative w-[min(290px,calc(100vw-32px))] overflow-hidden rounded-xl border border-blue-100 bg-white p-3 shadow-xl shadow-slate-950/10 sm:w-[310px] sm:p-4"
          >
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss message"
              className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
            >
              <X size={13} />
            </button>

            <div className="mb-2 flex items-center gap-1.5 pr-6">
              <span className="text-lg">{currentMessage.emoji}</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-primary-blue sm:text-[10px]">
                The George Hopenest Foundation
              </span>
            </div>

            <h3 className="pr-4 text-sm font-extrabold leading-snug text-[#063B70] sm:text-base">
              {currentMessage.title}
            </h3>

            <p className="mt-1 text-[11px] leading-relaxed text-slate-600 sm:text-xs">
              {currentMessage.description}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={handleMessageAction}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary-blue px-3.5 py-2 text-[11px] font-bold text-white transition hover:bg-[#0756A3] sm:text-xs"
              >
                {currentMessage.action}
                <ArrowRight size={13} />
              </button>

              <div className="flex items-center gap-1">
                {messages.map((_, index) => (
                  <span
                    key={index}
                    className={`h-1 rounded-full transition-all ${
                      index === messageIndex
                        ? "w-4 bg-primary-blue"
                        : "w-1 bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Speech bubble pointer */}
            <div className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-blue-100 bg-white" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Donate Button */}
      <motion.button
        type="button"
        onClick={() => openModal("donation")}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={reduceMotion ? undefined : { y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary-blue px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-slate-950/20 transition-colors hover:bg-[#0756A3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue sm:min-h-12 sm:px-5 sm:py-3 sm:text-base"
        aria-label="Donate Now"
      >
        <Heart size={17} aria-hidden="true" />
        <span>Donate Now</span>
        <Sparkles size={14} aria-hidden="true" />
      </motion.button>
    </div>
  );
};

export default FloatingDonateButton;
