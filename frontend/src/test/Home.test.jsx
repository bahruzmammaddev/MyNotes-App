// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { MemoryRouter } from "react-router-dom"

import Home from "../pages/Home.jsx"

describe("Home page", () => {
    afterEach(() => {
        cleanup()
    })

    it("presents the public notes app and account entry points", () => {
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>,
        )

        expect(
            screen.getByRole("heading", {
                level: 1,
                name: "A calm, private place for everything you want to remember.",
            }),
        ).toBeTruthy()
        expect(screen.getByRole("link", { name: "Create your free account" }).getAttribute("href"))
            .toBe("/register")
        expect(screen.getByRole("heading", { name: "Organize your workspace" })).toBeTruthy()
    })
})
