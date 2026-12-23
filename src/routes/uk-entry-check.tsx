import { createFileRoute } from "@tanstack/react-router";
import UkEntryCheckPage from "@/features/uk-entry-check/UkEntryCheckPage";
import { COPY } from "@/features/uk-entry-check/copy";
import { breadcrumbLd, pageHead } from "@/lib/content";

export const Route = createFileRoute("/uk-entry-check")({
  head: () => pageHead(COPY.title, COPY.description, "/uk-entry-check", [breadcrumbLd([["홈", "/"], [COPY.title, "/uk-entry-check"]])]),
  component: UkEntryCheckPage,
});