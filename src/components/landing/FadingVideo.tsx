import { useEffect, useRef, useState, type CSSProperties } from "react";

interface FadingVideoProps {
  src: string | string[];
  className?: string;
  style?: CSSProperties;
}

/**
 * A background <video> that fades in on load, fades out just before it
 * ends, and either loops seamlessly (single src) or cycles through a
 * playlist (array of sources).
 */
function FadingVideo({ src, className = "", style = {} }: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [opacity, setOpacity] = useState(0);
  const [sourceIndex, setSourceIndex] = useState(0);
  const fadeOutStartedRef = useRef(false);

  const sources = Array.isArray(src) ? src : [src];
  const currentSrc = sources[sourceIndex];

  const animateOpacity = (from: number, to: number, duration: number) => {
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      setOpacity(from + (to - from) * t);

      if (t < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  useEffect(() => {
    fadeOutStartedRef.current = false;
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => {
      animateOpacity(0, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration) return;

      const remaining = video.duration - video.currentTime;

      if (remaining <= 0.55 && !fadeOutStartedRef.current) {
        fadeOutStartedRef.current = true;
        animateOpacity(1, 0, 550);
      }
    };

    const handleEnded = () => {
      fadeOutStartedRef.current = false;

      if (sources.length > 1) {
        setSourceIndex((prev) => (prev + 1) % sources.length);
      } else {
        video.currentTime = 0;
        video.play();
        animateOpacity(0, 1, 500);
      }
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSrc]);

  return (
    <video
      ref={videoRef}
      key={currentSrc}
      src={currentSrc}
      className={className}
      style={{ opacity, ...style }}
      autoPlay
      muted
      playsInline
      preload="auto"
    />
  );
}

export default FadingVideo;
