'use client';

import { useEffect } from "react";

export default function ApplyPage() {

    useEffect(() => {
        // Tally embed script
        const d = document, w = "https://tally.so/widgets/embed.js", v = function () {
            // @ts-ignore
            "undefined" != typeof Tally ? Tally.loadEmbeds() : d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((function (e) {
                // @ts-ignore
                e.src = e.dataset.tallySrc
            }))
        };
        // @ts-ignore
        if ("undefined" != typeof Tally) v();
        else if (d.querySelector('script[src="' + w + '"]') == null) {
            const s = d.createElement("script");
            s.src = w, s.onload = v, s.onerror = v, d.body.appendChild(s);
        }
    }, []);

    return (
        <div className="flex flex-col items-center py-12 px-4">
            <div className="max-w-3xl w-full space-y-8">

                <section className="text-center space-y-4">
                    <h1 className="text-4xl font-bold">Apply for the Cohort</h1>
                    <p className="text-muted">
                        This is an application-based cohort. We review every application personally.
                    </p>
                </section>

                {/* Tally Embed Container */}
                <div className="w-full relative bg-[#1A1A1A] border border-neutral-800 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <iframe
                        data-tally-src="https://tally.so/embed/GxlW0Q?alignLeft=1&hideTitle=1&dynamicHeight=1"
                        loading="lazy"
                        width="100%"
                        height="500"
                        frameBorder="0"
                        marginHeight={0}
                        marginWidth={0}
                        title="DevHubs Application"
                        className="w-full relative z-10"
                        style={{ background: 'transparent' }}
                    ></iframe>
                </div>

                <p className="text-center text-xs text-neutral-600">
                    Limited seats • No spam • No random selection
                </p>

            </div>
        </div>
    );
}
