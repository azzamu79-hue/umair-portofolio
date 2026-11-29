import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** CSS aspect-ratio, e.g. "4 / 5". Ignored if `className` sets a height. */
  ratio?: string;
  position?: string;
  sizes: string;
  caption?: string;
  className?: string;
  preload?: boolean;
  dark?: boolean;
  /** Extra classes on the image frame, e.g. a fixed height instead of a ratio. */
  frameClassName?: string;
};

/** A documentary-style photo: cropped with object-fit, desaturated until hover, optional caption. */
export function Photo({
  src,
  alt,
  ratio,
  position = "center",
  sizes,
  caption,
  className = "",
  preload,
  dark,
  frameClassName = "",
}: Props) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <div
        className={`photo relative w-full overflow-hidden ${dark ? "bg-ash" : "bg-stone"} ${frameClassName}`}
        style={ratio ? { aspectRatio: ratio } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      {caption ? (
        <figcaption className={`label ${dark ? "text-muted" : "text-warm"}`}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
