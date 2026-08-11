import { describe, expect, it } from "vitest";
import {
  CARD_IMG_1,
  CARD_IMG_2,
  CARD_IMG_3,
  HERO_IMAGE,
  PROGRAMS,
  STATS,
  WHY_ITEMS,
} from "@/lib/data";

const IMAGES = { HERO_IMAGE, CARD_IMG_1, CARD_IMG_2, CARD_IMG_3 };

describe("image constants", () => {
  it.each(Object.entries(IMAGES))("%s is an https url", (_name, url) => {
    expect(url).toMatch(/^https:\/\//);
  });

  it("uses a distinct image per program card", () => {
    const cardImages = [CARD_IMG_1, CARD_IMG_2, CARD_IMG_3];
    expect(new Set(cardImages).size).toBe(cardImages.length);
  });
});

describe("STATS", () => {
  it("exposes four stats", () => {
    expect(STATS).toHaveLength(4);
  });

  it("has a non-empty value and label per stat", () => {
    for (const stat of STATS) {
      expect(stat.value.trim()).not.toBe("");
      expect(stat.label.trim()).not.toBe("");
    }
  });

  it("has unique labels, which are used as React keys", () => {
    const labels = STATS.map((s) => s.label);
    expect(new Set(labels).size).toBe(labels.length);
  });
});

describe("PROGRAMS", () => {
  it("exposes three programs", () => {
    expect(PROGRAMS).toHaveLength(3);
  });

  it("has unique titles, which are used as React keys", () => {
    const titles = PROGRAMS.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it.each(PROGRAMS.map((p) => [p.title, p] as const))(
    "%s has complete card fields",
    (_title, program) => {
      expect(program.title.trim()).not.toBe("");
      expect(program.desc.trim()).not.toBe("");
      expect(program.tag.trim()).not.toBe("");
      expect(program.img).toMatch(/^https:\/\//);
    },
  );

  it.each(PROGRAMS.map((p) => [p.title, p] as const))(
    "%s has complete detail fields",
    (_title, program) => {
      const { detail } = program;
      expect(detail.about.trim()).not.toBe("");
      expect(detail.duration.trim()).not.toBe("");
      expect(detail.level.trim()).not.toBe("");
      expect(detail.mentors.trim()).not.toBe("");
      expect(detail.topics.length).toBeGreaterThan(0);
      expect(detail.outcomes.length).toBeGreaterThan(0);
    },
  );

  it.each(PROGRAMS.map((p) => [p.title, p] as const))(
    "%s has unique topics and outcomes, which are used as React keys",
    (_title, program) => {
      const { topics, outcomes } = program.detail;
      expect(new Set(topics).size).toBe(topics.length);
      expect(new Set(outcomes).size).toBe(outcomes.length);
    },
  );

  it("only references icon names rendered by the program components", () => {
    // Mirrors the ICONS maps in ProgramsSection and ProgramModal.
    const renderable = ["Code2", "Paintbrush", "Users"];
    for (const program of PROGRAMS) {
      expect(renderable).toContain(program.iconName);
    }
  });
});

describe("WHY_ITEMS", () => {
  it("exposes five items", () => {
    expect(WHY_ITEMS).toHaveLength(5);
  });

  it("has unique titles, which are used as React keys", () => {
    const titles = WHY_ITEMS.map((i) => i.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("has a non-empty description per item", () => {
    for (const item of WHY_ITEMS) {
      expect(item.desc.trim()).not.toBe("");
    }
  });

  it("only references icon names rendered by WhySection", () => {
    // Mirrors the ICONS map in WhySection.
    const renderable = ["Rocket", "Star", "Globe", "Zap", "Heart"];
    for (const item of WHY_ITEMS) {
      expect(renderable).toContain(item.iconName);
    }
  });
});
