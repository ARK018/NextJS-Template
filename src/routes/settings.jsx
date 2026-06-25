import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/settings")({ component: Settings });
function Settings() {
    return <main className="page-wrap px-4 py-12"/>;
}
