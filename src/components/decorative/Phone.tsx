import Image from "next/image";

/** A real app screenshot (public/app) in a plain phone frame. */
const Phone = ({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) => (
  <div
    className={`rounded-[46px] bg-[#070B1F] p-2.5 shadow-lift ring-1 ring-white/15 ${className}`}
  >
    <Image
      src={src}
      alt={alt}
      width={660}
      height={1435}
      priority={priority}
      className="block h-auto w-full rounded-[37px]"
    />
  </div>
);

export default Phone;
