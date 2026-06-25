import { useQuery } from "@tanstack/react-query";
import { getAdvisors, getNetworkStats } from "#/data/network";
export function useAdvisors() {
    return useQuery({
        queryKey: ["network", "advisors"],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 400));
            return getAdvisors();
        },
    });
}
export function useNetworkStats() {
    return useQuery({
        queryKey: ["network", "stats"],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 300));
            return getNetworkStats();
        },
    });
}
