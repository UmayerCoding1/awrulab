export const GridBackground = () => {
  return (
    <>
      <div
        className="absolute inset-0 dark:opacity-40"
        style={{
          backgroundImage: `
                linear-gradient(to right, rgba(0,0,0,0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0,0,0,0.1) 1px, transparent 1px)
                `,
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)
      `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="absolute z-10 inset-0 bg-linear-to-t from-white via-white/70 to-transparent pointer-events-none dark:from-black dark:via-black/70 dark:to-transparent hidden md:block" />
    </>
  );
};
