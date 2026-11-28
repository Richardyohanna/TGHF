import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type ScrollParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  distance?: number;
};

const ScrollParallaxImage = ({
  src,
  alt,
  className,
  objectPosition,
  distance = 10,
}: ScrollParallaxImageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-distance, distance],
  );

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="h-full w-full will-change-transform"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={objectPosition ? { objectPosition } : undefined}
        className={className}
      />
    </motion.div>
  );
};

export default ScrollParallaxImage;
