import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addClientShare, getClientShares, updateShareStatus, } from "#/data/client-shares";
export function useClientShares() {
    return useQuery({
        queryKey: ["client-shares"],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 300));
            return getClientShares();
        },
    });
}
export function useAddClientShare() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (input) => {
            await new Promise((r) => setTimeout(r, 400));
            return addClientShare(input);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["client-shares"] });
        },
    });
}
export function useUpdateShareStatus() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, status, }) => {
            await new Promise((r) => setTimeout(r, 300));
            return updateShareStatus(id, status);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["client-shares"] });
        },
    });
}
