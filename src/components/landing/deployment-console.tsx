"use client";

import {useEffect, useId, useRef, useState} from "react";
import type {ConsoleScenario, LandingContent} from "@/lib/landing/content";

type ConsoleCopy = LandingContent["hero"]["console"];

interface DeploymentConsoleProps {
  copy: ConsoleCopy;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Signature hero element: an ambiguous customer problem goes in, a scoped,
 * governed system comes out — with a reasoning trace. Fully client-side and
 * deterministic (no model calls), so it stays fast, free, and offline-safe.
 */
export function DeploymentConsole({copy}: DeploymentConsoleProps) {
  const scenarios = copy.scenarios;
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<"running" | "done">("done");
  const [revealedTrace, setRevealedTrace] = useState<number>(
    scenarios[0]?.trace.length ?? 0
  );
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const outputId = useId();

  const active: ConsoleScenario = scenarios[activeIndex] ?? scenarios[0];

  function clearTimers() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }

  function runScenario(index: number) {
    clearTimers();
    setActiveIndex(index);

    const scenario = scenarios[index];
    if (!scenario) return;

    if (prefersReducedMotion()) {
      setPhase("done");
      setRevealedTrace(scenario.trace.length);
      return;
    }

    // Brief "deploying" state, then the trace reveals one step at a time.
    setPhase("running");
    setRevealedTrace(0);
    timers.current.push(
      setTimeout(() => {
        setPhase("done");
        scenario.trace.forEach((_, step) => {
          timers.current.push(
            setTimeout(() => setRevealedTrace(step + 1), step * 220)
          );
        });
      }, 420)
    );
  }

  // Initial state already shows the first scenario fully; just clean up any
  // in-flight reveal timers on unmount. (Animation plays when a chip is clicked.)
  useEffect(() => clearTimers, []);

  return (
    <div className="lp-console" id="console">
      <div className="lp-console__bar">
        <span className="lp-console__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lp-console__title">{copy.title}</span>
        <span className="lp-console__status" data-phase={phase}>
          <span className="lp-console__status-dot" aria-hidden="true" />
          {phase === "running" ? "deploying…" : copy.statusLabel}
        </span>
      </div>

      <div className="lp-console__body">
        <p className="lp-console__field-label">{copy.promptLabel}</p>
        <p className="lp-console__prompt" aria-live="polite">
          {active.prompt}
        </p>

        <div
          className="lp-console__picker"
          role="group"
          aria-label={copy.pickLabel}
        >
          {scenarios.map((scenario, index) => (
            <button
              key={scenario.id}
              type="button"
              className="lp-console__chip"
              aria-pressed={index === activeIndex}
              aria-controls={outputId}
              onClick={() => runScenario(index)}
            >
              {scenario.id}
            </button>
          ))}
        </div>

        <div
          className="lp-console__output"
          id={outputId}
          data-phase={phase}
          aria-busy={phase === "running"}
        >
          <dl className="lp-console__spec">
            <div>
              <dt>{copy.outputLabels.workflow}</dt>
              <dd>{active.firstWorkflow}</dd>
            </div>
            <div>
              <dt>{copy.outputLabels.integration}</dt>
              <dd className="lp-console__mono">{active.integration}</dd>
            </div>
            <div>
              <dt data-tone="guardrail">{copy.outputLabels.guardrail}</dt>
              <dd>{active.guardrail}</dd>
            </div>
            <div>
              <dt data-tone="metric">{copy.outputLabels.metric}</dt>
              <dd className="lp-console__mono">{active.metric}</dd>
            </div>
          </dl>

          <div className="lp-console__trace" aria-label={copy.outputLabels.trace}>
            <span className="lp-console__trace-label">
              {copy.outputLabels.trace}
            </span>
            <ol>
              {active.trace.map((step, index) => (
                <li
                  key={step}
                  className="lp-console__trace-step"
                  data-shown={index < revealedTrace}
                >
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="lp-console__footnote">{copy.footnote}</p>
      </div>
    </div>
  );
}
