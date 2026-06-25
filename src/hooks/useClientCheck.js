import { useQuery } from "@tanstack/react-query";
import { getCases } from "#/data/cases";
import { aggregateCases } from "#/data/client-check";
export function useClientCheck(email) {
    return useQuery({
        queryKey: ["client-check", email],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 300));
            const all = getCases();
            const matches = all.filter((c) => c.email.toLowerCase() === email.toLowerCase());
            return aggregateCases(matches);
        },
        enabled: email.length > 0,
    });
}
