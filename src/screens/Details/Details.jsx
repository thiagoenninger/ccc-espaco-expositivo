import { useMemo } from "react";
import { DisplayTitle } from "../../components/DisplayTitle/DisplayTitle";
import { Eyebrow } from "../../components/Eyebrow/Eyebrow";
import { Gallery } from "../../components/Gallery/Gallery";
import { HeroImage } from "../../components/HeroImage/HeroImage";
import { KioskButton } from "../../components/KioskButton/KioskButton";
import { MetaLine } from "../../components/MetaLine/MetaLine";
import { ScreenHeader } from "../../components/ScreenHeader/ScreenHeader";
import { SponsorFooter } from "../../components/SponsorFooter/SponsorFooter";
import { Synopsis } from "../../components/Synopsis/Synopsis";
import { mediaUrl } from "../../data/mediaUrl";
import { useImagePreload } from "../../hooks/useImagePreload";
import styles from "./Details.module.css";

export function Details({ exhibition, onBack }) {
  const {
    institution,
    room,
    status,
    title,
    titleLinesHero,
    curator,
    periodShort,
    heroImage,
    synopsisLead,
    synopsisBody,
    photos,
    sponsors,
  } = exhibition;
  const temSinopse = Boolean(synopsisLead) || synopsisBody.length > 0;

  const fotos = useMemo(
    () =>
      photos.map((p) => ({
        ...p,
        src: mediaUrl(p.src),
        thumb: mediaUrl(p.thumb),
      })),
    [photos],
  );
  const grupos = useMemo(
    () =>
      sponsors.map((g) => ({
        ...g,
        logos: g.logos.map((l) => ({ ...l, src: mediaUrl(l.src) })),
      })),
    [sponsors],
  );
  useImagePreload([
    mediaUrl(heroImage?.src),
    ...fotos.flatMap((p) => [p.src, p.thumb]),
    ...grupos.flatMap((g) => g.logos.map((l) => l.src)),
  ]);

  return (
    <div className={styles.details}>
      <HeroImage
        src={mediaUrl(heroImage?.src)}
        alt={heroImage?.alt ?? title}
        height={1180}
        scrim="hero"
        animateIn
        header={
          <ScreenHeader
            left={
              <KioskButton direction="back" onClick={onBack}>
                Início
              </KioskButton>
            }
            right={institution}
          />
        }
      >
        <div className={styles.heroText}>
          <Eyebrow tone="accent">
            {[status, room].filter(Boolean).join(" · ")}
          </Eyebrow>
          <DisplayTitle size="l" lines={titleLinesHero}>
            {title}
          </DisplayTitle>
          <MetaLine items={[curator && `Curadoria ${curator}`, periodShort]} />
        </div>
      </HeroImage>

      {temSinopse && (
        <div className={styles.synopsis}>
          <Synopsis lead={synopsisLead} body={synopsisBody} />
        </div>
      )}

      {fotos.length > 0 && (
        <div className={styles.gallery}>
          <Gallery photos={fotos} />
        </div>
      )}

      {grupos.length > 0 && (
        <div className={styles.footer}>
          <SponsorFooter groups={grupos} />
        </div>
      )}
    </div>
  );
}
