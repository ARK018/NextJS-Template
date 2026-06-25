import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getConversations, getMessages, markAsRead, sendMessage, } from "#/data/messages";
export function useConversations(advisorId) {
    return useQuery({
        queryKey: ["conversations", advisorId],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 300));
            return getConversations(advisorId);
        },
        enabled: advisorId.length > 0,
    });
}
export function useMessages(advisorId, otherAdvisorId) {
    return useQuery({
        queryKey: ["messages", advisorId, otherAdvisorId],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 200));
            return getMessages(advisorId, otherAdvisorId);
        },
        enabled: advisorId.length > 0 && otherAdvisorId.length > 0,
    });
}
export function useSendMessage() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (input) => {
            await new Promise((r) => setTimeout(r, 200));
            return sendMessage(input);
        },
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: [
                    "messages",
                    variables.fromAdvisorId,
                    variables.toAdvisorId,
                ],
            });
            queryClient.invalidateQueries({
                queryKey: ["conversations", variables.fromAdvisorId],
            });
        },
    });
}
export function useMarkAsRead() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ advisorId, otherAdvisorId, }) => {
            return markAsRead(advisorId, otherAdvisorId);
        },
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["conversations", variables.advisorId],
            });
            queryClient.invalidateQueries({
                queryKey: [
                    "messages",
                    variables.advisorId,
                    variables.otherAdvisorId,
                ],
            });
        },
    });
}
