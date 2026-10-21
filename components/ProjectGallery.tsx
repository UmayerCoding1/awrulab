"use client";

import { motion } from "motion/react";

const bestProject = [
  "/assets/project/p-1.png",
  "/assets/project/p-2.png",
  "/assets/project/p-3.png",
  "/assets/project/ai-infrastructure-company.png",
  "/assets/project/coonect.png",
  "/assets/project/project-3.webp",
  "/assets/project/project-4.webp",
  "/assets/project/project-5.webp",
  "/assets/project/usorflow.png",
  "/assets/project/p-1.png",
  "/assets/project/p-2.png",
];

const boxSizes = [20, 16, 14, 12, 8, 8, 8, 12, 14, 16, 20];

export default function Projects() {
  return (
    <div className="overflow-hidden w-full">
      <div className="w-full overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]">
        <div className="flex items-center justify-center">
          {boxSizes.map((size, index) => {
            const centerIndex = Math.floor(boxSizes.length / 2);
            const distance = Math.abs(index - centerIndex);
            const isCenter = distance === 0;
            const isLeft = index < centerIndex;

            const images = [
              ...bestProject.slice(index % bestProject.length),
              ...bestProject.slice(0, index % bestProject.length),
            ];

            const repeatedImages = [...images, ...images];

            return (
              <div
                key={index}
                className="relative shrink-0 overflow-hidden cursor-pointer group"
                style={{
                  width: `${size * 1.5}rem`,
                  height: `${size * 0.85}rem`,
                  perspective: "1000px",
                  transform: isCenter
                    ? "scale(1)"
                    : `perspective(1000px) rotateY(${isLeft ? 12 : -12}deg) scale(${1 - distance * 0.04})`,
                  transformOrigin: isLeft ? "right center" : "left center",
                  zIndex: boxSizes.length - distance,
                }}
              >
                <motion.div
                  className="w-full h-full relative rounded-xl overflow-hidden border border-neutral-200/50 dark:border-neutral-800/80 shadow-md group-hover:shadow-2xl transition-shadow duration-500"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: isCenter ? [-4, 4, -4] : isLeft ? [-5, 3, -5] : [3, -5, 3],
                  }}
                  transition={{
                    opacity: { duration: 0.7, delay: distance * 0.06 },
                    scale: { duration: 0.7, delay: distance * 0.06 },
                    y: {
                      duration: 4.8 + distance * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                >
                  <motion.div
                    className="absolute inset-0 flex will-change-transform"
                    style={{
                      width: `${repeatedImages.length * 100}%`,
                    }}
                    animate={{
                      x: isLeft ? ["0%", "-50%"] : ["-50%", "0%"],
                    }}
                    transition={{
                      duration: 22 + distance * 2.5,
                      ease: "linear",
                      repeat: Infinity,
                      repeatType: "loop",
                    }}
                  >
                    {repeatedImages.map((img, imageIndex) => (
                      <div
                        key={`${index}-${imageIndex}`}
                        className="h-full shrink-0 relative overflow-hidden"
                        style={{
                          width: `${100 / repeatedImages.length}%`,
                        }}
                      >
                        <img
                          src={img}
                          alt={`Project ${imageIndex + 1}`}
                          className="h-full w-full object-cover select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="eager"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10 opacity-50 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none" />
                      </div>
                    ))}
                  </motion.div>
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 pointer-events-none rounded-xl" />
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
