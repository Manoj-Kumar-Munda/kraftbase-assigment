import org1 from "../assets/orgs/org-1.png";
import org2 from "../assets/orgs/org-2.png";
import org3 from "../assets/orgs/org-3.png";
import org4 from "../assets/orgs/org-4.png";
import org5 from "../assets/orgs/org-5.png";
import org6 from "../assets/orgs/org-6.png";
import org7 from "../assets/orgs/org-7.png";
import BodyText from "./body-text";

const orgs = [
  { id: 1, src: org1, alt: "Logo 1" },
  { id: 2, src: org2, alt: "Logo 2" },
  { id: 3, src: org3, alt: "Logo 3" },
  { id: 4, src: org4, alt: "Logo 4" },
  { id: 5, src: org5, alt: "Logo 5" },
  { id: 6, src: org6, alt: "Logo 6" },
  { id: 7, src: org7, alt: "Logo 7" },
];

export default function OrgMarquee() {
  return (
    <div className="mt-16 sm:mt-32 w-full max-w-5xl mx-auto px-4">
      <div className="flex w-full justify-center mb-8 sm:mb-15 px-2 sm:px-8">
        <div className="hero-divider flex items-center gap-3 sm:gap-6 w-full">
          <BodyText>
            Join <span className="text-foreground font-extrabold">4,000+ </span>
            Companies Already Grow
          </BodyText>
        </div>
      </div>

      <div
        className="relative flex overflow-hidden group gap-4 sm:gap-8 py-2 sm:py-4 w-full"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <div className="flex shrink-0 w-max gap-4 sm:gap-8 animate-marquee">
          {[...orgs, ...orgs].map((org, idx) => (
            <div
              key={`org1-${org.id}-${idx}`}
              className="flex items-center justify-center h-11 sm:h-15.5 px-3 sm:p-5 border border-gray-200/60 rounded-xl sm:rounded-2xl"
            >
              <img
                src={org.src}
                alt={org.alt}
                className="object-contain h-5 sm:h-auto"
              />
            </div>
          ))}
        </div>

        <div className="flex shrink-0 w-max gap-4 sm:gap-8 animate-marquee">
          {[...orgs, ...orgs].map((org, idx) => (
            <div
              key={`dup-${org.id}-${idx}`}
              className="flex items-center justify-center h-11 sm:h-15.5 px-3 sm:p-5 border border-gray-200/60 rounded-xl sm:rounded-2xl bg-gray-50/30"
            >
              <img
                src={org.src}
                alt={org.alt}
                className="object-contain h-5 sm:h-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
