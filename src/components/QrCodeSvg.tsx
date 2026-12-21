"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeSvgProps {
  value: string;
  size?: number;
  className?: string;
  margin?: number;
}

export function QrCodeSvg({
  value,
  size = 160,
  className = "",
  margin = 1,
}: QrCodeSvgProps) {
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toString(value, {
      type: "svg",
      errorCorrectionLevel: "M",
      margin,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })
      .then((markup) => {
        if (active) setSvg(markup);
      })
      .catch(() => {
        if (active) setSvg("");
      });
    return () => {
      active = false;
    };
  }, [value, margin]);

  if (!svg) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`bg-white border border-black/20 flex items-center justify-center text-[10px] font-mono text-black ${className}`}
      >
        QR
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`bg-white overflow-hidden [&>svg]:w-full [&>svg]:h-full [&>svg]:block ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
