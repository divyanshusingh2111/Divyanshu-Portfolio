import Image, { type ImageProps } from "next/image";

/** The DS monogram: ink strokes on light, ivory strokes on dark. */
export function Monogram({ className = "", ...props }: Omit<ImageProps, "src" | "alt">) {
  const alt = "Divyanshu Singh monogram";
  return (
    <>
      <Image {...props} src="/design-assets/logo-monogram.png" alt={alt} className={`${className} dark:hidden`} />
      <Image {...props} src="/design-assets/logo-monogram-dark.png" alt={alt} className={`${className} hidden dark:block`} />
    </>
  );
}
