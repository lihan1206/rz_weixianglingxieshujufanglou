/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1677ff', // Ant Design's default primary color
                bgLight: '#f0f2f5',
            }
        },
    },
    plugins: [],
    corePlugins: {
        preflight: false, // 禁用 preflight 以避免和 Ant Design 冲突
    }
}
