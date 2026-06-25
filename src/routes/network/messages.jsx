import { createFileRoute } from "@tanstack/react-router";
import { MessagesPage } from "#/pages/network/MessagesPage";

export const Route = createFileRoute("/network/messages")({
    head: () => ({ meta: [{ title: "Messages | Network | Cyra Labs" }] }),
    component: MessagesPage,
});
