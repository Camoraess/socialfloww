import {
  ABOUT_DIFFERENTIALS,
  ABOUT_PORTRAIT_SLOT,
  type ArtSlotItem,
} from '../data/portfolio';
import { ArtSlot } from './ArtSlot';
import { FourPointStar } from './FourPointStar';
import { MaskedHeading } from './MaskedHeading';

interface AboutSectionProps {
  onOpenArt: (item: ArtSlotItem) => void;
}

export function AboutSection({ onOpenArt }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#F7F1ED] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="animate-blob-a pointer-events-none absolute -right-28 top-16 h-[380px] w-[380px] rounded-[58%_42%_46%_54%/44%_58%_42%_56%] bg-[#F0A08C]/24"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 border-t border-[#5E4F4D]/12 pt-16 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Placeholder Slot */}
          <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
            <div className="relative">
              {/* Thin oval decorative frame behind portrait */}
              <div
                aria-hidden="true"
                className="oval-stroke pointer-events-none absolute -inset-4 hidden -rotate-3 md:block"
              />
              <ArtSlot item={ABOUT_PORTRAIT_SLOT} onOpen={onOpenArt} />
            </div>
          </div>

          {/* Bio and 3 Differentials */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-[#7C6A67]">
              <FourPointStar size={13} className="text-[#C4604F]" />
              <span>Sobre · Marketing e social media</span>
            </div>

            <MaskedHeading
              lines={['Prazer, eu sou a', '']}
              accentWord="Camila Moraes"
              className="font-display-title text-[clamp(2rem,4vw,3.3rem)] text-[#B85445]"
              accentClassName="text-[#C4604F] text-[1.28em] sm:text-[1.35em]"
            />

            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.75] text-[#5E4F4D]">
              Marketing e social media. Atualmente trabalho numa agência de marketing digital, organizando o dia a dia entre criação, sites e atendimento. Graduação em Marketing e MBA em Negócios Digitais e IA.
            </p>

            {/* 3 Differentials separated cleanly by hairlines (no nested card clutter) */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-[#5E4F4D]/12 border-y border-[#5E4F4D]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ABOUT_DIFFERENTIALS.map((item, idx) => (
                <div
                  key={item.number}
                  className={`py-6 sm:py-7 ${
                    idx === 0
                      ? 'sm:pr-6'
                      : idx === 1
                      ? 'sm:px-6'
                      : 'sm:pl-6'
                  }`}
                >
                  <p className="font-serif-accent text-2xl leading-none text-[#C4604F]">
                    {item.number}
                  </p>
                  <h3 className="mt-3 text-[15px] font-bold leading-snug text-[#3E312F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5E4F4D]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
