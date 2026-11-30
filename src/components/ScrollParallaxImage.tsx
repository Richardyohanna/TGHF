import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

type ScrollParallaxImageProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  objectPosition?: string;
  distance?: number;
};

const ScrollParallaxImage = ({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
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
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={objectPosition ? { objectPosition } : undefined}
        className={className}
      />
    </motion.div>
  );
};

export default ScrollParallaxImage;
