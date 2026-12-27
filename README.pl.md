# Pawverse

[English](README.md) · **Polski**

🏠 Strona główna Antler & Paw Labs: https://antlerpaw.github.io/

**Polski** — jedna gra, każdy tryb. Antler & Paw Labs.

Graj: https://antlerpaw.github.io/pawverse/

Jak pewne battle royale pochłaniające pewną grę o samochodowej piłce, tylko lepiej:
jedno lobby, wspólne XP i poziom, PL/EN/SZ i nic nie jest usuwane.

## Tryby
- **Snake 3D** (`snake/`) — wszystkie ręcznie robione tryby z drogi do 100 000, tryb dnia, versus, osu, portale, bossowie.
- **Puppygirl vs Jelenie** (`puppy/`) — wszystkie 406 trybów, kości kontra stado.
- **Hybrid** (`modes/hybrid.html`) — puppygirl snake: jedz kości, rośnij, unikaj jeleni.
- **Battle Royale Paw** (`modes/battle-royale.html`) — 20 walczących, loot, kurcząca się strefa, buduj ściany (B), strzelaj (Spacja), ostatnia łapa na nogach wygrywa.
- **Rocket Paw** (`modes/rocket-paw.html`) — samochodowa piłka przeciw AI jeleni, boost, pierwszy do pięciu.

Tylko autorskie assety, ręcznie rysowany canvas, zero skopiowanej grafiki, nazw
i kodu Fortnite'a / Rocket League.

## Parytet
Zobacz PARITY.md. Drzewa Snake i Puppygirl są vendorowane bajt w bajt
(manifesty SHA-256 w `tools/`), ich pełne zestawy testów działają wewnątrz Pawverse.

## Dev
`npm test` uruchamia testy Pawverse + Snake (112) + Puppygirl (20). Zero kroku budowania.
