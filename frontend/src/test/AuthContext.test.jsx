// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { AuthProvider } from "../context/AuthContext.jsx"
import { useAuth } from "../hooks/useAuth.js"

const authApi = vi.hoisted(() => ({
    getMe: vi.fn(),
    login: vi.fn(),
    logout: vi.fn(),
    register: vi.fn(),
}))

vi.mock("../api/authApi", () => authApi)

const user = { id: 1, name: "Test User", email: "test@example.com" }

function AuthProbe() {
    const auth = useAuth()

    return (
        <div>
            <span data-testid="loading">{String(auth.loading)}</span>
            <span data-testid="authenticated">{String(auth.isAuthenticated)}</span>
            <span data-testid="user">{auth.user?.email || "none"}</span>
            <button onClick={() => auth.login({ email: user.email, password: "password" })}>
                Login
            </button>
            <button onClick={() => auth.register({ name: user.name, email: user.email })}>
                Register
            </button>
            <button onClick={() => auth.logout()}>Logout</button>
        </div>
    )
}

const renderAuth = () =>
    render(
        <AuthProvider>
            <AuthProbe />
        </AuthProvider>,
    )

describe("AuthProvider", () => {
    beforeEach(() => {
        localStorage.clear()
        vi.clearAllMocks()
        authApi.getMe.mockResolvedValue({ user })
    })

    afterEach(() => {
        cleanup()
    })

    it("finishes loading without requesting a user when there is no token", async () => {
        renderAuth()

        await waitFor(() => expect(screen.getByTestId("loading").textContent).toBe("false"))

        expect(authApi.getMe).not.toHaveBeenCalled()
        expect(screen.getByTestId("authenticated").textContent).toBe("false")
    })

    it("restores the authenticated user from an existing token", async () => {
        localStorage.setItem("token", "existing-token")
        renderAuth()

        await waitFor(() => expect(screen.getByTestId("user").textContent).toBe(user.email))

        expect(authApi.getMe).toHaveBeenCalledOnce()
        expect(screen.getByTestId("authenticated").textContent).toBe("true")
    })

    it("stores the token and user after login", async () => {
        authApi.login.mockResolvedValue({ token: "login-token", user })
        renderAuth()

        fireEvent.click(screen.getByRole("button", { name: "Login" }))

        await waitFor(() => expect(screen.getByTestId("user").textContent).toBe(user.email))

        expect(authApi.login).toHaveBeenCalledWith({ email: user.email, password: "password" })
        expect(localStorage.getItem("token")).toBe("login-token")
    })

    it("stores the token and user after registration", async () => {
        authApi.register.mockResolvedValue({ token: "register-token", user })
        renderAuth()

        fireEvent.click(screen.getByRole("button", { name: "Register" }))

        await waitFor(() => expect(screen.getByTestId("user").textContent).toBe(user.email))

        expect(localStorage.getItem("token")).toBe("register-token")
    })

    it("clears the session after logout even if the API call fails", async () => {
        localStorage.setItem("token", "existing-token")
        authApi.getMe.mockResolvedValue({ user })
        authApi.logout.mockRejectedValue(new Error("Offline"))
        renderAuth()

        await waitFor(() => expect(screen.getByTestId("user").textContent).toBe(user.email))
        fireEvent.click(screen.getByRole("button", { name: "Logout" }))

        await waitFor(() => expect(screen.getByTestId("authenticated").textContent).toBe("false"))

        expect(localStorage.getItem("token")).toBeNull()
        expect(screen.getByTestId("user").textContent).toBe("none")
    })
})
