// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const API_URL = "https://api.example.test/api"

const loadApiClient = async () => {
    vi.stubEnv("VITE_API_URL", API_URL)
    vi.resetModules()

    return (await import("../api/client.js")).default
}

describe("apiClient", () => {
    beforeEach(() => {
        localStorage.clear()
        vi.stubGlobal("fetch", vi.fn())
    })

    afterEach(() => {
        vi.unstubAllGlobals()
        vi.unstubAllEnvs()
    })

    it("sends the API request with the stored bearer token and parses JSON", async () => {
        localStorage.setItem("token", "test-token")
        fetch.mockResolvedValue(
            new Response(JSON.stringify({ success: true }), {
                status: 200,
                headers: { "Content-Type": "application/json" },
            }),
        )

        const apiClient = await loadApiClient()
        const result = await apiClient("/notes", { method: "GET" })

        expect(fetch).toHaveBeenCalledWith(`${API_URL}/notes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer test-token",
            },
        })
        expect(result).toEqual({ success: true })
    })

    it("returns plain-text responses when the body is not JSON", async () => {
        fetch.mockResolvedValue(new Response("plain response", { status: 200 }))

        const apiClient = await loadApiClient()

        await expect(apiClient("/health")).resolves.toBe("plain response")
    })

    it("throws an error with status and response data for failed requests", async () => {
        fetch.mockResolvedValue(
            new Response(JSON.stringify({ message: "Unauthorized" }), {
                status: 401,
                headers: { "Content-Type": "application/json" },
            }),
        )

        const apiClient = await loadApiClient()

        await expect(apiClient("/notes")).rejects.toMatchObject({
            message: "Unauthorized",
            status: 401,
            data: { message: "Unauthorized" },
        })
    })
})
