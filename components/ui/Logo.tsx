/* eslint-disable @next/next/no-img-element */
import { LOGO_SRC } from "@/lib/media";
/** Original logo — proportions locked (1481×590 source, cropped as on the website header). */
export function Logo({ height = 44, className = "" }: { height?: number; className?: string }) {
  return <img src={LOGO_SRC} alt="Terracotta — arts from nature" height={height} width={Math.round(height * 1481 / 590)} className={className} style={{ height, width: "auto" }} />;
}
