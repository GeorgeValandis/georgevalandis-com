import Image from "next/image";

const SCREEN_WIDTH = 720;
const SCREEN_HEIGHT = 1564;

/** One iPhone frame for every raw app screenshot on the page, so radii and bezels match. */
export default function V2Device({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[13.5%/6.2%] bg-[#0b1114] p-[2.2%] shadow-[0_24px_48px_rgba(2,12,18,0.22)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={SCREEN_WIDTH}
        height={SCREEN_HEIGHT}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={sizes}
        className="block h-auto w-full rounded-[11.8%/5.4%]"
      />
    </div>
  );
}
