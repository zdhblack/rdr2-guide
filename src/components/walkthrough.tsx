import { AlertTriangle, Info } from "lucide-react";
import type { WalkthroughStep } from "@/types/guide";

export function Walkthrough({ steps }: { steps: WalkthroughStep[] }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-parchment mb-6 flex items-center gap-2">
        <span className="h-1 w-5 rounded-full bg-gold" />
        详细流程
      </h2>

      <div className="relative space-y-0">
        {/* Timeline line */}
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-leather/60" />

        {steps.map((step, i) => (
          <div key={i} className="relative pl-10 pb-8 last:pb-0">
            {/* Step number dot */}
            <div className="absolute left-0 top-0.5 flex h-[31px] w-[31px] items-center justify-center rounded-full border-2 border-leather bg-ink text-xs font-bold text-gold">
              {i + 1}
            </div>

            {/* Step content */}
            <div>
              <h3 className="text-base font-semibold text-parchment mb-2">
                {step.title}
              </h3>
              <div className="text-sm text-dust/70 leading-relaxed whitespace-pre-line">
                {step.content}
              </div>

              {step.warning && (
                <div className="mt-3 flex items-start gap-2 rounded-md border border-crimson/30 bg-crimson/10 px-3 py-2.5 text-sm">
                  <AlertTriangle className="h-4 w-4 text-crimson-light flex-shrink-0 mt-0.5" />
                  <span className="text-parchment/80">{step.warning}</span>
                </div>
              )}

              {step.tip && (
                <div className="mt-3 flex items-start gap-2 rounded-md border border-sage/30 bg-sage/10 px-3 py-2.5 text-sm">
                  <Info className="h-4 w-4 text-sage flex-shrink-0 mt-0.5" />
                  <span className="text-parchment/70">{step.tip}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
