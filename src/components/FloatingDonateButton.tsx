import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FloatingDonateButton = () => {
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <motion.button
      type="button"
      onClick={() => navigate("/get-involved")}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.25 }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      className="fixed right-3 z-[55] inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-blue px-4 py-3 text-sm font-bold text-white shadow-lg shadow-slate-950/20 transition-colors hover:bg-[#056B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue sm:right-6 sm:px-5 sm:text-base motion-reduce:transition-none"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      aria-label="Donate Now — visit Get Involved"
    >
      <Heart size={18} aria-hidden="true" />
      <span>Donate Now</span>
    </motion.button>
  );
};

export default FloatingDonateButton;
