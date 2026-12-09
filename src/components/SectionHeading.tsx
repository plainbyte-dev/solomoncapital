import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  jp?: string;
  tone?: "light" | "dark";
};

/** Editorial section marker: "02 ── Services   事業内容" */
export function Eyebrow({ index, label, jp, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal y={12}>
      <p className={`eyebrow ${dark ? "text-white/60" : ""}`}>
        <span className={dark ? "text-white" : "text-navy"}>{index}</span>
        <span aria-hidden className="h-px w-10 bg-red" />
        <span>{label}</span>
        {jp && (
          <span
            lang="ja"
            className={`ml-2 hidden font-jp sm:inline text-[0.75rem] tracking-[0.12em] normal-case ${dark ? "text-white/40" : "text-slate/70"}`}
          >
            {jp}
          </span>
        )}
      </p>
    </Reveal>
  );
}
