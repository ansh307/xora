import clsx from "clsx";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FaqItem = ({ item, index }) => {
  const [activeId, setActiveId] = useState(null);

  const active = activeId === item.id;

  // Variants for the answer slide-down animation
  const answerVariants = {
    hidden: { height: 0, opacity: 0, overflow: "hidden" },
    visible: {
      height: "auto",
      opacity: 1,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }, // Smooth ease to mimic slide
    },
    exit: { height: 0, opacity: 0, transition: { duration: 0.3 } },
  };

  // Variants for the background opacity
  const backgroundVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="relative z-2 mb-16">
      <div
        className="group relative flex cursor-pointer items-center justify-between gap-10 px-7"
        onClick={() => {
          setActiveId(activeId === item.id ? null : item.id);
        }}
      >
        <div className="flex-1">
          <div className="small-compact mb-1.5 text-p3 max-lg:hidden">
            {index < 10 ? "0" : ""}
            {index}
          </div>
          <motion.div
            className={clsx(
              "h6 text-p4 max-md:flex max-md:min-h-20 max-md:items-center",
              active && "text-p1" // Removed max-lg: as it's now handled by motion
            )}
            initial={{ color: "var(--text-p4)" }} // Assuming CSS vars for colors; adjust if needed
            animate={{ color: active ? "var(--text-p1)" : "var(--text-p4)" }}
            transition={{ duration: 0.5 }}
          >
            {item.question}
          </motion.div>
        </div>

        <motion.div
          className={clsx(
            "faq-icon relative flex size-12 items-center justify-center rounded-full border-2 border-s2 shadow-400 transition-all duration-500 group-hover:border-s4",
            active && "before:bg-p1" // Keep CSS for pseudo-elements, but animate rotation if needed
          )}
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          // Note: Pseudo-element rotation (after:rotate-0) is kept via CSS classes for simplicity.
          // If you want full Framer control, replace the icon with SVG paths and animate them.
        >
          <div
            className={clsx(
              "g4 size-11/12 rounded-full shadow-300",
              active && "after:rotate-0 after:bg-p1"
            )}
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="body-3 px-7 py-3.5"
            variants={answerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {item.answer}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className={clsx(
          "g5 -bottom-7 -top-7 left-0 right-0 -z-1 rounded-3xl absolute"
          // Removed opacity classes as they're now handled by Framer
        )}
        variants={backgroundVariants}
        initial="hidden"
        animate={active ? "visible" : "hidden"}
      >
        <div className="g4 absolute inset-0.5 -z-1 rounded-3xl" />
        <div className="absolute left-8 top-0 h-0.5 w-40 bg-p1" />
      </motion.div>
    </div>
  );
};

export default FaqItem;
