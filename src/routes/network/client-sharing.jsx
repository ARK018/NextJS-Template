import { createFileRoute } from "@tanstack/react-router";
import { ClientSharingPage } from "#/pages/network/ClientSharingPage";

export const Route = createFileRoute("/network/client-sharing")({
    head: () => ({ meta: [{ title: "Client Sharing | Network | Cyra Labs" }] }),
    component: ClientSharingPage,
});
