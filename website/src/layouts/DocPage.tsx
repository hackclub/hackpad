import type { ComponentType } from "react";
import OrpheusFlag from "/OrpheusFlag.svg";
import MobileNav from "../components/MobileNav";
import TableOfContents from "../components/TableOfContents";
import { Outlet } from "react-router";
import { Link } from "react-router";

const DocPage = ({ SideBar }: { SideBar: ComponentType }) => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <header className="bg-slate-100 text-white fixed top-0 z-10 w-full border-b-2 border-slate-500/50 border">
                <div>
                    <h1 className="text-2xl font-bold font-mono flex justify-between ml-4">
                        <Link
                            to="/"
                            className="text-black bg-green-400 hover:bg-green-500 px-2 py-1 rounded-xs my-2"
                        >
                            HACKPAD
                        </Link>
                        <img
                            src={OrpheusFlag}
                            className="max-w-12 sm:max-w-24 hidden sm:right-20 sm:block absolute"
                        ></img>

                        <a
                            href="https://github.com/hackclub/hackpad"
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 496 512"
                                className="h-9 fill-current transition-all text-slate-950 hover:text-cyan-800 inline-block mb-2 mt-2.5 mr-8"
                            >
                                <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                            </svg>
                        </a>
                    </h1>
                </div>
            </header>
            <div className="md:hidden fixed right-2 top-16 z-50">
                <MobileNav />
            </div>

            <div className="flex flex-1 pt-16">
                <aside className="hidden sm:block w-48 fixed top-14 h-full">
                    <SideBar />
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-8 prose prose-sm xl:prose-base prose-ul:list-disc prose-ol:list-decimal prose-headings:my-2 prose-headings:font-semibold font-sans max-w-sm md:max-w-3xl mx-auto sm:ml-56 md:mr-56">
                    <Outlet />
                    <br />
                    <br />
                    <br />
                    <br />
                    <br />
                    <br />
                    <br />
                    <br />
                    <br />
                </main>

                <aside className="hidden md:block w-56 fixed top-20 right-0 h-[calc(100vh-5rem)] overflow-y-auto p-4">
                    <TableOfContents />
                </aside>
            </div>
        </div>
    );
};

export default DocPage;
