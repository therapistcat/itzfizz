"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import carImage from "@/assets/NicePng_lamborghini-car-png_2547288.png";
import tireImage from "@/assets/tire.png";

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  { value: 96, suffix: "%", decimals: 0, label: "Visual Retention" },
  { value: 2.8, suffix: "x", decimals: 1, label: "Interaction Depth" },
  { value: 42, suffix: "%", decimals: 0, label: "Faster Response" }
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const metricValueRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.set(".hero-curtain", {
        autoAlpha: 1,
        scaleY: 1,
        transformOrigin: "top center",
        pointerEvents: "auto"
      });
      gsap.set([".hero-copy", ".stats-wrap", ".hero-visual"], { opacity: 1, y: 0, x: 0, scale: 1 });

      const introTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      introTimeline
        .to(".hero-curtain", {
          scaleY: 0,
          duration: 0.95,
          ease: "power2.inOut"
        })
        .from(".headline-line", {
          y: 46,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.72,
          stagger: 0.08
        })
        .from(
          ".metric-card",
          {
            y: 26,
            opacity: 0,
            duration: 0.58,
            stagger: 0.14
          },
          "-=0.44"
        )
        .from(
          ".hero-visual",
          {
            x: 64,
            y: 18,
            scale: 0.9,
            opacity: 0,
            duration: 0.95
          },
          "-=0.62"
        )
        .from(
          ".road-line",
          {
            scaleX: 0,
            opacity: 0,
            transformOrigin: "left center",
            duration: 0.48,
            stagger: 0.06
          },
          "-=0.64"
        )
        .set(".hero-curtain", { autoAlpha: 0, pointerEvents: "none" });

      METRICS.forEach((metric, index) => {
        const el = metricValueRefs.current[index];
        if (!el) return;
        const counter = { value: 0 };
        gsap.to(counter, {
          value: metric.value,
          duration: 1.05,
          delay: 0.62 + index * 0.14,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${counter.value.toFixed(metric.decimals)}${metric.suffix}`;
          }
        });
      });

      const getMotionConfig = () => {
        const width = window.innerWidth;
        if (width < 640) {
          return {
            carStartX: -18,
            carRange: 92,
            roadShift: 62,
            copyLift: 56,
            statsLift: 38,
            orbLeftX: 46,
            orbLeftY: 56,
            orbRightX: 42,
            orbRightY: 62,
            glowX: 74
          };
        }
        if (width < 1024) {
          return {
            carStartX: -36,
            carRange: 158,
            roadShift: 98,
            copyLift: 74,
            statsLift: 52,
            orbLeftX: 64,
            orbLeftY: 82,
            orbRightX: 58,
            orbRightY: 92,
            glowX: 126
          };
        }
        return {
          carStartX: -56,
          carRange: 244,
          roadShift: 132,
          copyLift: 86,
          statsLift: 62,
          orbLeftX: 84,
          orbLeftY: 112,
          orbRightX: 76,
          orbRightY: 116,
          glowX: 178
        };
      };

      let motion = getMotionConfig();
      const onResize = () => {
        motion = getMotionConfig();
      };
      window.addEventListener("resize", onResize);

      const state = {
        target: 0,
        current: 0,
        wheelAngle: 0,
        wheelVelocity: 0,
        lastCarX: motion.carStartX
      };
      const setCar = gsap.quickSetter(".car-image-wrap", "css");
      const setRearWheel = gsap.quickSetter(".rear-wheel .car-wheel-spin", "css");
      const setFrontWheel = gsap.quickSetter(".front-wheel .car-wheel-spin", "css");
      const setGlow = gsap.quickSetter(".visual-glow", "css");
      const setOrbLeft = gsap.quickSetter(".orb-left", "css");
      const setOrbRight = gsap.quickSetter(".orb-right", "css");
      const setRoad = gsap.quickSetter(".road-track", "css");
      const setCopy = gsap.quickSetter(".hero-copy", "css");
      const setStats = gsap.quickSetter(".stats-wrap", "css");

      const tick = () => {
        state.current += (state.target - state.current) * 0.12;
        const p = state.current;
        const clamp = gsap.utils.clamp(0, 1);
        const roadBob = Math.sin(p * Math.PI * 8) * 1.2;
        const copyOpacity = clamp(1 - p * 1.05);
        const statsOpacity = clamp(1 - p * 1.35);
        const carX = motion.carStartX + p * motion.carRange;
        const deltaX = carX - state.lastCarX;

        setCar({
          x: carX,
          y: roadBob,
          rotate: p * 0.8,
          scale: 1
        });

        const targetWheelVelocity = deltaX * 18.5;
        state.wheelVelocity += (targetWheelVelocity - state.wheelVelocity) * 0.28;
        state.wheelAngle += state.wheelVelocity;
        const bounceStrength = Math.min(2.8, Math.abs(state.wheelVelocity) * 0.08);
        const rearBounce = Math.sin(state.wheelAngle * 0.045) * bounceStrength;
        const frontBounce = Math.sin(state.wheelAngle * 0.045 + 0.6) * bounceStrength;

        setRearWheel({
          rotate: state.wheelAngle,
          y: rearBounce
        });
        setFrontWheel({
          rotate: state.wheelAngle,
          y: frontBounce
        });
        state.lastCarX = carX;

        setGlow({
          x: p * motion.glowX,
          y: -8 + roadBob * 0.4,
          scale: 1 + p * 0.24,
          opacity: 0.3 + p * 0.3
        });

        setOrbLeft({
          x: p * motion.orbLeftX,
          y: -p * motion.orbLeftY,
          rotate: p * 34
        });

        setOrbRight({
          x: -p * motion.orbRightX,
          y: p * motion.orbRightY,
          rotate: -p * 30
        });

        setRoad({
          x: -p * motion.roadShift
        });

        setCopy({
          y: -p * motion.copyLift,
          opacity: copyOpacity
        });

        setStats({
          y: -p * motion.statsLift,
          opacity: statsOpacity
        });
      };

      gsap.ticker.add(tick);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=180%",
        onUpdate: (self) => {
          state.target = self.progress;
        }
      });

      return () => {
        trigger.kill();
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", onResize);
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[220vh] md:min-h-[245vh]">
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden">
        <div className="hero-curtain pointer-events-none absolute inset-0 z-20 origin-top scale-y-0 bg-slateNight" />
        <div className="hero-noise absolute inset-0 z-0 opacity-35" />
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 md:gap-14 md:py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="hero-copy relative z-10">
            <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-slate-300/70 sm:mb-4 sm:text-sm sm:tracking-[0.42em]">
              Scroll Driven Motion
            </p>
            <h1 className="text-4xl font-semibold leading-[1.02] tracking-[0.09em] text-white sm:text-5xl sm:tracking-[0.14em] lg:text-6xl lg:tracking-[0.18em]">
              <span className="headline-line block">welcome</span>
              <span className="headline-line mt-1 block">itzfizz</span>
            </h1>

            <div className="stats-wrap mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 md:mt-10">
              {METRICS.map((item, index) => (
                <article
                  key={item.label}
                  className="metric-card rounded-xl border border-white/20 bg-white/5 p-3 shadow-[0_20px_40px_rgba(1,6,18,0.35)] sm:p-4"
                >
                  <p
                    ref={(el) => {
                      metricValueRefs.current[index] = el;
                    }}
                    className="text-2xl font-semibold text-neonMint sm:text-3xl"
                  >
                    0{item.suffix}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-300/80 sm:text-xs sm:tracking-[0.2em]">
                    {item.label}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-6 text-[10px] uppercase tracking-[0.18em] text-slate-300/65 sm:mt-8 sm:text-xs sm:tracking-[0.24em]">
              Scroll to drive the motion
            </p>
          </div>

          <div className="hero-visual relative mx-auto h-[240px] w-full max-w-[320px] sm:h-[300px] sm:max-w-[380px] md:h-[460px] md:max-w-[500px]">
            <div className="visual-glow absolute left-1/2 top-[45%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electricBlue/40 blur-3xl sm:h-32 sm:w-32 md:h-40 md:w-40" />

            <div className="road-track absolute inset-x-0 top-[52%] h-24 -translate-y-1/2 sm:h-28 md:h-36">
              <div className="road-line absolute left-0 top-0 h-[3px] w-[140%] bg-white/45" />
              <div className="road-line absolute left-0 top-8 h-[2px] w-[135%] bg-white/30 sm:top-10 md:top-12" />
              <div className="road-line absolute left-0 top-16 h-[2px] w-[130%] bg-white/20 sm:top-20 md:top-24" />
            </div>

            <div className="orb-left absolute left-4 top-4 hidden h-10 w-10 rounded-full border border-neonMint/55 bg-neonMint/20 backdrop-blur-sm sm:left-6 sm:top-6 sm:block sm:h-12 sm:w-12 md:left-8 md:top-7 md:h-14 md:w-14" />
            <div className="orb-right absolute bottom-6 right-5 hidden h-14 w-14 rounded-full border border-electricBlue/60 bg-electricBlue/20 backdrop-blur-sm sm:block md:bottom-10 md:right-8 md:h-20 md:w-20" />

            <div className="car-image-wrap absolute left-[6%] top-[35%] w-[92%] max-w-[460px] sm:left-[7%] sm:top-[36%] sm:w-[90%] md:top-[37%] md:w-[88%]">
              <Image
                src={carImage}
                alt="Car visual"
                priority
                className="car-image h-auto w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
              />
              <div className="rear-wheel car-wheel absolute left-[15.4%] top-[71.9%] w-[17.2%] -translate-x-1/2 -translate-y-1/2">
                <div className="car-wheel-spin">
                  <Image src={tireImage} alt="Rear tyre" className="h-auto w-full" />
                </div>
              </div>
              <div className="front-wheel car-wheel absolute left-[77.5%] top-[71.9%] w-[17.2%] -translate-x-1/2 -translate-y-1/2">
                <div className="car-wheel-spin">
                  <Image src={tireImage} alt="Front tyre" className="h-auto w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
