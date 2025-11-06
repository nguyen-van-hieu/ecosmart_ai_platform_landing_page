import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        playfair: ['Playfair Display', ...defaultTheme.fontFamily.serif],
      },
			colors: {
				"primary": "#10b981",
				"secondary": "#0891b2",
			},
			animation: {
				'blob': 'blob 7s infinite',
				'float': 'float 6s ease-in-out infinite',
				'spin-slow': 'spin 20s linear infinite',
				'pulse-slow': 'pulse 4s ease-in-out infinite',
			},
			keyframes: {
				blob: {
					'0%': {
						transform: 'translate(0px, 0px) scale(1)',
					},
					'33%': {
						transform: 'translate(30px, -50px) scale(1.1)',
					},
					'66%': {
						transform: 'translate(-20px, 20px) scale(0.9)',
					},
					'100%': {
						transform: 'translate(0px, 0px) scale(1)',
					},
				},
				float: {
					'0%, 100%': {
						transform: 'translateY(0px)',
					},
					'50%': {
						transform: 'translateY(-20px)',
					},
				},
			},
			backdropBlur: {
				xs: '2px',
			},
		},
	},
	plugins: [],
}
