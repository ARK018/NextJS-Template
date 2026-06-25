import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "#/pages/LoginPage";
function SignInRoute() {
    const handleSuccess = () => {
        window.location.href = "/insights";
    };
    return <LoginPage onSuccess={handleSuccess}/>;
}
export const Route = createFileRoute("/signin")({
    head: () => ({ meta: [{ title: "Sign In | Tax Check" }] }),
    component: SignInRoute,
});
