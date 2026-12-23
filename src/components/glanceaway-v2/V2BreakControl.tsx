import GlanceAwayHorizon from "@/components/GlanceAwayHorizon";
import V2Device from "@/components/glanceaway-v2/V2Device";
import Image from "next/image";

/**
 * The visitor's real worry is being interrupted. This section shows how a break arrives
 * (heads-up, snooze, waits during calls) and what the break itself looks like. No scroll effects.
 */
export default function V2BreakControl() {
  return (
    <section className="ga2-dark relative isolate overflow-hidden bg-[#06131c] text-white">
      <GlanceAwayHorizon className="-z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#06131c] via-[#06131c]/75 to-[#06131c]/30"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:px-8">
        <div>
          <h2 className="max-w-[16ch] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            A reminder that knows when to wait.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
            On Mac, a heads-up comes 30 seconds before each break. Not now? Push
            it back 5 or 10 minutes. On a video call, the break waits.
          </p>
          <div className="mt-10 max-w-[25rem] overflow-hidden rounded-[1.25rem] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <Image
              src="/apps/glanceaway/mac/heads-up.webp"
              alt="GlanceAway heads-up on Mac: screen break coming up, with +5 min, +10 min and Break now."
              width={752}
              height={276}
              loading="lazy"
              sizes="25rem"
              className="block h-auto w-full"
            />
          </div>
        </div>

        <figure className="mx-auto w-[64%] max-w-[17.5rem] lg:w-[62%]">
          <V2Device
            src="/apps/glanceaway/screens/ios-break.webp"
            alt="GlanceAway eye break on iPhone: a 20-second countdown asking you to look at the farthest thing you can see."
            sizes="17.5rem"
            className="shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
          />
          <figcaption className="mt-6 text-center text-base text-white/75">
            Then twenty seconds, far away.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
