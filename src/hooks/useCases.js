import { useQuery } from "@tanstack/react-query";
import { getCases } from "#/data/cases";
export function useCases() {
    return useQuery({
        queryKey: ["cases"],
        queryFn: async () => {
            // Simulated async delay for realistic loading state
            await new Promise((r) => setTimeout(r, 400));
            return getCases();
        },
    });
}
