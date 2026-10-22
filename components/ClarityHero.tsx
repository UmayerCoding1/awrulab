import { cn } from "@/lib/utils";

export default function ClarityHero({
  children,
  color,
}: {
  children: React.ReactNode;
  color: string;
}) {
  return (
    <section
      className={cn(
        color,
        " relative isolate flex h-full w-full items-start justify-center overflow-hidden px-4 pt-24 sm:min-h-[480px] sm:pt-28 md:min-h-[545px] md:pt-32",
      )}
    >
      <div className="clarity-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="clarity-lines absolute inset-0 shadow-r-2xl" />
      <div className="w-full absolute h-40 bottom-0 bg-linear-to-b from-transparent  to-white dark:to-black"></div>
      <div className="w-full absolute h-20 bottom-0 bg-linear-to-b from-transparent  to-white dark:to-black"></div>

      <div className="relative z-20 mx-auto  text-center ">{children}</div>
    </section>
  );
}
