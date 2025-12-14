"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, Linkedin, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialIcons } from "@/components/icons";
import LoadingScreen from "./loading-screen";

const FRAME_COUNT = 240;
const SCROLL_DURATION_VH = 200; // 200vh of scrolling to complete animation

const getFrameUrl = (frame: number) => `https://picsum.photos/seed/${frame + 1}/1920/1080`;

const HeroSection = () => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preloadImages = () => {
      let loadedCount = 0;
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        imagesRef.current[i] = img;
        img.onload = () => {
          loadedCount++;
          setLoadingProgress((loadedCount / FRAME_COUNT) * 100);
          if (loadedCount === FRAME_COUNT) {
            setIsLoaded(true);
          }
        };
      }
    };
    preloadImages();
  }, []);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    
    const setCanvasSize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    setCanvasSize();
    context.drawImage(imagesRef.current[0], 0, 0, canvas.width, canvas.height);

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScrollTop = window.innerHeight * (SCROLL_DURATION_VH / 100 - 1);
      const scrollFraction = Math.min(1, Math.max(0, scrollTop / maxScrollTop));
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollFraction * FRAME_COUNT)
      );

      if (frameIndex !== frameIndexRef.current) {
        frameIndexRef.current = frameIndex;
        requestAnimationFrame(() => {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(imagesRef.current[frameIndex], 0, 0, canvas.width, canvas.height);
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener('resize', setCanvasSize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, [isLoaded]);

  if (!isLoaded) {
    return <LoadingScreen progress={loadingProgress} />;
  }

  return (
    <div ref={scrollContainerRef} style={{ height: `${SCROLL_DURATION_VH}vh` }} className="relative">
      <div className="sticky top-0 h-screen w-full">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
          <div className="max-w-3xl mx-auto flex-grow flex flex-col justify-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter font-headline">
              Discover Your Privacy Score
            </h1>
            <p className="mt-4 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
              A Veteran-Owned Business Committed to Your Digital Security
            </p>
            <p className="mt-6 text-md md:text-lg text-slate-400 max-w-xl mx-auto">
              Take an assessment today and empower your digital security with tailored insights and actionable strategies from CyberLifeCoach.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8 py-6 text-base">
                <Link href="/assessments">Get Started</Link>
              </Button>
              <Button asChild size="lg" className="bg-primary hover:bg-accent-green text-primary-foreground rounded-full px-8 py-6 text-base">
                <Link href="/courses">View Courses</Link>
              </Button>
            </div>
          </div>

          <div className="pb-8">
            <SocialIcons />
          </div>
        </div>

        <div className="absolute bottom-20 right-8 hidden md:block">
            <div className="flex flex-col items-center space-y-2 text-white/50">
                <span className="text-xs tracking-widest [writing-mode:vertical-rl]">SCROLL</span>
                <ArrowDown className="w-5 h-5 animate-bounce"/>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
