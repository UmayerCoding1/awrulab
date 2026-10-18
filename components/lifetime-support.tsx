import Image from "next/image";
import React from "react";

interface LifetimeSupportProps {
  className?: string;
}

export const LifetimeSupport = ({ className = "" }: LifetimeSupportProps) => {
  return (
    <div
      className={`relative rounded-[28px] bg-[#6731e8] border border-purple-500/30 p-7 sm:p-9 overflow-hidden flex flex-col justify-between h-120 w-full ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff,transparent_1px)] opacity-10 [background-size:24px_24px] pointer-events-none" />
      <div className="z-10">
        <h3 className="text-2xl font-bold text-white tracking-tight">
          Lifetime Support
        </h3>
        <p className="text-sm font-normal text-white/80 mt-2 leading-relaxed max-w-sm">
          Enjoy unlimited revisions and lifetime support, ensuring your
          satisfaction at every stage.
        </p>
      </div>

      <div className="relative -mx-7 sm:-mx-9 -mb-7 sm:-mb-9 mt-4 pointer-events-none select-none flex justify-end">
        <Image
          src="/assets/box-3.jpg"
          alt="Lifetime Support"
          width={618}
          height={480}
          className="w-full h-auto object-cover object-top"
          priority
        />
      </div>
    </div>
  );
};
