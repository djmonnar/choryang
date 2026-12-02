import { cn } from "@/lib/utils/cn";

/** 섹션 경계에 쓰는 물결. fill은 아래(또는 flip이면 위) 섹션의 배경색입니다. */
export function WaveDivider({
  className,
  fill = "currentColor",
  flip = false,
}: {
  className?: string;
  fill?: string;
  flip?: boolean;
}) {
  return (
    <svg
      className={cn("pointer-events-none block h-10 w-full sm:h-16", flip && "rotate-180", className)}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path fill={fill} opacity="0.4" d="M0 30c160 22 300 34 440 26s260-34 400-36 280 26 400 34 160-2 200-8v34H0z" />
      <path fill={fill} d="M0 48c120-26 240-38 360-30s240 40 360 42 240-30 360-40 240 4 360 22v38H0z" />
    </svg>
  );
}
