"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "@/components/brand/logo";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function ChatDemo({ className }: { className?: string }) {
  const { t } = useI18n();
  const demo = t.home.chatDemo;
  const script = demo.script;

  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (step >= script.length) {
      timer = setTimeout(() => {
        setStep(0);
        setTyping(false);
      }, 5200);
      return () => clearTimeout(timer);
    }
    const next = script[step];
    if (next.from === "agent" && !typing) {
      timer = setTimeout(() => setTyping(true), 650);
    } else if (next.from === "agent" && typing) {
      timer = setTimeout(() => {
        setTyping(false);
        setStep((s) => s + 1);
      }, 1500);
    } else {
      timer = setTimeout(() => setStep((s) => s + 1), step === 0 ? 700 : 1300);
    }
    return () => clearTimeout(timer);
  }, [step, typing, script]);

  const qualified = step >= script.length;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[3px] border border-ink bg-forest text-bone shadow-[10px_10px_0_0_var(--ink)]",
        className,
      )}
    >
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-bone/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-6 w-6" tone="inverse" animated={false} />
          <span className="text-[14px] font-semibold tracking-[-0.01em]">
            {demo.agentName}
          </span>
        </div>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-phosphor">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-phosphor opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-phosphor" />
          </span>
          {demo.online}
        </span>
      </div>

      {/* messages */}
      <div className="flex h-[300px] flex-col justify-end gap-3 px-4 py-4 sm:h-[318px]">
        {script.slice(0, step).map((m, i) => (
          <div
            key={`${i}-${m.from}`}
            className={cn(
              "max-w-[86%] animate-fade-up px-3.5 py-2.5 text-[13.5px] leading-[1.45] [animation-duration:450ms]",
              m.from === "user"
                ? "self-end rounded-[14px] rounded-br-[3px] bg-bone text-ink"
                : "self-start rounded-[14px] rounded-bl-[3px] border border-bone/10 bg-forest-2 text-bone/90",
            )}
          >
            {m.text}
          </div>
        ))}
        {typing && (
          <div className="flex animate-fade-up items-center gap-1.5 self-start rounded-[14px] rounded-bl-[3px] border border-bone/10 bg-forest-2 px-4 py-3.5 [animation-duration:300ms]">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="h-1.5 w-1.5 animate-dot rounded-full bg-bone/70"
                style={{ animationDelay: `${d * 160}ms` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between border-t border-bone/10 bg-ink/30 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-bone/55">
        <span>
          {demo.responseLabel} <span className="text-bone">0.8 s</span>
        </span>
        <span className="flex items-center gap-1.5">
          {demo.qualifiedLabel}
          <span
            className={cn(
              "rounded-[2px] px-1.5 py-0.5 transition-colors duration-500",
              qualified ? "bg-solar text-ink" : "bg-bone/10 text-bone/50",
            )}
          >
            {qualified ? demo.qualifiedHigh : "···"}
          </span>
        </span>
      </div>
    </div>
  );
}