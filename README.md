# Sauvage at Home — One DIY Recipe

![Bounty](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)
![Rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/chimu1234/makefun-sauvage-recipe/rank.svg)
![Reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/chimu1234/makefun-sauvage-recipe/reward.svg)

Entry for the make.fun bounty **[Sauvage at Home: One DIY Recipe](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)** — a short DIY recipe recreating Dior Sauvage from public notes, in one 50 ml EdT at 20%.

## The recipe

Bergamot flashes first, peppered lavender follows, ambroxan and vanilla linger. Calabrian bergamot and black pepper on top; lavender, geranium, Sichuan pepper tincture and star anise in the heart; ambroxan, cedarwood, vanilla absolute and labdanum at the base. Every material has a workable proportion in drops and ml, the concentrate macerates 14 days, dilution to 20% EdT rests 14 more days with a 48 h chill and filter, and the safety notes cover patch testing, bergamot phototoxicity, flammable alcohol, ventilation and storage.

## How it works

`main.ts` writes the recipe text (989 characters, UTF-8, no trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), with a 1–1,000 character guard and a verify-after-write step that re-reads the file and checks byte length and content match. It writes only to the output directory — nothing into the repo directory during grading.

## Files

- `main.ts` — entry program (Node 22)
- `output/entry.txt` — the entry text (989 chars / 999 bytes)
- `candidates.md` — the five drafted candidates, the judge-criteria comparison, and the revised final pick
- `LICENSE` — MIT
