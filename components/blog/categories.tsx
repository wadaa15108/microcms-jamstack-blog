"use client";

import { Category } from "@/domain/blog";
import { Tabs } from "@mantine/core";
import { useState } from "react";

type Props = {
  categories: Category[];
  onChange?: (id: string | null) => void;
};

export const CategoryTabs = ({ categories, onChange }: Props) => {
  const [active, setActive] = useState<string | null>("all");

  const handleTabChange = (value: string | null) => {
    setActive(value);
    if (value && onChange) {
      onChange(value === "all" ? null : value);
    }
  };

  return (
    <Tabs
      value={active}
      onChange={handleTabChange}
      variant="pills"
      radius="xl"
      keepMounted={false}
      w="100%"
      style={{
        overflow: "scroll",
        msOverflowStyle: "none",
        scrollbarWidth: "none",
      }}
    >
      <Tabs.List justify="center" style={{ flexWrap: "nowrap" }}>
        <Tabs.Tab value="all" color="var(--mantine-color-text)">
          すべて
        </Tabs.Tab>
        {categories.map((cat) => (
          <Tabs.Tab
            key={cat.id}
            value={cat.id}
            color="var(--mantine-color-text)"
          >
            {cat.name}
          </Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs>
  );
};
