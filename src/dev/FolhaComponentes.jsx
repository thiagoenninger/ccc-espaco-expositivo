import { DisplayTitle } from "../components/DisplayTitle/DisplayTitle";
import { Eyebrow } from "../components/Eyebrow/Eyebrow";
import { HeroImage } from "../components/HeroImage/HeroImage";
import { KioskButton } from "../components/KioskButton/KioskButton";
import { LogoSlot } from "../components/LogoSlot/LogoSlot";
import { MetaLine } from "../components/MetaLine/MetaLine";
import { ScreenHeader } from "../components/ScreenHeader/ScreenHeader";
import { TouchPrompt } from "../components/TouchPrompt/TouchPrompt";
import { Stage } from "../stage/Stage";

const bloco = {
  padding: "0 72px",
  display: "flex",
  flexDirection: "column",
  gap: 24,
  marginBottom: 56,
};

export default function FolhaComponentes() {
  return (
    <Stage>
      <div style={{ height: "100%", overflow: "auto" }}>
        <HeroImage
          alt=""
          height={900}
          scrim="fullscreen"
          header={
            <ScreenHeader left="Centro Cultural de Cubatão" right="Sala 01" />
          }
        >
          <Eyebrow tone="accent">Em cartaz · Espaço Expositivo</Eyebrow>
          <DisplayTitle
            size="xl"
            lines={["Cubatão", "entre a serra", "e o mar"]}
          />
          <MetaLine size="l" tone="secondary">
            Fotografias 1950-2020 · 14 mar — 28 jun 2026
          </MetaLine>
          <TouchPrompt />
        </HeroImage>
        <div style={{ ...bloco, paddingTop: 72 }}>
          <KioskButton direction="back" onClick={() => {}}>
            Início
          </KioskButton>
          <KioskButton direction="forward" onClick={() => {}}>
            Avançar
          </KioskButton>
          <Eyebrow>Eyebrow muted m</Eyebrow>
          <Eyebrow tone="primary" size="s">
            Eyebrow primary s
          </Eyebrow>
          <DisplayTitle size="l" as="h2">
            Título l
          </DisplayTitle>
          <DisplayTitle size="m" as="h3">
            Título m — foto
          </DisplayTitle>
          <MetaLine>Curadoria Helena Prado · 14.03 — 28.06.2026</MetaLine>
          <div style={{ display: "flex", gap: 24 }}>
            <LogoSlot alt="Logo 1" />
            <LogoSlot alt="Logo 2" width={220} />
          </div>
        </div>
      </div>
    </Stage>
  );
}
