import { Container, Stack } from "@mantine/core";
import { AboutAccordion } from "./accordion";
import { ProfileCard, ProfileLink } from "./profile";
import {
  IconBrandGithub,
  IconBrandDiscord,
  IconBrandX,
} from "@tabler/icons-react";

const links: ProfileLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/wadaa15108",
    icon: IconBrandGithub,
  },
  {
    label: "Discord",
    href: "https://discord.com/channels/@me/ashisuke1139",
    icon: IconBrandDiscord,
  },
  {
    label: "Twitter",
    href: "https://x.com/ashisuke_vr",
    icon: IconBrandX,
  },
];

export const AboutPage = () => {
  return (
    <Container size="lg" style={{ padding: "40px 0", maxWidth: "1200px" }}>
      <Stack gap={60} align="center" justify="center">
        <Stack mt={20}>
          <ProfileCard
            avatarSrc="/cat.jpg"
            name="あしすけ"
            role="フロントエンドエンジニア"
            description="フロントエンド技術に興味がある一般人です。VRで遊んだり、気が向いたらプログラミングをしています。"
            links={links}
          />
        </Stack>

        <Stack w="100%" gap={12}>
          <AboutAccordion
            title="Tech Stack"
            items={[
              "TypeScript",
              "React",
              "Next.js",
              "Node.js",
              "Mantine",
              "MUI（Material UI）",
              "Chakra UI",
            ]}
            defaultOpen
          />

          <AboutAccordion
            title="Certification - IT"
            items={[
              "基本情報技術者",
              "情報セキュリティマネジメント",
              "ITIL 4 Foundation",
              "AWS Certified Solutions Architect - Associate",
              "AWS Certified SysOps Administrator - Associate",
            ]}
            defaultOpen
          />

          <AboutAccordion
            title="Certification - Other"
            items={[
              "日商簿記検定試験 3級",
              "Word文書処理技能認定試験 1級",
              "Excel表計算技能認定試験 2級",
              "PowerPointプレゼンテーション技能認定試験 上級",
              "タイピング技能検定イータイピング・マスター 特級",
            ]}
            defaultOpen
          />

          <AboutAccordion
            title="Interest"
            items={[
              "ゲーム",
              "旅行",
              "音楽",
              "Web開発",
              "その他面白そうなこと全般",
            ]}
            defaultOpen
          />
        </Stack>
      </Stack>
    </Container>
  );
};
