# Parity proof

Sources at absorption:
- antlerpaw/snake-3d @ b264c37 - 228 files, byte-identical in `snake/`
- antlerpaw/puppygirl-vs-jelenie @ 31ec9fd - 170 files, byte-identical in `puppy/`

Proof: `tools/snake-manifest.json` + `tools/puppy-manifest.json` (SHA-256 per
file), verified by `tests/pawverse.test.mjs`. Counts preserved: Snake
11,100/100,000 handcrafted modes, Puppygirl 406 modes. Tests: Pawverse 3/3,
Snake 112/112, Puppygirl 20/20, all inside this repo.

Old standalone games are retired only after this proof: their Pages become
redirects to Pawverse and the repos are archived (history preserved,
reversible). Repo deletion needs a delete_repo-scoped human token and is
not done by agents.

Post-absorption (2026-12-27): Snake/Puppygirl README headers and catalog
play links now point at Pawverse (`pawverse/snake/`, `pawverse/puppy/`),
PL counts refreshed, and `README.sz.md` cipher versions added beside
PL/EN (root, `snake/`, `puppy/`). Manifest hashes for those README files
were refreshed; game code and mode data are untouched, so the absorption
parity proof above still stands for everything else.
