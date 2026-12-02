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
    <figure
      id={`video-${video.id}`}
      className={cn(
        "scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-30px_rgba(15,46,29,0.6)] ring-1 ring-line",
        featured && "rounded-3xl",
        className,
      )}
    >
      <video
        className="aspect-video w-full bg-forest object-cover"
        controls
        playsInline
        preload="none"
        poster={withBasePath(video.poster)}
        aria-label={video.title}
      >
        <source src={withBasePath(video.src)} type="video/mp4" />
        브라우저에서 영상을 재생할 수 없습니다.
      </video>
      <figcaption className={cn("p-5", featured && "sm:p-7")}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {video.place ? (
            <span className="rounded-full bg-river-soft px-2.5 py-1 text-river">{video.place}</span>
          ) : null}
          <span className="inline-flex items-center gap-1 text-muted">
            <Clock3 className="h-3.5 w-3.5" aria-hidden /> {video.duration}
          </span>
        </div>
        <p className={cn("mt-2 font-serif font-bold text-ink", featured ? "text-2xl sm:text-[1.7rem]" : "text-xl")}>
          {video.title}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-muted">{video.description}</p>
      </figcaption>
    </figure>
  );
}
