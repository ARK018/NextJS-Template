import { useEffect, useState } from "react";
// Module-level state so toast() can be called from anywhere
const listeners = [];
let memoryState = { toasts: [] };
function dispatch(state) {
    memoryState = state;
    for (const listener of listeners) {
        listener(state);
    }
}
let count = 0;
export function toast({ title, description, }) {
    const id = String(++count);
    dispatch({ toasts: [{ id, title, description }, ...memoryState.toasts] });
    setTimeout(() => {
        dispatch({ toasts: memoryState.toasts.filter((t) => t.id !== id) });
    }, 4000);
}
export function useToast() {
    const [state, setState] = useState(memoryState);
    useEffect(() => {
        listeners.push(setState);
        return () => {
            const index = listeners.indexOf(setState);
            if (index > -1)
                listeners.splice(index, 1);
        };
    }, []);
    return { toasts: state.toasts };
}
