import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

function AnimatedCounter({ end, suffix = "", prefix = "", duration = 1.8 }) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.35,
  });

  useEffect(() => {
    if (!inView || startedRef.current) return;

    startedRef.current = true;

    const target = Number(end) || 0;
    const startTime = performance.now();
    const totalDuration = duration * 1000;

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export default AnimatedCounter;
