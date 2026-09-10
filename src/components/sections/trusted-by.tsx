import { Container } from "@/components/ui/container";
import { brandLogos } from "@/components/ui/brand-logos";

export function TrustedBy() {
  return (
    <section className="border-y border-border bg-muted/20 py-8" aria-label="Built for fast-moving teams">
      <Container>
        <p className="text-center text-[12px] font-[700] uppercase tracking-[0.1em] text-muted-foreground">
          Built for teams that move fast
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14 lg:gap-x-16">
          {brandLogos.map(({ name, Logo }) => (
            <li
              key={name}
              className="text-muted-foreground/60 transition-colors duration-200 hover:text-muted-foreground"
            >
              <span className="sr-only">{name}</span>
              <Logo />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
