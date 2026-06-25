import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
let context;
export function getContext() {
    if (context) {
        return context;
    }
    const queryClient = new QueryClient();
    context = {
        queryClient,
    };
    return context;
}
export default function TanStackQueryProvider({ children, }) {
    const { queryClient } = getContext();
    return (<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>);
}
