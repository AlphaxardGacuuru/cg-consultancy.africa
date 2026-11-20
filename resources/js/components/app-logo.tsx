import AppLogoIcon from "@/components/app-logo-icon"
import AppLogoWordmark from "@/components/app-logo-wordmark"
import { cn } from "@/lib/utils"

type AppLogoProps = {
	className?: string
	iconClassName?: string
	textClassName?: string
	variant?: "full" | "icon"
	showTagline?: boolean
}

/**
 * CG Consultancy lockup: the CG mark beside the wordmark. Size it with
 * `iconClassName` / `textClassName` heights; both scale from their viewBox.
 */
export default function AppLogo({
	className,
	iconClassName,
	textClassName,
	variant = "full",
	showTagline = true,
}: AppLogoProps) {
	return (
		<div
			role="img"
			aria-label="CG Consultancy"
			className={cn("inline-flex items-center gap-3", className)}>
			<AppLogoIcon
				aria-hidden="true"
				className={cn("h-10 w-auto shrink-0", iconClassName)}
			/>
			{variant === "full" && (
				<AppLogoWordmark
					aria-hidden="true"
					showTagline={showTagline}
					className={cn(
						showTagline ? "h-10 w-auto" : "h-5 w-auto",
						textClassName
					)}
				/>
			)}
		</div>
	)
}
