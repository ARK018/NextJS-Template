import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, } from "#/components/ui/dialog";
import { Textarea } from "#/components/ui/textarea";
import { toast } from "#/hooks/use-toast";
export function FeedbackDialog({ open, onOpenChange }) {
    const [value, setValue] = useState("");
    function handleSubmit() {
        onOpenChange(false);
        setValue("");
        toast({
            title: "Feedback submitted",
            description: "Thanks for sharing your ideas with us!",
        });
    }
    return (<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="w-[560px] p-10 rounded-2xl flex flex-col gap-5">
				<DialogHeader className="gap-1">
					<DialogTitle>Submit Feedback</DialogTitle>
					<DialogDescription>
						Share your ideas and suggestions
					</DialogDescription>
				</DialogHeader>
				<Textarea value={value} onChange={(e) => setValue(e.target.value)} placeholder="What's on your mind?" className="min-h-[120px] resize-none"/>
				<div className="flex justify-end gap-5">
					<Button variant="outline" onClick={() => onOpenChange(false)}>
						Cancel
					</Button>
					<Button onClick={handleSubmit} disabled={!value.trim()}>
						Submit
					</Button>
				</div>
			</DialogContent>
		</Dialog>);
}
