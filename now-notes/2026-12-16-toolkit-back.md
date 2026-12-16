# 2026-12-16: the toolkit back in the menus and the exit sheet

Status: Krish, 2026-12-16 ("add it back to the menu and exit"). Your 2-minute AI upgrade toolkit is back in every menu (`PRIMARY_ROUTES`, and the R3 homepage menus through `scripts/qa/build-homepage-release.mjs`) after Home and Build your AI brain, and the site-wide "Before you go" sheet offers it as a third card beside the audit and the brain modules (`src/components/ui/lead-exit.tsx`). The shell footer rail is now two rows of two. Every primary action on the homepage still leads to `/ai-brain`. Gates run: build, full unit suite, typecheck, lint, qa:approved-routes (lock regenerated for these intended edits), qa:homepage-handoff, qa:website-feedback, qa:material-review:self-test, qa:plain-language, qa:line-breaks and qa:homepage-release:pre-merge.

Next: Krish asked whether the hamburger menu is needed at all and noted the buttons beside it are inconsistent ("Our media channel" on a laptop, "Media" on a phone, "Menu" as a word on one and an icon on the other). A menu-free flow is proposed in chat for his approval; nothing changed there yet.

North Star check (2026-12-16): U5. The toolkit leads to the free audit and the $59 brain modules, the shortest way to cash on the site; putting it back in the menu and the exit sheet gives readers who leave a way to reach them.
