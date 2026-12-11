import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { profile, sections, experiences, projects } from "@/lib/data";
import Nav from "@/components/Nav";
import Eclipse from "@/components/Eclipse";
import ThirdContact from "@/components/ThirdContact";
import PhaseGlyph from "@/components/PhaseGlyph";
import { Gallery, Certificates } from "@/components/Lightbox";
import { MotionRoot, CopyEmail } from "@/components/Fx";

const wrap = "mx-auto max-w-360 px-5 md:px-10 lg:pl-16 lg:pr-24";
const phase = Object.fromEntries(sections.map((s) => [s.id, s]));
const featured = projects.filter((p) => p.image);
const others = projects.filter((p) => !p.image);

function Visit({ href, label = "Kunjungi" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="label group inline-flex items-center gap-2 border-b border-current/50 pb-1 transition-colors hover:border-current"
    >
      {label}
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden
      />
    </a>
  );
}

// Judul bagian dengan label fase di sisi kanan, satu garis dasar, di atas garis rambut.
function Head({ id, children }: { id: string; children: React.ReactNode }) {
  const s = phase[id];
  return (
    <div className="mb-12 flex items-end justify-between gap-6 border-b border-current/20 pb-6 md:mb-16">
      <h2 className="text-5xl leading-none tracking-[-0.02em] md:text-7xl">{children}</h2>
      <span className="measure mb-1.5 flex shrink-0 items-center gap-2.5 opacity-70">
        <PhaseGlyph cover={s.cover} id={`head-${id}`} />
        {s.contact}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <MotionRoot>
      <Nav />

      <main>
        {/* PELAT I: gerhana di layar pertama */}
        <section
          id="top"
          className={`${wrap} grid min-h-dvh items-center gap-x-16 gap-y-10 overflow-x-clip pb-24 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:pb-28`}
        >
          <figure className="mx-auto w-[68vw] max-w-[34rem] lg:order-2 lg:w-full">
            <Eclipse />
          </figure>

          <div className="lg:order-1">
            <h1 className="text-[clamp(3.5rem,8.6vw,8rem)] leading-[0.86] tracking-[-0.02em]">
              Febriel
              <br />
              <em>Mezia</em> Dinaldi
            </h1>
            <p className="mt-8 max-w-[30ch] text-xl leading-snug opacity-85 md:text-2xl">
              {profile.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#about"
                className="label inline-flex items-center gap-3 bg-light px-6 py-4 text-void transition-[gap] duration-300 ease-out-expo hover:gap-4"
              >
                Masuki gerhana <ArrowDown className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="label inline-flex items-center border border-light/60 px-6 py-4 transition-colors hover:border-light"
              >
                Kirim email
              </a>
            </div>
          </div>
        </section>

        {/* K1: TENTANG */}
        <section id="about" className={`${wrap} py-28 md:py-40`}>
          <Head id="about">Tentang</Head>
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-24">
            <div>
              <p className="max-w-[30ch] text-3xl leading-[1.3] tracking-[-0.01em] md:text-[2.5rem]">{profile.intro}</p>
              <div className="mt-12 max-w-[58ch] space-y-6 text-lg leading-relaxed opacity-80 md:text-xl">
                {profile.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <dl className="self-start border-t border-light/20">
              {profile.facts.map((f) => (
                <div key={f.label} className="border-b border-light/15 py-5">
                  <dt className="label opacity-70">{f.label}</dt>
                  <dd className="mt-2 text-xl leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* K2: PENGALAMAN */}
        <section id="experience" className={`${wrap} py-28 md:py-40`}>
          <Head id="experience">Pengalaman</Head>
          <ol>
            {experiences.map((exp) => (
              <li
                key={exp.title}
                className="grid gap-3 border-b border-light/15 py-10 first:pt-0 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.25fr)] md:gap-10"
              >
                <span className="measure pt-2 opacity-70">{exp.date}</span>
                <div>
                  <h3 className="text-3xl leading-tight">{exp.title}</h3>
                  <p className="mt-1 text-lg italic opacity-70">{exp.location}</p>
                </div>
                <div>
                  <p className="max-w-[60ch] text-lg leading-relaxed opacity-80">{exp.description}</p>
                  {exp.link && (
                    <div className="mt-6">
                      <Visit href={exp.link.href} label={exp.link.label} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* TOTALITAS: KARYA */}
        <section id="projects" className={`${wrap} py-28 md:py-40`}>
          <Head id="projects">Karya</Head>
          <ol className="grid gap-24 md:gap-32">
            {featured.map((p, i) => (
              <li key={p.title} className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-16">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={-1}
                  aria-hidden
                  className={`group block overflow-hidden border border-light/15 ${i % 2 ? "lg:order-2" : ""}`}
                >
                  <Image
                    src={p.image!}
                    alt=""
                    width={1920}
                    height={1200}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="aspect-16/10 w-full object-cover object-top opacity-85 grayscale transition-[opacity,scale] duration-700 ease-out-expo group-hover:scale-[1.015] group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </a>
                <div>
                  <p className="measure opacity-70">{p.meta}</p>
                  <h3 className="mt-4 text-4xl leading-none tracking-[-0.01em] md:text-6xl">{p.title}</h3>
                  <p className="mt-6 max-w-[44ch] text-lg leading-relaxed opacity-80">{p.description}</p>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                    <Visit href={p.link} label={`Kunjungi ${p.title}`} />
                    {p.repo && <Visit href={p.repo} label="Kode di GitHub" />}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="label mb-2 mt-28 opacity-70 md:mt-36">Karya lain</h3>
          <ul>
            {others.map((p) => (
              <li
                key={p.title}
                className="grid gap-4 border-b border-light/15 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline md:gap-10"
              >
                <div>
                  <h4 className="text-2xl leading-tight md:text-3xl">{p.title}</h4>
                  <p className="measure mt-2 opacity-70">{p.meta}</p>
                </div>
                <p className="max-w-[56ch] text-lg leading-relaxed opacity-75">{p.description}</p>
                <span className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
                  {p.link !== "#" && <Visit href={p.link} />}
                  {p.repo && <Visit href={p.repo} label="Kode di GitHub" />}
                  {p.link === "#" && !p.repo && <span className="label opacity-65">Belum dipublikasikan</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <ThirdContact />

        {/* SISI TERANG */}
        <div className="side-light">
          {/* K3: GALERI */}
          <section id="drawings" className={`${wrap} pb-28 pt-16 md:pb-40`}>
            <Head id="drawings">Galeri</Head>
            <Gallery />
          </section>

          {/* K4: SERTIFIKAT */}
          <section id="certificates" className={`${wrap} py-28 md:py-40`}>
            <Head id="certificates">Sertifikat</Head>
            <Certificates />
          </section>

          {/* TERANG: KONTAK */}
          <section id="contact" className={`${wrap} pb-16 pt-28 md:pt-40`}>
            <Head id="contact">Kontak</Head>
            <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-24">
              <div>
                <p className="max-w-[14ch] text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
                  Punya lowongan yang <em>cocok</em>?
                </p>
                <p className="mt-8 max-w-[40ch] text-xl opacity-75">
                  Saya siap untuk wawancara kapan saja. Silakan hubungi saya.
                </p>
                <div className="mt-12 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="label inline-flex items-center gap-3 bg-void px-6 py-4 text-light transition-[gap] duration-300 ease-out-expo hover:gap-4"
                  >
                    <Mail className="h-4 w-4" aria-hidden /> Kirim email
                  </a>
                  <CopyEmail
                    email={profile.email}
                    className="label inline-flex items-center gap-3 border border-void/50 px-6 py-4 transition-colors hover:border-void"
                  />
                  {profile.whatsapp && (
                    <a
                      href={`https://wa.me/${profile.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="label inline-flex items-center gap-3 border border-void/50 px-6 py-4 transition-colors hover:border-void"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
                    </a>
                  )}
                </div>
                <p className="measure mt-6 opacity-60">{profile.email}</p>
              </div>
              <div>
                <h3 className="label mb-2 opacity-70">Di tempat lain</h3>
                <ul>
                  {[
                    { name: "GitHub", href: profile.github, note: "Bilzebubb" },
                    { name: "Instagram", href: profile.instagram, note: "@febbbzzzzzzz" },
                    { name: "YouTube", href: profile.youtube, note: "@Bilzebubb" },
                  ].map((l) => (
                    <li key={l.name} className="border-b border-void/15 py-5">
                      <Visit href={l.href} label={l.name} />
                      <span className="measure mt-2 block normal-case! opacity-60">{l.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <footer className="label mt-28 flex flex-wrap justify-between gap-4 border-t border-void/20 pt-6 opacity-70 lg:mb-14">
              <span>
                © {new Date().getFullYear()} {profile.name}
              </span>
              <a href="#top" className="inline-flex items-center gap-2 hover:opacity-100">
                Kembali ke awal gerhana <ArrowUp className="h-3.5 w-3.5" aria-hidden />
              </a>
            </footer>
          </section>
        </div>
      </main>
    </MotionRoot>
  );
}
