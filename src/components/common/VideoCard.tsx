import { Clock3 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { withBasePath } from "@/lib/utils/publicPath";
import type { SiteVideo } from "@/data/videos";

interface VideoCardProps {
  video: SiteVideo;
  className?: string;
  featured?: boolean;
}

export function VideoCard({ video, className, featured = false }: VideoCardProps) {
  return (
    <figure id={`video-${video.id}`} className={cn("scroll-mt-24 overflow-hidden rounded-lg border border-[#e4d9c5] bg-white shadow-sm", className)}>
      <video
        className="aspect-video w-full bg-[#14341f] object-cover"
        controls
        playsInline
        preload="none"
        poster={withBasePath(video.poster)}
        aria-label={video.title}
      >
        <source src={withBasePath(video.src)} type="video/mp4" />
        브라우저에서 영상을 재생할 수 없습니다.
      </video>
      <figcaption className={cn("p-4", featured && "sm:p-6")}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {video.place ? <span className="rounded bg-[#eef5fb] px-2 py-1 text-[#1e7894]">{video.place}</span> : null}
          <span className="inline-flex items-center gap-1 text-[#6d735f]">
            <Clock3 className="h-3.5 w-3.5" aria-hidden /> {video.duration}
          </span>
        </div>
        <p className={cn("mt-2 font-black text-[#203326]", featured ? "text-xl sm:text-2xl" : "text-lg")}>{video.title}</p>
        <p className="mt-1 text-sm leading-6 text-[#5e665d]">{video.description}</p>
      </figcaption>
    </figure>
  );
}
