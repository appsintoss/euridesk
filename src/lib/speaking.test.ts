import { describe, expect, it } from "vitest";
import { SPEAKING_TOPICS } from "./content";

describe("seminar duration", () => {
  it("allocates 45 minutes to topic A", () => {
    expect(SPEAKING_TOPICS.find((topic) => topic.id === "A")?.minutes).toBe(45);
  });
  it("allocates 45 minutes to topic B", () => {
    expect(SPEAKING_TOPICS.find((topic) => topic.id === "B")?.minutes).toBe(45);
  });
  it("allocates 60 minutes to topic C", () => {
    expect(SPEAKING_TOPICS.find((topic) => topic.id === "C")?.minutes).toBe(60);
  });
});