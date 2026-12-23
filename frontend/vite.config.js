import process from "node:process"
import { defineConfig } from "vite"

import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const escapeAttribute = (value) =>
    value
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")

const googleSiteVerification = {
    name: "google-site-verification",
    transformIndexHtml(html) {
        const token = process.env.VITE_GOOGLE_SITE_VERIFICATION

        if (!token) {
            return html
        }

        return html.replace(
            "</head>",
            `    <meta name="google-site-verification" content="${escapeAttribute(token)}" />\n    </head>`,
        )
    },
}

export default defineConfig({
    plugins: [react(), tailwindcss(), googleSiteVerification],
})
