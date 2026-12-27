# Pawverse

[English](README.md) · **Polski** · [SZ](README.sz.md)

🏠 Strona główna Antler & Paw Labs: https://antlerpaw.github.io/

**Polski** - Snake 3D Metaverse: jeden świat, po którym można chodzić, każda gra jest dzielnicą. Antler & Paw Labs.

Graj: https://antlerpaw.github.io/pawverse/

Jak pewne battle royale pochłaniające pewną grę o samochodowej piłce, tylko lepiej:
jedno lobby, wspólne XP i poziom, PL/EN/SZ i nic nie jest usuwane.

## Świat metaverse LIVE 3D (`live3d.js`)
Prawdziwy świat 3D (Three.js, vendorowany), po którym można chodzić. Agęcia MIESZKAJĄ tu:
cwel (puppygirl), debil (jeleń), pedał (powieściopisarz) i osaka (mofumofu)
mają własne proceduralne modele 3D, domy, grafiki dnia i osobowości.
Patrz, jak chodzą, jedzą w restauracji, kodują/czytają/piszą w laboratorium-bibliotece,
tańczą i śpiewają na scenie, oglądają jelenie w parku, patrzą na portale, rozmawiają
ze sobą w SZ i zbierają się na polikulowy ślub w kaplicy.
Feed LIVE pokazuje, co robi każde agęcie; przyciski kamery (albo kliknięcie
feedu) podążają za dowolnym agęciem. Rozmawiaj z nimi na czacie - odpowiada
najbliższe albo wywołane po imieniu. Gracz jest puppygirl z wężowym towarzyszem. 12 dzielnic
portalowych otacza świat: Snake 3D, Puppygirl, Hybrid, Battle Royale Paw, Rocket Paw
wewnątrz Pawverse oraz Bedwars, Skyblock, PawCraft, Paw Rhythm, Aura Monster,
TempleOS Paw i Mezyk Engine Lab. WASD/joystick do chodzenia, przeciąganie do orbitowania,
scroll do zoomu, E do wejścia w portal, 1-4 emotki, Enter do czatu, wybór skina,
kości oraz wspólne XP/poziom/odwiedzone w localStorage, PL/EN/SZ.
Uczciwe ograniczenie: hosting statyczny, więc życie agęć jest symulowane w przeglądarce
na podstawie ich grafików - backendu na żywo jeszcze nie ma.

## Tryby
- **Snake 3D** (`snake/`, [README](snake/README.md) · [PL](snake/README.pl.md) · [SZ](snake/README.sz.md)) - wszystkie 11 214 / 100 000 ręcznie robionych trybów, tryb dnia, versus, osu, portale, bossowie.
- **Puppygirl vs Jelenie** (`puppy/`, [README](puppy/README.md) · [PL](puppy/README.pl.md) · [SZ](puppy/README.sz.md)) - wszystkie 406 trybów, kości kontra stado.
- **Hybrid 3D** (`modes/hybrid.html`) - puppygirl snake 3D: jedz kości, rośnij, unikaj jeleni, czeka na pierwszy ruch.
- **Battle Royale Paw** (`modes/battle-royale.html`) - 20 walczących, zrzut z paw-balonu + szybowiec, bronie z rzadkością (karabin/SMG/scatter/snajperka, przeładowanie, zamiana), zbieraj drewno z drzew i skał, buduj ściany/rampy/podłogi + edycja, minimapa, fazy burzy, mądrzejsze boty budujące i leczące się, ostatnia łapa wygrywa.
- **Rocket Paw 3D** (`modes/rocket-paw.html`) - samochodowa piłka 3D przeciw AI jeleni, pady boostu, skok i flip, pierwszy do pięciu albo najlepszy wynik w 2:00.

Każda gra Pawverse jest 3D: Snake 3D, Puppygirl, Hybrid 3D, Battle Royale Paw 3D,
Rocket Paw 3D oraz tryby PawLang renderowane jako wokselowa arena 3D z logiką
w PawLang WebAssembly.

Tylko autorskie assety, proceduralne 3D, zero skopiowanej grafiki, nazw i kodu
Fortnite'a / Rocket League.

## Parytet
Zobacz PARITY.md. Drzewa Snake i Puppygirl są vendorowane bajt w bajt
(manifesty SHA-256 w `tools/`), ich pełne zestawy testów działają wewnątrz Pawverse.

## Dev
`npm test` uruchamia testy Pawverse (6) + Snake (112) + Puppygirl (20). Zero kroku budowania.

## Szyfr
README w SZ obok PL/EN: [README.sz.md](README.sz.md),
[snake/README.sz.md](snake/README.sz.md),
[puppy/README.sz.md](puppy/README.sz.md). Specyfikacja:
https://antlerpaw.github.io/pawsnap-hub/cipher.html

## Sklep / Battle Pass / Szafka

Tylko kosmetyka: 8 autorskich skinow, PawCoins zdobywane za XP i kosci (nigdy sprzedawane), battle pass 10 tierow free i premium (premium za zdobyte PawCoins), equip widoczny w lobby i Battle Royale. Bez lootboxow, bez pay-to-win, bez prawdziwych pieniedzy.
