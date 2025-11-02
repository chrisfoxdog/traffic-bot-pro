import { WhopIframeSdkProvider, WhopThemeScript } from "@whop/react";
import { Theme } from "@whop/react/components";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "TrafficBot Pro - AI Social Media Automation",
	description: "Drive 1000s of views daily with AI-powered social media automation",
};

// Check if we have the required Whop environment variables
const hasWhopConfig = !!(
	process.env.WHOP_API_KEY && 
	process.env.NEXT_PUBLIC_WHOP_APP_ID && 
	process.env.WHOP_API_KEY !== "fallback"
);

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<WhopThemeScript />
			</head>
			<body className="antialiased">
				<Theme>
					{hasWhopConfig ? (
						<WhopIframeSdkProvider>{children}</WhopIframeSdkProvider>
					) : (
						children
					)}
				</Theme>
			</body>
		</html>
	);
}
