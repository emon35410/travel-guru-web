import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({
  text,
  className = "",
  delay = 0,
  duration = 0.5,
  ease = "power2.out",
  splitType = "chars", // "chars", "words", or "lines"
  from = { opacity: 0, y: 20 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "0px",
  textAlign = "left",
  onLetterAnimationComplete,
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const textContent = container.textContent;
    
    // Clear container
    container.innerHTML = "";
    
    let elements = [];
    
    if (splitType === "chars") {
      // Split into characters
      elements = textContent.split("").map((char, index) => {
        const span = document.createElement("span");
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.display = "inline-block";
        container.appendChild(span);
        return span;
      });
    } else if (splitType === "words") {
      // Split into words
      const words = textContent.split(" ");
      elements = words.map((word, index) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.display = "inline-block";
        span.style.marginRight = "0.25em";
        container.appendChild(span);
        return span;
      });
    }

    // Set initial state
    gsap.set(elements, from);

    // Create ScrollTrigger animation
    const animation = gsap.to(elements, {
      ...to,
      duration,
      ease,
      stagger: delay / 1000,
      scrollTrigger: {
        trigger: container,
        start: `top ${100 - threshold * 100}%`,
        toggleActions: "play none none none",
        rootMargin,
      },
      onComplete: () => {
        if (onLetterAnimationComplete) {
          onLetterAnimationComplete();
        }
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [text, delay, duration, ease, splitType, from, to, threshold, rootMargin, onLetterAnimationComplete]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ textAlign }}
    >
      {text}
    </div>
  );
};

export default SplitText;