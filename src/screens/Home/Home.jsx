import { DisplayTitle } from "../../components/DisplayTitle/DisplayTitle";
import { Eyebrow } from "../../components/Eyebrow/Eyebrow";
import { HeroImage } from "../../components/HeroImage/HeroImage";
import { MetaLine } from "../../components/MetaLine/MetaLine";
import { ScreenHeader } from "../../components/ScreenHeader/ScreenHeader";
import { TouchPrompt } from "../../components/TouchPrompt/TouchPrompt";
import { mediaUrl } from "../../data/mediaUrl";
import styles from "./Home.module.css";

export function Home({ exhibition, onEnter }) {
  const {
    institution,
    room,
    status,
    space,
    title,
    titleLinesHome,
    subtitle,
    period,
    homeImage,
  } = exhibition;

  return (
    <div className={styles.home}>
      <HeroImage
        src={mediaUrl(homeImage?.src)}
        alt={homeImage?.alt ?? title}
        height={1920}
        scrim="fullscreen"
        contentGap={40}
        header={
          <div className={styles.header}>
            <ScreenHeader left={institution} right={room} />
          </div>
        }
      >
        <Eyebrow>{[status, space].filter(Boolean).join(" · ")}</Eyebrow>
        <DisplayTitle size="xl" lines={titleLinesHome}>
          {title}
        </DisplayTitle>
        <MetaLine size="l" tone="secondary" items={[subtitle, period]} />
        <div className={styles.prompt}>
          <TouchPrompt />
        </div>
      </HeroImage>
      <button
        type="button"
        className={styles.hit}
        aria-label="Entrar na exposição"
        onClick={onEnter}
      />
    </div>
  );
}
