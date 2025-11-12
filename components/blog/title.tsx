import { Stack, Text, Divider } from "@mantine/core";

type Props = {
  title?: string;
  description?: string;
};

export const BlogTitle = ({
  title = "Blog",
  description = "日々の出来事や学習内容など",
}: Props) => {
  return (
    <Stack w="100%" align="start" gap="12px" pt="30px">
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: "-0.5px",
          margin: 0,
          color: "var(--mantine-color-text)",
        }}
      >
        {title}
      </h1>

      <Text size="lg" style={{ letterSpacing: "0.5px", lineHeight: 1.6 }}>
        {description}
      </Text>

      <Divider mt="20px" w="100%" />
    </Stack>
  );
};
