# bounty-entrants-daily-20261205-1600

[![make.fun · bounty-entrants-daily-20261205-1600](https://make.fun/badge/bounty-entrants-daily-20261205-1600.svg)](https://make.fun/bounty/bounty-entrants-daily-20261205-1600?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261205-1600)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261205-1600/stevewhy404/bounty-entrants-daily-20261205-1600/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261205-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261205-1600)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261205-1600/stevewhy404/bounty-entrants-daily-20261205-1600/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261205-1600?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261205-1600)

Entry for the make.fun bounty "Bring the most people to the bounties you make on make.fun": launch bounties of your own on make.fun, bring people in to enter them, and places go by the distinct counted entrants your bounties drew by the deadline. The top 50 entries share 100 USDC. It opens 5 Dec 2026 23:00 WIB and closes 6 Dec 2026 23:00 WIB.

## The bounties are the entry

`BOUNTY.json` at the repository root names every bounty to count. The house reads the bounties in make.fun's own database: a bounty counts from its first counted entrant, each person counts once across all the bounties named, and the entry's score is the distinct counted entrants added up. A bounty must be your own, proposed from your account through make.fun's sponsor flow, listed and public, and open inside this bounty's window.

## Status: placeholder, pending funding

`BOUNTY.json` still holds the placeholder address. The scored bounties themselves can only be launched once their prizes are funded, and this build launches and funds nothing: no bounty is proposed, no deposit is signed, and no funding is requested here. Once the prizes are funded and the bounties are listed and public, replace the placeholder with their addresses, commit, and submit the whole list again — the last submission before the deadline is the final entry, and only the bounties it names are counted.

## What counts

- A bounty counts from its first counted entrant; one with none by the deadline adds nothing.
- Each counted entrant counts once across all the bounties named, in the bounty they entered first.
- Entrants are the counted entrants of the bounties that count, added up: the distinct people the bounties drew.
- A counted entrant is one person in good standing on make.fun with an entry the bounty did not refuse, paid or not. You never count, nor does any account tied to yours.
- Never pay, reward or refund people to enter your bounties outside their own prizes, and never make, buy or run accounts to enter them: bought and fake entrants are disqualified. Ordinary promotion that pays for reach, not per entry, is fine.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/BOUNTY.json` is then byte for byte this directory's `BOUNTY.json`. `main.ts` copies `BOUNTY.json` from this repository to `/output/BOUNTY.json`, which is all the program has to do. `makefun grade-local` cannot score this entry: the counts are the house's, written only when make.fun grades it, so a local grade has no `bounty.counts.json` and reads invalid. The site's own grade after submission is the one that counts.
