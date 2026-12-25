import Image from "next/image";

import { verifications, type VerificationItem } from "@/lib/content";

function VerificationIcon({ icon }: { icon: NonNullable<VerificationItem["icon"]> }) {
  const paths = {
    cardiac: (
      <>
        <path d="M2 10h3l1.8-4.2L9.4 15l2-6 1.4 2.5H17" />
      </>
    ),
    dna: (
      <>
        <path d="M6 2c0 5 8 5 8 10M14 2c0 5-8 5-8 10M6.8 5.5h6.4M6.8 8.5h6.4" />
      </>
    ),
    shield: (
      <>
        <path d="M10 2.5 16 5v5c0 4-2.6 6.5-6 7.5C6.6 16.5 4 14 4 10V5Z" />
        <path d="M7.4 9.8 9.3 11.7l3.4-3.6" />
      </>
    ),
    return: (
      <>
        <path d="M4 8a6 6 0 1 1 1.8 4.3" />
        <path d="M4 3.5V8h4.5" />
      </>
    ),
  } as const;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[icon]}
    </svg>
  );
}

const washes = [
  "bg-blush",
  "bg-sage",
  "bg-sand",
  "bg-mauve",
  "bg-ivory",
] as const;

const chipTones = [
  "border-rose-ink/30 bg-rose/25 text-rose-ink",
  "border-sage-ink/30 bg-sage-ink/10 text-sage-ink",
  "border-gold-ink/30 bg-gold-ink/10 text-gold-ink",
  "border-mauve-ink/30 bg-mauve-ink/10 text-mauve-ink",
  "border-plum/30 bg-plum/10 text-plum",
] as const;

export function RegistryStrip() {
  return (
    <section aria-label="Registry and verification" className="border-b border-stone bg-ivory">
      <div className="shell py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-px bg-stone sm:grid-cols-2 lg:grid-cols-5">
          {verifications.map((item, index) => (
            <div
              key={item.key}
              className={`flex items-start gap-2.5 px-4 py-5 transition-colors duration-300 last:sm:col-span-2 last:lg:col-span-1 ${
                washes[index % washes.length]
              }`}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt=""
                  width={384}
                  height={250}
                  sizes="36px"
                  className="h-9 w-9 shrink-0 rounded-full border border-stone object-cover"
                />
              ) : (
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                    chipTones[index % chipTones.length]
                  }`}
                >
                  <VerificationIcon icon={item.icon ?? "shield"} />
                </span>
              )}
              <span className="min-w-0">
                <span className="block min-h-[2.2em] text-[0.8125rem] uppercase leading-snug tracking-[0.12em] text-espresso">
                  {item.label}
                </span>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-espresso-muted">
                  {item.detail}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
