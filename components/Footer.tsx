import { Globe, Mail, MapPin, Phone, Send, Share2, MessageCircle } from "lucide-react";

type SocialLink = {
	label: string;
	href: string;
	icon: typeof Send;
};

const socialLinks: SocialLink[] = [
	{ label: "Instagram", href: "https://instagram.com", icon: Send },
	{ label: "Facebook", href: "https://facebook.com", icon: Globe },
	{ label: "X", href: "https://x.com", icon: Share2 },
	{ label: "LinkedIn", href: "https://linkedin.com", icon: MessageCircle },
];

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="mt-auto border-t border-slate-200 bg-slate-950 text-slate-100">
			<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
				<div className="grid gap-10 md:grid-cols-3 lg:grid-cols-[1.2fr_0.8fr_1fr]">
					<section>
						<div className="inline-flex items-center gap-3">
							<div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg font-black text-slate-950">
								W
							</div>
							<div>
								<p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
									WhatBytes
								</p>
								<h2 className="mt-1 text-xl font-semibold text-white">
									Built for focused shopping.
								</h2>
							</div>
						</div>

						<p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
							A clean product experience with fast filtering, cart persistence, and a responsive layout that works across devices.
						</p>
					</section>

					<section>
						<h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
							About Us
						</h3>
						<p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
							WhatBytes is a lightweight shopping interface focused on clarity, speed, and a frictionless browsing flow for users.
						</p>
					</section>

					<section>
						<h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
							Contact
						</h3>

						<ul className="mt-5 space-y-4 text-sm text-slate-300">
							<li className="flex items-center gap-3">
								<Mail size={16} className="shrink-0 text-slate-400" />
								<span>support@whatbytes.com</span>
							</li>
							<li className="flex items-center gap-3">
								<Phone size={16} className="shrink-0 text-slate-400" />
								<span>+1 (555) 014-2026</span>
							</li>
							<li className="flex items-center gap-3">
								<MapPin size={16} className="shrink-0 text-slate-400" />
								<span>Remote-first storefront, globally accessible</span>
							</li>
						</ul>
					</section>
				</div>

				<div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<p className="text-sm text-slate-400">
							© {currentYear} WhatBytes. All rights reserved.
						</p>
					</div>

					<div className="flex items-center gap-3">
						{socialLinks.map(({ label, href, icon: Icon }) => (
							<a
								key={label}
								href={href}
								aria-label={label}
								target="_blank"
								rel="noreferrer"
								className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
							>
								<Icon size={18} />
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
}
