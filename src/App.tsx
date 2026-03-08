import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Mail,
  MapPinned,
  MoveRight,
  PhoneCall,
  Quote,
  Ruler,
  Star,
  House,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { HeroVisual } from "@/components/hero-visual";
import { ProjectPreview } from "@/components/project-preview";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { formatPhoneValue, getFormErrors, type FormState } from "@/form-utils";
import {
  advantageIcons,
  advantages,
  COMPANY,
  heroBullets,
  navigation,
  painPoints,
  portfolioProjects,
  principles,
  processSteps,
  reviews,
  services,
} from "@/site-data";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [thanksOpen, setThanksOpen] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    consent: false,
  });

  const errors = getFormErrors(form);
  const schemaMarkup = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.email,
    areaServed: COMPANY.location,
    description:
      "Строительство домов, коттеджей, дач и кровельные работы по фиксированной смете и договору.",
    openingHours: "Mo-Sa 09:00-19:00",
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.points.join(", "),
      },
    })),
  });

  useEffect(() => {
    const updateStickyVisibility = () => {
      const totalScrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = totalScrollableHeight > 0 ? window.scrollY / totalScrollableHeight : 0;
      setStickyVisible(ratio > 0.5);
    };

    updateStickyVisibility();
    window.addEventListener("scroll", updateStickyVisibility, { passive: true });
    window.addEventListener("resize", updateStickyVisibility);

    return () => {
      window.removeEventListener("scroll", updateStickyVisibility);
      window.removeEventListener("resize", updateStickyVisibility);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      return;
    }

    let observer: IntersectionObserver | null = null;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-item]",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 },
      );

      gsap.to("[data-float]", {
        y: -10,
        x: 4,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.28,
      });

      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      targets.forEach((target) => gsap.set(target, { opacity: 0, y: 34 }));
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          gsap.to(entry.target, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" });
          observer?.unobserve(entry.target);
        });
      });
      targets.forEach((target) => observer?.observe(target));
    }, rootRef);

    return () => {
      observer?.disconnect();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!thanksOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setThanksOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [thanksOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentErrors = getFormErrors(form);
    setTouched({ name: true, phone: true, email: true, consent: true });
    if (Object.keys(currentErrors).length > 0) return;
    setThanksOpen(true);
    setForm({ name: "", phone: "", email: "", consent: false });
    setTouched({});
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[color:var(--color-shell)] text-[color:var(--color-ink)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaMarkup }} />

      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/86 backdrop-blur-xl">
        <div className="container-shell flex min-h-18 items-center justify-between gap-4 py-3">
          <a href="#hero" className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-accent),var(--color-accent-strong))] shadow-[0_16px_28px_rgba(232,114,12,0.25)]">
              <House className="size-5 text-white" />
            </span>
            <span>
              <span className="block font-display text-base text-[color:var(--color-navy)]">{COMPANY.name}</span>
              <span className="block text-xs text-slate-500">Дома и кровля по договору</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 xl:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-[color:var(--color-navy)]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={`tel:${COMPANY.phoneHref}`}
              className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[color:var(--color-navy)] shadow-[0_8px_24px_rgba(20,33,63,0.06)] sm:inline-flex"
            >
              <PhoneCall className="size-4 text-[color:var(--color-accent)]" />
              {COMPANY.phoneDisplay}
            </a>
            <Button className="px-5 sm:px-6" onClick={() => scrollToId("cta")}>
              Оставить заявку
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="hero" className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-28">
          <div className="hero-backdrop absolute inset-0" aria-hidden="true" />
          <div className="section-orb section-orb--warm absolute left-0 top-24" aria-hidden="true" />
          <div className="section-orb section-orb--navy absolute right-0 top-10" aria-hidden="true" />
          <div className="container-shell grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] lg:items-center">
            <div className="relative z-10">
              <div
                data-hero-item
                className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-line)] bg-white/80 px-4 py-2 text-sm font-semibold text-[color:var(--color-navy)] shadow-[0_10px_30px_rgba(20,33,63,0.06)] backdrop-blur"
              >
                <CheckCircle2 className="size-4 text-[color:var(--color-accent)]" />
                Дом под ключ за 2 месяца по договору и фиксированной смете
              </div>
              <h1
                data-hero-item
                className="mt-6 max-w-[12ch] font-display text-[2.7rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--color-navy)] sm:text-[4.2rem] lg:text-[5.1rem]"
              >
                Строительство дома без стресса и сюрпризов
              </h1>
              <p data-hero-item className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Дом под ключ от 20 000 ₽/м². Покажем готовые дома, рассчитаем стоимость бесплатно и возьмём на себя весь проект: от коробки до кровли и инженерии.
              </p>
              <div data-hero-item className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" className="min-w-[16rem]" onClick={() => scrollToId("cta")}>
                  Рассчитать стоимость дома
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="min-w-[16rem] border-slate-200 bg-white/88"
                  onClick={() => scrollToId("portfolio")}
                >
                  Посмотреть построенные дома
                </Button>
              </div>
              <div data-hero-item className="mt-8 grid gap-3 sm:grid-cols-2">
                {heroBullets.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[22px] border border-white/75 bg-white/88 px-4 py-4 shadow-[0_14px_36px_rgba(20,33,63,0.06)] backdrop-blur"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[color:var(--color-success)]" />
                    <p className="text-sm leading-6 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
              <div data-hero-item className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "14 лет", value: "строим дома и кровли" },
                  { label: "2 месяца", value: "реальный срок на дом" },
                  { label: "1 договор", value: "одна команда за всё" },
                ].map((stat) => (
                  <Card key={stat.label} className="rounded-[24px] p-5">
                    <p className="font-display text-2xl text-[color:var(--color-navy)]">{stat.label}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{stat.value}</p>
                  </Card>
                ))}
              </div>
            </div>
            <div data-hero-item className="relative z-10">
              <HeroVisual />
            </div>
          </div>
        </section>

        <section id="pain" className="lazy-section bg-white">
          <div className="container-shell py-18 sm:py-24">
            <SectionHeading
              kicker="Боль клиента"
              title="Почему строительство дома часто превращается в стресс"
              description="Мы точно знаем этот рынок: людям приходится бороться не только за дом мечты, но и за прозрачность сметы, сроки и ответственность подрядчика."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              {painPoints.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} data-reveal className="h-full rounded-[28px] p-6">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[color:var(--color-sand)] text-[color:var(--color-accent)]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-[color:var(--color-navy)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                  </Card>
                );
              })}
            </div>
            <Card
              data-reveal
              className="mt-8 rounded-[28px] border-[color:var(--color-line)] bg-[color:var(--color-sand)] p-6 sm:p-8"
            >
              <p className="text-base leading-7 text-[color:var(--color-navy)] sm:text-lg">
                «Мы построили десятки домов и точно знаем, как избежать всех этих проблем»
              </p>
            </Card>
          </div>
        </section>

        <section id="solution" className="lazy-section bg-[color:var(--color-sand)]">
          <div className="container-shell py-18 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div data-reveal>
                <SectionHeading
                  kicker="Стройка без стресса"
                  title="Мы сделали строительство дома понятным и контролируемым"
                  description="Наша задача не просто построить дом, а провести вас через проект спокойно: с ясной стоимостью, зафиксированными сроками и одной командой, которая отвечает за результат."
                />
                <Card className="mt-8 overflow-hidden rounded-[32px] bg-[color:var(--color-navy)] p-7 text-white shadow-[0_26px_80px_rgba(19,34,63,0.24)] sm:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/45">AIDA-формула</p>
                  <p className="mt-5 text-lg leading-8 text-white/82">
                    Вместо рынка со сметой «примерно» и сроками «постараемся» вы получаете понятный маршрут: бесплатный выезд, прозрачный расчёт, официальный договор, закупку материалов и слаженную стройку без распада ответственности между подрядчиками.
                  </p>
                </Card>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {principles.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Card key={item.title} data-reveal className="rounded-[28px] p-6 sm:p-7">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[color:var(--color-sand)] text-[color:var(--color-accent)]">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-[color:var(--color-navy)]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section id="services" className="lazy-section bg-white">
          <div className="container-shell py-18 sm:py-24">
            <SectionHeading
              kicker="Что мы делаем"
              title="Строим дома и делаем всё, что нужно для жизни в них"
              description="Не нужно искать отдельно кровельщиков, электриков, сантехников и отделочников. Проект движется быстрее, когда за него отвечает одна команда."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <Card key={service.title} data-reveal className="flex h-full flex-col rounded-[28px] p-6">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[color:var(--color-sand)] text-[color:var(--color-accent)]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-[color:var(--color-navy)]">{service.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--color-accent)]">{service.price}</p>
                    <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <ChevronRight className="mt-1 size-4 shrink-0 text-[color:var(--color-accent)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>
            <Card
              data-reveal
              className="mt-8 flex flex-col gap-5 rounded-[32px] border-[color:var(--color-line)] bg-[linear-gradient(135deg,var(--color-sand),#fffdf7)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8"
            >
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Ключевой акцент</p>
                <h3 className="mt-3 text-2xl font-semibold text-[color:var(--color-navy)]">
                  Одна команда выполняет всё: один договор, один ответственный, один понятный результат
                </h3>
              </div>
              <Button onClick={() => scrollToId("cta")}>
                Получить расчёт проекта
                <MoveRight className="size-4" />
              </Button>
            </Card>
          </div>
        </section>

        <section id="portfolio" className="lazy-section relative overflow-hidden bg-[color:var(--color-navy)]">
          <div className="section-orb section-orb--warm absolute -left-16 top-16 opacity-70" aria-hidden="true" />
          <div className="section-orb section-orb--navy absolute right-0 top-0 opacity-60" aria-hidden="true" />
          <div className="container-shell py-18 sm:py-24">
            <SectionHeading
              kicker="Портфолио"
              title="Посмотрите дома, которые мы уже построили"
              description="Блок доверия должен быть максимально предметным. Здесь показаны типовые сценарии наших объектов, а на консультации мы пригласим вас увидеть реальные дома лично."
              invert
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
              {portfolioProjects.map((project, index) => (
                <Card
                  key={`${project.title}-${project.location}`}
                  data-reveal
                  className="overflow-hidden rounded-[30px] border-white/10 bg-white/8 p-4 text-white shadow-[0_20px_60px_rgba(5,12,24,0.22)] backdrop-blur"
                >
                  <ProjectPreview
                    title={project.title}
                    location={project.location}
                    area={project.area}
                    packageType={project.packageType}
                    index={index}
                  />
                  <div className="p-3 sm:p-4">
                    <div className="mt-1 flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-white/55">
                      <span className="rounded-full border border-white/10 px-3 py-1">{project.area}</span>
                      <span className="rounded-full border border-white/10 px-3 py-1">{project.packageType}</span>
                      <span className="rounded-full border border-white/10 px-3 py-1">{project.duration}</span>
                    </div>
                    <p className="mt-5 text-base leading-7 text-white/72">{project.description}</p>
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-white/65">
                        <MapPinned className="size-4 text-[color:var(--color-accent)]" />
                        {project.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-white/65">
                        <Ruler className="size-4 text-[color:var(--color-accent)]" />
                        {project.area}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="lazy-section bg-white">
          <div className="container-shell py-18 sm:py-24">
            <SectionHeading
              kicker="Как мы работаем"
              title="Как проходит строительство вашего дома"
              description="Процесс должен быть прозрачным ещё до старта. Поэтому каждый этап понятен заранее: от первой заявки до сдачи дома по договору."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <Card key={step.title} data-reveal className="relative rounded-[30px] p-6 sm:p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-[color:var(--color-navy)] text-base font-semibold text-white">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-[color:var(--color-navy)]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="why-us" className="lazy-section bg-[color:var(--color-sand)]">
          <div className="container-shell py-18 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div data-reveal>
                <SectionHeading
                  kicker="Почему доверяют"
                  title="Почему нам доверяют строительство дома"
                  description="Главное отличие здесь не в красивых формулировках, а в снижении риска для клиента: понятная цена, короткий цикл, официальный договор и реальная ответственность."
                />
                <Card className="mt-8 rounded-[32px] border-[color:var(--color-line)] bg-white p-7 sm:p-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {[
                      { value: "14 лет", label: "опыта в строительстве" },
                      { value: "20 000 ₽/м²", label: "стартовая стоимость" },
                      { value: "2 месяца", label: "типовой срок на дом" },
                      { value: "1 команда", label: "ведёт весь объект" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-3xl text-[color:var(--color-navy)]">{stat.value}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {advantages.map((item, index) => {
                  const Icon = advantageIcons[index];
                  return (
                    <Card key={item} data-reveal className="rounded-[26px] p-5">
                      <div className="flex items-start gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--color-sand)] text-[color:var(--color-accent)]">
                          <Icon className="size-5" />
                        </span>
                        <p className="text-sm leading-7 text-slate-700">{item}</p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="lazy-section bg-white">
          <div className="container-shell py-18 sm:py-24">
            <SectionHeading
              kicker="Отзывы"
              title="Что говорят клиенты, которые уже построили с нами"
              description="Социальное доказательство здесь работает только тогда, когда отзывы живые, предметные и привязаны к реальным видам работ."
              align="center"
            />
            <div className="mt-12 grid gap-5 xl:grid-cols-3">
              {reviews.map((review) => (
                <Card key={review.title} data-reveal className="h-full rounded-[30px] p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[color:var(--color-accent)]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="size-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="size-8 text-[color:var(--color-line)]" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-8 text-[color:var(--color-navy)]">{review.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{review.body}</p>
                  <div className="mt-8 border-t border-slate-200 pt-5">
                    <p className="font-semibold text-[color:var(--color-navy)]">{review.author}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{review.meta}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="lazy-section relative overflow-hidden bg-[linear-gradient(180deg,#fff7ef_0%,#fffdf9_100%)]">
          <div className="section-orb section-orb--warm absolute left-0 top-16 opacity-70" aria-hidden="true" />
          <div className="container-shell py-18 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div data-reveal>
                <SectionHeading
                  kicker="Финальный CTA"
                  title="Получите бесплатный расчёт стоимости строительства вашего дома"
                  description="Консультация бесплатная и ни к чему не обязывает. Мы ответим на вопросы, подскажем по бюджету и при необходимости договоримся о бесплатном выезде на участок."
                />
              </div>
              <Card data-reveal className="rounded-[34px] p-6 shadow-[0_30px_80px_rgba(232,114,12,0.12)] sm:p-8">
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[color:var(--color-navy)]">Имя</label>
                    <Input id="name" value={form.name} placeholder="Введите ваше имя" autoComplete="name" onBlur={() => setTouched((c) => ({ ...c, name: true }))} onChange={(event) => setForm((c) => ({ ...c, name: event.target.value }))} aria-invalid={Boolean(touched.name && errors.name)} />
                    {touched.name && errors.name ? <p className="mt-2 text-sm text-rose-600">{errors.name}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[color:var(--color-navy)]">Телефон</label>
                    <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} placeholder="Чтобы мы могли вам позвонить" onBlur={() => setTouched((c) => ({ ...c, phone: true }))} onChange={(event) => setForm((c) => ({ ...c, phone: formatPhoneValue(event.target.value) }))} aria-invalid={Boolean(touched.phone && errors.phone)} />
                    {touched.phone && errors.phone ? <p className="mt-2 text-sm text-rose-600">{errors.phone}</p> : <p className="mt-2 text-sm text-slate-500">Формат: +7 (___) ___-__-__</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[color:var(--color-navy)]">Email</label>
                    <Input id="email" type="email" autoComplete="email" value={form.email} placeholder="Для отправки расчёта стоимости" onBlur={() => setTouched((c) => ({ ...c, email: true }))} onChange={(event) => setForm((c) => ({ ...c, email: event.target.value }))} aria-invalid={Boolean(touched.email && errors.email)} />
                    {touched.email && errors.email ? <p className="mt-2 text-sm text-rose-600">{errors.email}</p> : null}
                  </div>
                  <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-6 text-slate-600">
                    <Checkbox checked={form.consent} onBlur={() => setTouched((c) => ({ ...c, consent: true }))} onChange={(event) => setForm((c) => ({ ...c, consent: event.target.checked }))} />
                    <span>Соглашаюсь на обработку персональных данных для обратной связи и расчёта стоимости строительства.</span>
                  </label>
                  {touched.consent && errors.consent ? <p className="text-sm text-rose-600">{errors.consent}</p> : null}
                  <Button type="submit" size="lg" className="w-full">
                    Получить бесплатный расчёт
                    <ArrowRight className="size-4" />
                  </Button>
                  <p className="text-sm leading-6 text-slate-500">Консультация бесплатная и ни к чему не обязывает. Мы не передаём ваши данные третьим лицам.</p>
                </form>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="bg-[color:var(--color-navy)] text-white">
        <div className="container-shell py-12 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-accent),var(--color-accent-strong))]">
                  <House className="size-5 text-white" />
                </span>
                <span>
                  <span className="block font-display text-lg">{COMPANY.name}</span>
                  <span className="block text-sm text-white/55">Дома, кровля и инженерия одной командой</span>
                </span>
              </div>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/68">
                Строим дома, коттеджи и дачи по фиксированной смете, выполняем кровельные и инженерные работы, показываем реальные объекты перед стартом проекта.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Контакты</h2>
              <a className="flex items-center gap-3 text-sm text-white/80 hover:text-white" href={`tel:${COMPANY.phoneHref}`}>
                <PhoneCall className="size-4 text-[color:var(--color-accent)]" />
                {COMPANY.phoneDisplay}
              </a>
              <a className="flex items-center gap-3 text-sm text-white/80 hover:text-white" href={`mailto:${COMPANY.email}`}>
                <Mail className="size-4 text-[color:var(--color-accent)]" />
                {COMPANY.email}
              </a>
              <p className="flex items-center gap-3 text-sm text-white/68">
                <MapPinned className="size-4 text-[color:var(--color-accent)]" />
                {COMPANY.location}
              </p>
              <p className="flex items-center gap-3 text-sm text-white/68">
                <Clock3 className="size-4 text-[color:var(--color-accent)]" />
                {COMPANY.schedule}
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Навигация</h2>
              <div className="grid gap-3 text-sm text-white/75">
                {navigation.map((item) => (
                  <a key={item.href} href={item.href} className="hover:text-white">
                    {item.label}
                  </a>
                ))}
                <a href="#policy" className="hover:text-white">
                  Политика конфиденциальности
                </a>
              </div>
            </div>
          </div>
          <div id="policy" className="mt-10 border-t border-white/10 pt-6 text-sm leading-7 text-white/55">
            Отправляя форму, вы соглашаетесь на обработку персональных данных для связи по заявке. Контактные данные и реквизиты компании можно дополнить перед публикацией.
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3 border-t border-white/80 bg-white/92 px-4 pb-[calc(env(safe-area-inset-bottom)+0.9rem)] pt-3 shadow-[0_-18px_50px_rgba(20,33,63,0.14)] backdrop-blur-xl">
          <Button className="w-full" onClick={() => scrollToId("cta")}>
            Получить бесплатный расчёт
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-6 z-40 mx-auto hidden max-w-5xl px-6 transition-all duration-300 md:block",
          stickyVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        )}
      >
        <Card className="pointer-events-auto flex items-center justify-between gap-5 rounded-full border border-white/70 bg-white/92 px-6 py-4 shadow-[0_24px_50px_rgba(20,33,63,0.15)] backdrop-blur-xl">
          <div>
            <p className="text-sm font-semibold text-[color:var(--color-navy)]">
              Бесплатно рассчитаем стоимость и подскажем следующий шаг по проекту
            </p>
            <p className="text-sm text-slate-500">Ответим в течение 10 минут</p>
          </div>
          <Button onClick={() => scrollToId("cta")}>Получить бесплатный расчёт</Button>
        </Card>
      </div>

      {thanksOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(15,23,42,0.55)] px-4 backdrop-blur-sm">
          <Card className="w-full max-w-md rounded-[32px] p-7 text-center sm:p-8">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[color:var(--color-sand)] text-[color:var(--color-success)]">
              <CheckCircle2 className="size-8" />
            </div>
            <h2 className="mt-5 font-display text-3xl text-[color:var(--color-navy)]">Спасибо!</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Мы свяжемся с вами в течение 10 минут, уточним детали и предложим удобное время для консультации.
            </p>
            <Button className="mt-7 w-full" onClick={() => setThanksOpen(false)}>
              Вернуться на сайт
            </Button>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

export default App;
