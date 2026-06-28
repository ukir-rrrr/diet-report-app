export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-1 flex items-center gap-[9px] text-[17px] font-extrabold">
      <span className="size-[9px] rounded-full bg-clay" />
      {children}
    </h2>
  );
}
