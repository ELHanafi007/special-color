import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function useMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("header .brand,nav a,header aside", {
        y: -10,
        opacity: 0,
        stagger: 0.055,
        duration: 0.65,
        ease: "power3.out",
      });
      if (document.querySelector(".intro")) {
        gsap.from(".intro>* , .base", {
          y: 25,
          opacity: 0,
          stagger: 0.055,
          duration: 0.65,
          ease: "power3.out",
        });
        gsap.to(".scene", {
          yPercent: 12,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });
        gsap.to(".intro", {
          y: -40,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "33% top",
            end: "77% top",
            scrub: true,
          },
        });
      }
      gsap.utils.toArray<HTMLElement>(".pad,footer").forEach((section) => {
        const items = section.querySelectorAll(
          "small,h2,.split>div>p,.craft,details,.gallery button,form label,form button,.atlas,footer>a,footer>span,.compare,.finish",
        );
        gsap.from(items, {
          y: 32,
          opacity: 0,
          duration: 0.87,
          stagger: 0.065,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 91%", once: true },
          clearProps: "transform,opacity",
        });
      });
      const compare = document.querySelector<HTMLElement>(".compare")!;
      if (!compare) return;
      const tween = gsap.fromTo(
        compare,
        { "--at": "82%" },
        {
          "--at": "50%",
          duration: 1.55,
          ease: "power3.inOut",
          scrollTrigger: { trigger: compare, start: "top 76%", once: true },
        },
      );
      function interrupt() {
        tween.scrollTrigger?.kill();
        tween.kill();
        compare.style.setProperty(
          "--at",
          compare.querySelector("input")!.value + "%",
        );
      }
      compare.addEventListener("pointerdown", interrupt);
      compare.addEventListener("keydown", interrupt);
      return () => {
        compare.removeEventListener("pointerdown", interrupt);
        compare.removeEventListener("keydown", interrupt);
      };
    });
    return () => mm.revert();
  }, []);
}
