import { Link } from "react-router-dom"

function Home() {
    return (
        <main className="min-h-screen bg-white text-gray-950">
            <header className="border-b border-gray-200">
                <nav
                    aria-label="Main navigation"
                    className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
                >
                    <Link to="/" className="text-xl font-bold tracking-tight">
                        MyNotes
                    </Link>
                    <div className="flex items-center gap-5 text-sm font-medium">
                        <Link className="text-gray-700 transition hover:text-gray-950" to="/login">
                            Sign in
                        </Link>
                        <Link
                            className="rounded-md bg-gray-950 px-4 py-2 text-white transition hover:bg-gray-800"
                            to="/register"
                        >
                            Get started
                        </Link>
                    </div>
                </nav>
            </header>

            <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
                <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-violet-700">
                    A simple online notes app
                </p>
                <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
                    A calm, private place for everything you want to remember.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                    MyNotes helps you write, organize, and find your personal notes from any
                    browser. Create an account and keep your ideas together in one straightforward
                    workspace.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                    <Link
                        className="rounded-md bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                        to="/register"
                    >
                        Create your free account
                    </Link>
                    <Link
                        className="rounded-md border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                        to="/login"
                    >
                        Sign in
                    </Link>
                </div>
            </section>

            <section aria-labelledby="features-heading" className="border-y border-gray-200 bg-gray-50">
                <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
                    <h2 id="features-heading" className="text-3xl font-bold tracking-tight">
                        Keep your notes clear and easy to manage
                    </h2>
                    <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                        MyNotes focuses on the essentials, so you can spend less time managing an
                        app and more time capturing what matters.
                    </p>
                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        <article className="rounded-xl border border-gray-200 bg-white p-6">
                            <h3 className="text-lg font-semibold">Write and edit notes</h3>
                            <p className="mt-3 leading-7 text-gray-600">
                                Save ideas, reminders, and useful details in notes you can update
                                whenever you need.
                            </p>
                        </article>
                        <article className="rounded-xl border border-gray-200 bg-white p-6">
                            <h3 className="text-lg font-semibold">Organize your workspace</h3>
                            <p className="mt-3 leading-7 text-gray-600">
                                Add categories, pin important notes, and archive items you want to
                                keep without leaving them in your main view.
                            </p>
                        </article>
                        <article className="rounded-xl border border-gray-200 bg-white p-6">
                            <h3 className="text-lg font-semibold">Keep notes tied to your account</h3>
                            <p className="mt-3 leading-7 text-gray-600">
                                Sign in to manage your profile and access the notes associated with
                                your account.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <section aria-labelledby="how-it-works-heading" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
                <h2 id="how-it-works-heading" className="text-3xl font-bold tracking-tight">
                    Start with a clear page
                </h2>
                <p className="mt-4 max-w-3xl leading-7 text-gray-600">
                    Create a MyNotes account, add a title and content to your first note, then use
                    categories to keep future notes organized. You can return to edit, pin, archive,
                    or remove a note at any time.
                </p>
                <Link
                    className="mt-7 inline-flex rounded-md bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                    to="/register"
                >
                    Start taking notes
                </Link>
            </section>

            <footer className="border-t border-gray-200">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between">
                    <p>MyNotes — a simple home for your notes.</p>
                    <div className="flex gap-5">
                        <Link className="transition hover:text-gray-950" to="/login">
                            Sign in
                        </Link>
                        <Link className="transition hover:text-gray-950" to="/register">
                            Create an account
                        </Link>
                    </div>
                </div>
            </footer>
        </main>
    )
}

export default Home
