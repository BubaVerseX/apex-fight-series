import type { ReactNode } from "react";

export default function PageHero({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="bg-grain relative overflow-hidden pb-14 pt-16 sm:pb-16 sm:pt-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(220,38,38,0.14), transparent 60%)" }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl text-white [overflow-wrap:anywhere] sm:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
