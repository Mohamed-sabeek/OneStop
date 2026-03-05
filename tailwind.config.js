/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#490B3D",
                secondary: "#BD1E51",
                accent: "#F1B814",
            },
        },
    },
    plugins: [],
};
