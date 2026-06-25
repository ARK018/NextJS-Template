import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addForumPost, addReply, getForumPosts, } from "#/data/forum";
export function useForumPosts(filters) {
    return useQuery({
        queryKey: ["forum-posts", filters?.search ?? "", filters?.tag ?? ""],
        queryFn: async () => {
            await new Promise((r) => setTimeout(r, 300));
            return getForumPosts(filters);
        },
    });
}
export function useAddForumPost() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (input) => {
            await new Promise((r) => setTimeout(r, 400));
            return addForumPost(input);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["forum-posts"] });
        },
    });
}
export function useAddReply() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (input) => {
            await new Promise((r) => setTimeout(r, 200));
            return addReply(input);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["forum-posts"] });
        },
    });
}
