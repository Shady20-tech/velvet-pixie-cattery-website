import { publishedValue, siteConfig } from "@/lib/site";

type AnnouncementItem = {
  text: string;
  visibility: string;
  allowWrap?: boolean;
};

const ticaRegistration = publishedValue(siteConfig.registrations.tica);

const items: AnnouncementItem[] = [
  { text: "TICA & CFA Registered Cattery", visibility: "" },
  ...(ticaRegistration
    ? [{ text: `Reg # ${ticaRegistration}`, visibility: "hidden xl:inline-flex" }]
    : []),
  { text: "Health-Tested Devon Rex & Sphynx", visibility: "hidden md:inline-flex" },
  {
    text: `No Scammers: Only contact @${siteConfig.domain}`,
    visibility: "",
    allowWrap: true,
  },
];

export function AnnouncementBar() {
  return (
    <div className="relative bg-aubergine text-ivory">
      <div className="shell flex min-h-9 items-center justify-center py-2">
        <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[0.8125rem] uppercase leading-relaxed tracking-[0.12em] text-ivory/85 sm:tracking-[0.14em]">
          {items.map((item, index) => (
            <span
              key={item.text}
              className={`items-center gap-2.5 ${item.visibility || "inline-flex"}`}
            >
              {index > 0 ? (
                <span aria-hidden="true" className="text-champagne/70">
                  ◆
                </span>
              ) : null}
              <span className={item.allowWrap ? "" : "whitespace-nowrap"}>{item.text}</span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
