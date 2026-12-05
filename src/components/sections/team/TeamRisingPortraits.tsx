import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role?: string; imageSrc: string; imageAlt?: string };

type TeamRisingPortraitsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Member[];
  ariaLabel?: string;
  className?: string;
};

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

const Portrait = ({ item, index, reduce }: { item: Member; index: number; reduce: boolean | null }) => {
  const kit = useKitMotion();
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <motion.li ref={ref} initial={reduce ? "show" : "hide"} animate={reduce || (inView && ready) ? "show" : "hide"} className="flex min-w-0 flex-col gap-4">
      <motion.div
        variants={{ hide: { clipPath: "inset(100% 0% 0% 0% round var(--radius-image))" }, show: { clipPath: "inset(0% 0% 0% 0% round var(--radius-image))" } }}
        transition={{ duration: kit.slow, ease: kit.ease, delay: (index % 4) * 0.08 }}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-image)]"
      >
        <MotionMedia
          src={item.imageSrc}
          alt={item.imageAlt ?? item.name}
          loading="lazy"
          decoding="async"
          variants={{ hide: { scale: 1.12 }, show: { scale: 1 } }}
          transition={{ duration: kit.slow * 1.3, ease: kit.ease, delay: (index % 4) * 0.08 }}
          className="absolute inset-0 size-full object-cover"
        />
      </motion.div>
      <div className="flex flex-col gap-1">
        <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.05] [overflow-wrap:anywhere]">{item.name}</h3>
        {item.role && <p className="text-[length:var(--text-label)] text-muted-foreground [overflow-wrap:anywhere]">{item.role}</p>}
      </div>
    </motion.li>
  );
};

const TeamRisingPortraits = ({
  tag = "Studio",
  title = "The makers",
  description = "A small team of glass casters, mould makers and one very patient polisher.",
  items = [
    { name: "Lucia Ferreira", role: "Founder, caster", imageSrc: px(1239291) },
    { name: "Jonas Reid", role: "Mould maker", imageSrc: px(220453) },
    { name: "Priya Nair", role: "Colour and glass", imageSrc: px(7006690) },
    { name: "Daan Visser", role: "Finishing", imageSrc: px(10960029) },
  ],
  ariaLabel,
  className,
}: TeamRisingPortraitsProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {tag && <p className="text-[length:var(--text-label)] text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">{tag}</p>}
          <IndentTitle text={title} className="text-[length:var(--text-h1)] lg:col-span-5 lg:col-start-4" />
          {description && <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:self-end">{description}</p>}
        </div>
        <motion.div aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "0px 0px -6% 0px" }} transition={{ duration: kit.slow, ease: kit.ease }} className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border" />
        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, index) => (
            <Portrait key={index} item={item} index={index} reduce={reduce} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamRisingPortraits;
