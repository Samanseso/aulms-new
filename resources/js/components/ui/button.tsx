import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

const buttonVariants = cva(
	"inline-flex items-center justify-center gap-2  cursor-pointer whitespace-nowrap rounded-md text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
	{
		variants: {
			variant: {
				default:
					"bg-blue shadow-xs hover:opacity-70 text-white hover:text-white ",
				success: "bg-green-100 text-green-900 shadow-xs hover:opacity-70 hover:text-white focus-visible:ring-green/20 dark:focus-visible:ring-green/40",

				destructive:
					"bg-rose-600 text-white shadow-xs hover:opacity-70 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
				outline:
					"border border-input bg-white shadow-xs hover:text-black/70 hover:opacity-70 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:text-white ",
				secondary:
					"bg-secondary cursor-pointer text-secondary-foreground shadow-xs hover:opacity-70",
				ghost: "cursor-pointer",
				link: "text-primary underline-offset-4 hover:underline",
			},
			size: {
				default: "h-9 px-4 py-2 has-[>svg]:px-3",
				sm: "h-8 rounded-md px-3 has-[>svg]:px-2.5",
				lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
				icon: "size-9",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	}
)

function Button({
	className,
	variant,
	size,
	asChild = false,
	tooltip,
	...props
}: React.ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean
		tooltip?: string | React.ComponentProps<typeof TooltipContent>;

	}) {
	const Comp = asChild ? Slot : "button"

	const button = (
		<Comp
			data-slot="button"
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	)

	 if (!tooltip) {
        return button;
    }

    if (typeof tooltip === 'string') {
        tooltip = {
            children: tooltip,
        };
    }

    return (
        <Tooltip>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent side="top" align="center" {...tooltip} />
        </Tooltip>
    );
}

export { Button, buttonVariants }
