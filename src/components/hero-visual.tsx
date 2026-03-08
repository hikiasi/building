import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export function HeroVisual() {
  const routePoints = [
    "Бесплатный выезд и консультация",
    "Фиксированная смета",
    "Официальный договор",
    "Дом готов точно в срок",
  ];

  return (
    <div className="relative mx-auto max-w-[38rem]">
      <div
        data-float
        className="absolute -left-2 top-4 z-20 hidden rounded-3xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_20px_40px_rgba(19,34,63,0.12)] md:block"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Срок</p>
        <p className="mt-1 text-xl font-bold text-[color:var(--color-navy)]">2 месяца</p>
      </div>

      <div
        data-float
        className="absolute -right-2 bottom-18 z-20 hidden rounded-3xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_20px_40px_rgba(19,34,63,0.12)] md:block"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Опыт</p>
        <p className="mt-1 text-xl font-bold text-[color:var(--color-navy)]">14 лет</p>
      </div>

      <Card className="relative overflow-hidden border-white/10 bg-[color:var(--color-navy)] p-6 text-white shadow-[0_36px_90px_rgba(19,34,63,0.3)] sm:p-8">
        <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[color:var(--color-accent)]/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-12 left-0 h-44 w-44 rounded-full bg-[#3b82f6]/10 blur-3xl" aria-hidden="true" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/70">
            <Sparkles className="size-4 text-[color:var(--color-accent)]" />
            Маршрут проекта без хаоса и лишних подрядчиков
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">
                Стройка под контролем
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight sm:text-[2rem]">
                От участка до готового дома по понятному сценарию
              </h3>

              <ol className="mt-6 space-y-4">
                {routePoints.map((point, index) => (
                  <li key={point} className="flex items-center gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-6 text-white/78 sm:text-base">{point}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-3 rounded-[28px] border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
              <div className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.05)_100%)] p-4">
                <p className="text-sm uppercase tracking-[0.2em] text-white/48">Фокус проекта</p>
                <p className="mt-2 text-lg font-semibold">Дом без стресса и сюрпризов</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[24px] border border-white/10 bg-black/10 p-4">
                  <p className="text-sm text-white/55">Пакет</p>
                  <p className="mt-1 text-xl font-semibold">От 20 000 ₽/м²</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-black/10 p-4">
                  <p className="text-sm text-white/55">Формат оплаты</p>
                  <p className="mt-1 text-xl font-semibold">Поэтапно</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
