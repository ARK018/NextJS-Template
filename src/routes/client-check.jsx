import { createFileRoute } from "@tanstack/react-router";
import { ClientCheckPage } from "#/pages/ClientCheckPage";
export const Route = createFileRoute("/client-check")({
    validateSearch: (search) => ({
        email: search.email ?? "",
    }),
    component: ClientCheckPage,
});
