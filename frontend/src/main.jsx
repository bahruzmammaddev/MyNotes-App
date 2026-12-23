import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"

import App from "./App.jsx"
import { AuthProvider } from "./context/AuthContext.jsx"
import "./index.css"

const cloudflareAnalyticsToken = import.meta.env.VITE_CLOUDFLARE_WEB_ANALYTICS_TOKEN

if (cloudflareAnalyticsToken) {
    const analyticsBeacon = document.createElement("script")

    analyticsBeacon.defer = true
    analyticsBeacon.src = "https://static.cloudflareinsights.com/beacon.min.js"
    analyticsBeacon.dataset.cfBeacon = JSON.stringify({ token: cloudflareAnalyticsToken })
    document.head.append(analyticsBeacon)
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>,
)
