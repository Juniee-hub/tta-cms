/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');
const rotateX = plugin(function ({ addUtilities }) {
    addUtilities({
        '.rotate-y-180': {
            transform: 'rotateY(180deg)',
        },
    });
});
module.exports = {
    content: [
        './App.tsx',
        './app/**/*.{js,ts,jsx,tsx}',
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './src/**/*.{js,ts,jsx,tsx}',
        './lib/**/*.{js,ts,jsx,tsx}',
        './components/new_cms/**/*.{js,ts,jsx,tsx}',
        './components/new_cms_page/**/*.{js,ts,jsx,tsx}',
    ],
    darkMode: 'class',
    theme: {
        container: {
            center: true,
        },
        extend: {
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))',
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                primary: {
                    DEFAULT: '#4361ee',
                    light: '#eaf1ff',
                    'dark-light': 'rgba(67,97,238,.15)',
                },
                secondary: {
                    DEFAULT: '#805dca',
                    light: '#ebe4f7',
                    'dark-light': 'rgb(128 93 202 / 15%)',
                },
                success: {
                    DEFAULT: '#00ab55',
                    light: '#ddf5f0',
                    'dark-light': 'rgba(0,171,85,.15)',
                },
                danger: {
                    DEFAULT: '#e7515a',
                    light: '#fff5f5',
                    'dark-light': 'rgba(231,81,90,.15)',
                },
                warning: {
                    DEFAULT: '#e2a03f',
                    light: '#fff9ed',
                    'dark-light': 'rgba(226,160,63,.15)',
                },
                info: {
                    DEFAULT: '#2196f3',
                    light: '#e7f7ff',
                    'dark-light': 'rgba(33,150,243,.15)',
                },
                dark: {
                    DEFAULT: '#3b3f5c',
                    light: '#eaeaec',
                    'dark-light': 'rgba(59,63,92,.15)',
                },
                grey: {
                    DEFAULT: '#32383E',
                    50: '#D8D8D8',
                    100: '#DDE7EE',
                    200: '#f3f3f3',
                    300: '#CDD7E1',
                    400: '#9FA6AD',
                    500: '#A2A2A2',
                    600: '#F0F4F8',
                    700: '#636B74',
                    800: '#555E68',
                    900: '#F0F4F8',
                    light: '#F0F5FF',
                },
                black: {
                    DEFAULT: '#0e1726',
                    light: '#e3e4eb',
                    'dark-light': 'rgba(14,23,38,.15)',
                },
                white: {
                    DEFAULT: '#ffffff',
                    light: '#e0e6ed',
                    dark: '#888ea8',
                },
                blue: {
                    300: '#0053A0',
                    400: '#0053A0',
                    900: '#00386B',
                    light: '#D1E9FF',
                },
                gray: {
                    100: '#F3F4F6',
                    200: '#CDD7E1',
                },
                tta: {
                    'bg/primary': 'var(--tta-cms-color-fill-primary)',
                    'bg/primary-hover': 'var(--tta-cms-color-fill-primary-hover)',
                    'bg/primary-focus': 'var(--tta-cms-color-fill-primary-focus)',

                    'bg/secondary': 'var(--tta-cms-color-fill-secondary)',
                    'bg/secondary-hover': 'var(--tta-cms-color-fill-secondary-hover)',
                    'bg/secondary-focus': 'var(--tta-cms-color-fill-secondary-focus)',

                    'bg/tertiary': 'var(--tta-cms-color-fill-tertiary)',
                    'bg/tertiary-hover': 'var(--tta-cms-color-fill-tertiary-hover)',
                    'bg/tertiary-focus': 'var(--tta-cms-color-fill-tertiary-focus)',

                    'bg/delete': 'var(--tta-cms-color-fill-delete)',
                    'bg/delete-hover': 'var(--tta-cms-color-fill-delete-hover)',
                    'bg/delete-focus': 'var(--tta-cms-color-fill-delete-focus)',

                    'bg/open': 'var(--tta-cms-color-fill-open)',
                    'bg/open-hover': 'var(--tta-cms-color-fill-open-hover)',
                    'bg/open-focus': 'var(--tta-cms-color-fill-open-focus)',

                    'text/primary': 'var(--tta-cms-color-text-primary)',
                    'text/disabled': 'var(--tta-cms-color-text-disabled)',
                    'text/tertiary': 'var(--tta-cms-color-text-tertiary)',
                    'text/open': 'var(--tta-cms-color-text-open)',
                    'text/basic': 'var(--tta-cms-color-text-basic)',
                    'text/placeholder': 'var(--tta-cms-color-text-placeholder)',
                    'text/subtitle': 'var(--tta-cms-color-text-subtitle)',
                    'text/button-fill': 'var(--tta-cms-color-text-button-fill)',
                    'text/button-fill-hover': 'var(--tta-cms-color-text-button-fill-hover)',

                    'color/disabled-fill': 'var(--tta-cms-color-disabled-fill)',
                    'color/border': 'var(--tta-cms-color-border)',
                    'color/border-open-fill': 'var(--tta-cms-color-border-open-fill)',
                    'color/border-light': 'var(--tta-cms-color-border-light)',
                    'color/border-disabled': 'var(--tta-cms-color-border-disabled)',
                    'color/border-input-fill': 'var(--tta-cms-color-border-input-fill)',
                    'color/border-input-fill-focus': 'var(--tta-cms-color-border-input-fill-focus)',
                    'color/border-input-radio': 'var(--tta-cms-color-border-input-radio)',

                    'color/success': 'var(--tta-cms-color-success)',
                    'color/error': 'var(--tta-cms-color-error)',
                },
            },
            fontFamily: {
                nunito: ['var(--font-nunito)'],
                pretendar: ['var(--font-pretendard)'],
            },
            spacing: {
                4.5: '18px',
            },
            boxShadow: {
                '3xl': '0 2px 2px rgb(224 230 237 / 46%), 1px 6px 7px rgb(224 230 237 / 46%)',
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
            typography: ({ theme }) => ({
                DEFAULT: {
                    css: {
                        '--tw-prose-invert-headings': theme('colors.white.dark'),
                        '--tw-prose-invert-links': theme('colors.white.dark'),
                        h1: { fontSize: '40px', marginBottom: '0.5rem', marginTop: 0 },
                        h2: { fontSize: '32px', marginBottom: '0.5rem', marginTop: 0 },
                        h3: { fontSize: '28px', marginBottom: '0.5rem', marginTop: 0 },
                        h4: { fontSize: '24px', marginBottom: '0.5rem', marginTop: 0 },
                        h5: { fontSize: '20px', marginBottom: '0.5rem', marginTop: 0 },
                        h6: { fontSize: '16px', marginBottom: '0.5rem', marginTop: 0 },
                        p: { marginBottom: '0.5rem' },
                        li: { margin: 0 },
                        img: { margin: 0 },
                    },
                },
            }),
            fontSize: {
                // Display sizes
                'display-lg': ['3.75rem', { lineHeight: '4.5rem' }], // 60px -> 48px
                'display-md': ['2.75rem', { lineHeight: '3.3rem' }], // 44px -> 36px
                'display-sm': ['2.25rem', { lineHeight: '2.7rem' }], // 36px -> 32px

                // Heading sizes
                'heading-xl': ['2.5rem', { lineHeight: '3rem' }], // 40px -> 32px
                'heading-lg': ['2rem', { lineHeight: '2.4rem' }], // 32px -> 28px
                'heading-md': ['1.5rem', { lineHeight: '1.8rem' }], // 24px -> 20px
                'heading-sm': ['1.25rem', { lineHeight: '1.5rem' }], // 19px -> 16px
                'heading-xs': ['1.125rem', { lineHeight: '1.35rem' }], // 17px -> 14px
                'heading-2xs': ['1rem', { lineHeight: '1.2rem' }], // 15px -> 12px

                // Body sizes
                'body-lg': ['1.1875rem', { lineHeight: '1.5rem' }], // 19px -> 16px
                'body-md': ['1.0625rem', { lineHeight: '1.35rem' }], // 17px -> 14px
                'body-sm': ['0.9375rem', { lineHeight: '1.2rem' }], // 15px -> 12px
                'body-xs': ['0.875rem', { lineHeight: '1.05rem' }], // 13px -> 10px

                // Label sizes
                'label-lg': ['1.1875rem', { lineHeight: '1.5rem' }], // 19px -> 16px
                'label-md': ['1.0625rem', { lineHeight: '1.35rem' }], // 17px -> 14px
                'label-sm': ['0.9375rem', { lineHeight: '1.2rem' }], // 15px -> 12px
                'label-xs': ['0.8125rem', { lineHeight: '1.05rem' }], // 13px -> 10px

                // Navigation sizes
                'nav-title-md': ['1.5rem', { lineHeight: '1.8rem' }], // 24px -> 20px
                'nav-title-sm': ['1.1875rem', { lineHeight: '1.5rem' }], // 19px -> 16px
                'nav-depth-md': ['1.0625rem', { lineHeight: '1.35rem' }], // 17px -> 14px
                'nav-depth-sm': ['0.9375rem', { lineHeight: '1.2rem' }], // 15px -> 12px

                // Responsive sizes
                sm: ['0.875rem', { lineHeight: '1.25rem' }],
                base: ['1rem', { lineHeight: '1.5rem' }],
                lg: ['1.125rem', { lineHeight: '1.75rem' }],
                xl: ['1.25rem', { lineHeight: '1.75rem' }],
                '2xl': ['1.5rem', { lineHeight: '2rem' }],
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms')({
            strategy: 'class',
        }),
        require('@tailwindcss/typography'),
        require('@tailwindcss/line-clamp'),
        rotateX,
    ],
};
