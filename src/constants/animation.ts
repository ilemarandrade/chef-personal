const EASE_OUT = [0, 0, 0.2, 1] as const;

const animation = {
  pageEnter: {
    initial: { opacity: 0, y: 12 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, ease: EASE_OUT },
    },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.16 } },
    exit: { opacity: 0, transition: { duration: 0.09 } },
  },
};
export default animation;
