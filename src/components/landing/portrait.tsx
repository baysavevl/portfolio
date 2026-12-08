"use client";

import {useState} from "react";

interface PortraitProps {
  alt: string;
  caption: string;
  /** Drop a real photo at public/portrait.jpg (or change this path). */
  src?: string;
}

/**
 * Hero portrait. A monogram placeholder is always the base layer; a real photo
 * (public/portrait.jpg) fades in on top only once it actually loads — so the
 * page never shows a broken image before you add your photo.
 * VERIFY: add public/portrait.jpg to replace the placeholder.
 */
export function Portrait({alt, caption, src = "/portrait.jpg"}: PortraitProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="lp-portrait">
      <div className="lp-portrait__frame">
        <div
          className="lp-portrait__placeholder"
          role="img"
          aria-label={alt}
          aria-hidden={loaded}
        >
          <span className="lp-portrait__monogram" aria-hidden="true">
            VL
          </span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="lp-portrait__img"
          src={src}
          alt={loaded ? alt : ""}
          data-loaded={loaded}
          onLoad={() => setLoaded(true)}
        />
        <span className="lp-portrait__dot" aria-hidden="true" />
      </div>
      <figcaption className="lp-portrait__caption">{caption}</figcaption>
    </figure>
  );
}
