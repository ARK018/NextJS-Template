import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "#/pages/network/DirectoryPage";

export const Route = createFileRoute("/network/directory")({
    head: () => ({ meta: [{ title: "Directory | Network | Cyra Labs" }] }),
    component: DirectoryPage,
});
