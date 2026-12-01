/** @type {import('tailwindcss').Config} */
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{ts,tsx}"],
	presets: [require("nativewind/preset")],
	theme: {
		extend: {
			colors: {
				// Backgrounds (Figma bg/*): bg-app, bg-surface, ...
				app: "var(--bg-app)",
				surface: "var(--bg-surface)",
				"surface-raised": "var(--bg-surface-raised)",
				sunken: "var(--bg-sunken)",
				hover: "var(--bg-hover)",
				scrim: "var(--bg-scrim)",

				// Text (Figma text/*): text-content-primary, ...
				content: {
					primary: "var(--text-primary)",
					secondary: "var(--text-secondary)",
					tertiary: "var(--text-tertiary)",
					disabled: "var(--text-disabled)",
					"on-brand": "var(--text-on-brand)",
					brand: "var(--text-brand)",
				},

				// Borders (Figma border/*): border-line-default, ...
				line: {
					subtle: "var(--border-subtle)",
					default: "var(--border-default)",
					strong: "var(--border-strong)",
					focus: "var(--border-focus)",
				},

				// Brand (Figma brand/*): bg-brand-primary, ...
				brand: {
					primary: "var(--brand-primary)",
					"primary-hover": "var(--brand-primary-hover)",
					"primary-pressed": "var(--brand-primary-pressed)",
					subtle: "var(--brand-subtle)",
					"subtle-fg": "var(--brand-subtle-fg)",
				},

				// Status (Figma status/*): bg-status-success-bg, text-status-danger-fg, bg-status-danger
				status: {
					success: {
						bg: "var(--status-success-bg)",
						fg: "var(--status-success-fg)",
					},
					warning: {
						bg: "var(--status-warning-bg)",
						fg: "var(--status-warning-fg)",
					},
					danger: {
						DEFAULT: "var(--status-danger)",
						bg: "var(--status-danger-bg)",
						fg: "var(--status-danger-fg)",
					},
				},

				// Avatars (Figma avatar/*): bg-avatar-blue-bg, text-avatar-blue-fg, ...
				avatar: {
					blue: {
						bg: "var(--avatar-blue-bg)",
						fg: "var(--avatar-blue-fg)",
					},
					plum: {
						bg: "var(--avatar-plum-bg)",
						fg: "var(--avatar-plum-fg)",
					},
					amber: {
						bg: "var(--avatar-amber-bg)",
						fg: "var(--avatar-amber-fg)",
					},
				},
			},
			fontFamily: {
				figtree: ["Figtree_400Regular"],
				"figtree-medium": ["Figtree_500Medium"],
				"figtree-semibold": ["Figtree_600SemiBold"],
				"figtree-bold": ["Figtree_700Bold"],
			},
		},
	},
	plugins: [],
};
