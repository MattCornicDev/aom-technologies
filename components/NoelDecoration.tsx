import Image from "next/image";

type NoelDecorationProps = {
  src: string;
  width: number;
  height: number;
  className: string;
};

export default function NoelDecoration({
  src,
  width,
  height,
  className,
}: NoelDecorationProps) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      unoptimized
      draggable={false}
      className={`pointer-events-none absolute select-none ${className}`}
    />
  );
}
