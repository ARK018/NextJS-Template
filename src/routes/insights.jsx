import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "#/pages/InsightsPage";
export const Route = createFileRoute("/insights")({
    head: () => ({ meta: [{ title: "Insights | Cyra Labs" }] }),
    component: InsightsPage,
});
