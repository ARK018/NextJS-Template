import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCase } from "#/data/cases";
export function useAddCase() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (input) => {
            // Simulated async delay for realistic submit feel
            await new Promise((r) => setTimeout(r, 600));
            return addCase(input);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cases"] });
        },
    });
}
