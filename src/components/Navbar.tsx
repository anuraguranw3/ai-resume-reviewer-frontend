import { Link, NavLink } from "react-router-dom";
import { Show, SignInButton, UserButton } from "@clerk/react";

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium ${isActive ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"}`;

export default function Navbar() {
    return (
        <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
                <Link to="/" className="font-bold">
                    ResumeAI
                </Link>

                <div className="flex items-center gap-5">
                    <Show when="signed-in">
                        <NavLink to="/analyze" className={linkClass}>Analyze</NavLink>
                        <NavLink to="/history" className={linkClass}>History</NavLink>
                        <UserButton />
                    </Show>
                    <Show when="signed-out">
                        <SignInButton mode="modal">
                            <button className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white">
                                Sign in
                            </button>
                        </SignInButton>
                    </Show>
                </div>
            </nav>
        </header>
    );
}