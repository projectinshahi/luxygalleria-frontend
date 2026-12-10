"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cloudinaryResized, getPlaceholderUrl, reportImageError } from "../../lib/imageUtils";

const IMAGE_TIMEOUT_MS = 12000;

// Cloudinary uploads are resized by Cloudinary's CDN (f_auto AVIF/WebP, cached at the edge) instead of /_next/image,
// which fetched and re-encoded each raw 1-2 MB upload on first request: the slow, blank first view of product cards.
const cloudinaryLoader: ImageLoader = ({ src, width }) => cloudinaryResized(src, width);
const isCloudinary = (src: ImageProps["src"]) => typeof src === "string" && cloudinaryResized(src, 1) !== src;

// Shown behind the image until it loads (Next removes it on load); no intrinsic size, so it fills any box
const LOADING_PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f1f5f9"><animate attributeName="fill" values="#f1f5f9;#e2e8f0;#f1f5f9" dur="1.6s" repeatCount="indefinite"/></rect></svg>'
)}` as const;

export default function ResilientImage(props: ImageProps) {
  const sourceKey = typeof props.src === "string" ? props.src : JSON.stringify(props.src);
  return <ImageWithFallback key={sourceKey} {...props} />;
}

function ImageWithFallback({ onError, onLoad, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  // The hung-load timeout runs only once the image is near the viewport: a lazy image below the fold has not even
  // started loading, and timing it from mount swapped real images for the placeholder (brand logos, cards).
  const [inView, setInView] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const fallback = getPlaceholderUrl("Image unavailable");

  useEffect(() => {
    const el = imgRef.current;
    if (!el || inView || typeof IntersectionObserver === "undefined") { if (!el) setInView(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  useEffect(() => {
    if (failed || loaded || !inView) return;
    // Already finished before hydration (cached): never time it out
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) { setLoaded(true); return; }
    const timer = setTimeout(() => setFailed(true), IMAGE_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [failed, loaded, inView]);

  const isDataUri = typeof props.src === "string" && props.src.startsWith("data:");

  return (
    <Image
      {...props}
      ref={imgRef}
      alt={props.alt || "Product image"}
      src={failed ? fallback : props.src}
      unoptimized={failed || isDataUri || props.unoptimized}
      loader={!failed && !props.loader && isCloudinary(props.src) ? cloudinaryLoader : props.loader}
      placeholder={props.placeholder ?? (failed || isDataUri ? "empty" : LOADING_PLACEHOLDER)}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        onError?.(event);
        if (!failed) reportImageError(props.src);
        if (!failed) setFailed(true);
      }}
    />
  );
}