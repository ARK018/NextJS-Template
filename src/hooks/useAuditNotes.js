import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addAuditNote, getAuditNotes, } from "#/data/audit-notes";
export function useAuditNotes(email) {
    return useQuery({
        queryKey: ["audit-notes", email],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 200));
            return getAuditNotes(email);
        },
        enabled: email.length > 0,
    });
}
export function useAddAuditNote() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (input) => {
            await new Promise((r) => setTimeout(r, 300));
            return addAuditNote(input);
        },
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["audit-notes", variables.clientEmail],
            });
        },
    });
}
