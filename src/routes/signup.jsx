import { createFileRoute } from "@tanstack/react-router";
import { SignUpPage } from "#/pages/SignUpPage";
function SignUpRoute() {
    const handleSuccess = () => {
        window.location.href = "/insights";
    };
    return <SignUpPage onSuccess={handleSuccess}/>;
}
export const Route = createFileRoute("/signup")({
    head: () => ({ meta: [{ title: "Sign Up | Tax Check" }] }),
    component: SignUpRoute,
});
