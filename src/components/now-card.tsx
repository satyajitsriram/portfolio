import Image from "next/image";
import { RelativeTime } from "@/components/relative-time";
import { WorkCard } from "@/components/work-card";
import { LABELS } from "@/content/site";
import { getLastPlayed } from "@/lib/spotify";

/** Spotify last-played card when Spotify env vars are set, otherwise the project card. */
export async function NowCard() {
  const track = await getLastPlayed();
  if (!track) return <WorkCard />;

  return (
    <div className="m-widget not-prose">
      <a
        href={track.url}
        target="_blank"
        rel="noreferrer"
        className="m-widget-card"
        aria-label={`${track.title}, ${track.artist}`}
      >
        <span className="m-widget-art">
          {track.image ? (
            <Image src={track.image} alt="" fill sizes="64px" className="object-cover" />
          ) : null}
        </span>
        <span className="m-widget-text">
          <span className="m-widget-title">{track.title}</span>
          <span className="m-widget-sub">{track.artist}</span>
          <span className="m-widget-detail">{track.album}</span>
        </span>
      </a>
      <div className="m-widget-foot">
        <span className={`m-widget-dot${track.isPlaying ? "" : " m-widget-dot--idle"}`} aria-hidden />
        {track.isPlaying ? (
          <span>{LABELS.nowPlaying}</span>
        ) : (
          <span>
            {LABELS.lastPlayed} {track.playedAt ? <RelativeTime iso={track.playedAt} /> : null}{" "}
            {LABELS.onSpotify}
          </span>
        )}
      </div>
    </div>
  );
}
