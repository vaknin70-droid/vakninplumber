import type { ReactNode } from "react";

/**
 * Drawing-style section head: "01 ——" index, then the title.
 * `data-fitting` lets the home-page PipeRail place a flange next to it.
 */
type Props = {
  index: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  className?: string;
  id?: string;
};

const SectionHead = ({ index, title, lead, align = "start", className = "", id }: Props) => (
  <header className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start text-right"} ${className}`}>
    <span className="sec-index" data-fitting aria-hidden="true">{index}</span>
    <h2 id={id} className="h-display max-w-[18ch]">{title}</h2>
    {lead && <div className="text-[1.0625rem] md:text-lg leading-[1.7] text-steel max-w-[56ch]">{lead}</div>}
  </header>
);

export default SectionHead;
