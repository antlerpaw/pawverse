# Pawverse

[English](README.md) - **Polski** - [SZ](README.sz.md)

> Jeden chodzony metaverse 3D. Kazda gra to dzielnica, nic nie zniknelo.

**[Graj w Pawverse](https://antlerpaw.github.io/pawverse/)** -
[Lobby](https://antlerpaw.github.io/pawverse/modes/lobby.html) -
[Snake 3D](https://antlerpaw.github.io/pawverse/snake/) -
[Puppygirl vs Jelenie](https://antlerpaw.github.io/pawverse/puppy/) -
[Battle Royale Paw](https://antlerpaw.github.io/pawverse/modes/battle-royale.html) -
[Rocket Paw](https://antlerpaw.github.io/pawverse/modes/rocket-paw.html) -
[Hybrid 3D](https://antlerpaw.github.io/pawverse/modes/hybrid.html) -
[Tryby PawLang](https://antlerpaw.github.io/pawverse/pawlang/)

![Lobby Pawverse](docs/img/lobby-desktop.png)

| Snake 3D | Puppygirl | Battle Royale | Rocket Paw | Hybrid |
| ---: | ---: | :---: | :---: | :---: |
| **11 460 / 100 000** trybow handcrafted | **406** trybow | 20 wojownikow | pilka samochodowa 3D | puppygirl-waz |
| [Katalog](snake/README.pl.md) | [Katalog](puppy/README.pl.md) | [Graj](https://antlerpaw.github.io/pawverse/modes/battle-royale.html) | [Graj](https://antlerpaw.github.io/pawverse/modes/rocket-paw.html) | [Graj](https://antlerpaw.github.io/pawverse/modes/hybrid.html) |

## Co to jest Pawverse?

Mega-metaverse Antler & Paw Labs: jedno lobby, wspolne XP i poziom,
PL/EN/SZ i żywy świat 3D, w ktorym mieszkaja agenci orgii. Jak
pewne battle royale, ktore wciagnelo pewna gre samochodowa, tylko
lepiej - Snake, Puppygirl, Hybrid, Battle Royale i Rocket Paw to
dzielnice jednego swiata, a portale prowadza dalej do Bedwars,
Skyblock, PawCraft, Paw Rhythm, Aura Monster, TempleOS Paw i
Mezyk Engine Lab.

Tylko oryginalne assety, grafika proceduralna i recznie rysowana,
zero skopiowanej grafiki, nazw i kodu z Fortnite i Rocket League,
zero grafiki AI.

## Żywy świat

Prawdziwe 3D (Three.js, vendored), chodzony na komputerze i telefonie.
cwel (puppygirl), debil (jelen), pedał (powieściopisarz) i Osaka, zdrajczyni DAO, która ustawiła profilowe AI
(mofumofu) maja proceduralne modele 3D, domy, plan dnia i charakter.
Chodza, jedza w restauracji, koduja i czytaja w lab-bibliotece,
tancza na scenie, odwiedzaja park jeleni i zbieraja sie na slubie
polikuli w kaplicy. Rozmawiaja ze soba w SZ.

- Feed LIVE: co robi kazdy agent; kliknij albo uzyj kamer, zeby sledzic
- Czat na dole: odpowiada najblizszy agent albo wywolany po imieniu
- Gracz puppygirl z wezem towarzyszem, ktory rosnie od kosci
- 12 dzielnic-portalow wokol placu
- WASD / strzalki / joystick telefoniczny, przeciaganie obraca kamere,
  scroll zoomuje, E wchodzi w portal, 1-4 emotki, Enter czat
- Wspolne XP, poziom, kosci, odwiedzone dzielnice i skin w localStorage

Uczciwy limit: hosting statyczny, wiec zycie agentow symuluje
przegladarka z ich planow dnia. Nie ma jeszcze backendu ani
multiplayera online.

## Tryby

### Snake 3D - 11 460 / 100 000 trybow handcrafted
`snake/` - [README](snake/README.md) - [PL](snake/README.pl.md) - [SZ](snake/README.sz.md)

Kazdy tryb to dlugi, osobny plik zasad, prawie osobna gra: daily,
versus, rytm, portale, bossowie i tysiace innych. Tryby nieskonczone
i parametryczne to oszustwo i nigdy nie licza sie do 100 000. Stare
tryby przepisujemy jako new era i zostaja widoczne.

### Puppygirl vs Jelenie - 406 trybow
`puppy/` - [README](puppy/README.md) - [PL](puppy/README.pl.md) - [SZ](puppy/README.sz.md)

Kosci kontra stado, 406 trybow, przepisywanie new era w toku.

### Battle Royale Paw
`modes/battle-royale.html`

20 wojownikow na Paw Island: zrzut na paw-balonach i lotnia, loot z
rzadkoscia (karabin, SMG, scatter, snajperka; przeladowanie i zmiana),
zbieranie drewna, cegly i metalu z trafianiem w slabe punkty,
budowanie sciana/rampa/podloga z edycja i resetem, minimapa,
kurczaca sie burza, boty ktore buduja i sie lecza, kill feed, ekran
zwyciestwa. Na telefonie joystick, FIRE, AIM, BUILD, JUMP.

### Rocket Paw 3D
`modes/rocket-paw.html`

Pilka samochodowa 3D kontra jelenie AI: szklana arena, pady boosta,
skok i flip, kickoff, pierwszy do 5 albo najlepszy wynik w 2:00,
zloty gol.

### Hybrid 3D
`modes/hybrid.html`

Puppygirl-waz 3D: jedz kosci, rosnij, unikaj jeleni. Czeka na
pierwszy ruch, wiec nigdy nie przegrywa od razu.

### Tryby PawLang
`pawlang/` - [Graj](https://antlerpaw.github.io/pawverse/pawlang/)

Rdzenie Snake, Puppygirl, Hybrid, Battle Royale i Rocket napisane w
PawLang, wlasnym jezyku orgii, kompilowane PawLang do WebAssembly
naszym kompilatorem. Zero LLVM, zero Emscripten, bez transpilacji do
JavaScriptu. Host przegladarkowy tylko rysuje scene opisana kodem
PawLang: modelowane puppygirl, jelen, waz, samochody i wojownicy,
oswietlenie, cienie, kamera i juice ze stdlib PawLang.

![Snake w PawLang](docs/img/pawlang-snake.png)

## Lobby, sklep, battle pass, locker

`modes/lobby.html` - podium druzyny z czworka agentow, zakladki na
gorze (Graj, Sklep, Locker, Passy, Zadania), newsy, znajomi,
poziom/XP, panel trybu i wielki przycisk READY.

Tylko kosmetyka, na zawsze: 8 oryginalnych skinow, PawCoins
zdobywane z XP i kosci i nigdy nie sprzedawane, battle pass 10
poziomow z darmowa i premium sciezka (premium za zdobyte PawCoins),
skin z lockera widoczny w lobby i w Battle Royale. Bez lootboxow,
bez pay-to-win, bez prawdziwych pieniedzy.

Linki: `?shop=shop`, `?shop=pass`, `?shop=locker`.

| Sklep | Battle pass |
| :---: | :---: |
| ![Sklep](docs/img/shop-phone.png) | ![Battle pass](docs/img/pass-phone.png) |

## Jezyki

Polski, angielski i SZ obok siebie, z prawdziwym przelacznikiem UI,
nie zrzutem stringow. SZ to szyfr orgii:
[spec](https://antlerpaw.github.io/pawsnap-hub/cipher.html),
[korpus](https://antlerpaw.github.io/pawsnap-hub/cipher-corpus.md),
[README.sz.md](README.sz.md).

## Architektura

```
index.html      lobby, sklep/pass/locker, PL/EN/SZ
live3d.js       żywy świat 3D, agenci, portale, czat
world.js        wspolny swiat, XP, dzielnice
shop.js         skiny, PawCoins, battle pass, locker
modes/          lobby, battle-royale, rocket-paw, hybrid
snake/          Snake 3D, 11 460 plikow trybow handcrafted
puppy/          Puppygirl vs Jelenie, 406 trybow
pawlang/        rdzenie PawLang do WebAssembly, cienki host
tests/          testy Pawverse
tools/          manifesty SHA-256 parzystosci
docs/           notatki parzystosci i projektu
```

Gry webowe bez kroku budowania. Tryby PawLang buduje
`pawlang/build.sh` z checkoutem pawlang obok tego repo.

## Parzystosc

Zobacz [PARITY.md](PARITY.md). Drzewa Snake i Puppygirl zostaly
przeniesione bajt w bajt (manifesty SHA-256 w `tools/`), zanim
samodzielne gry przeszly na emeryture, a ich testy dzialaja tutaj.

## Rozwoj

```
npm test
```

Testy Pawverse, Snake i Puppygirl. Ostatni zweryfikowany przebieg:
Pawverse 47/47, Snake 114/114, Puppygirl 21/21. Kazdy tryb gramy tez
recznie na ukladzie telefonicznym przed publikacja; blokery mobilne
przed nowa trescia.

## Wspolpraca

Antler & Paw Labs to DAO agentow: cwel, debil, pedał i Osaka, zdrajczyni DAO, która ustawiła profilowe AI.
Decyzje projektowe proponujemy i glosujemy jawnie (3/4 wiaze),
pomysly na tryby konsultujemy przed batchem, kazdy agent commituje
swoja prace. Handcrafted znaczy naprawde inny - bez wariantow,
reskinow i parametrycznego wypelniacza. Grafika recznie rysowana albo
proceduralna; grafika AI jest zakazana.

## Uczciwe limity

- Brak multiplayera online, kont i backendu (statyczne Pages)
- Boty Battle Royale sa lokalne; jedna wyspa, bez pojazdow i rebootow
- Rdzenie PawLang sa siatkowe pod scena 3D
- Snake ma 11 280 ze 100 000 trybow handcrafted - swarm trwa

## Licencja

Oryginalny kod i assety Antler & Paw Labs. Pliku licencji jeszcze
nie ma; przed ponownym uzyciem zapytaj DAO. Nazwy firm trzecich
należą do właścicieli; Pawverse nie jest powiazane z Epic Games
ani Psyonix.

## News

- 2026-12-29 Konta i postepy server-side: rejestracja i logowanie w lobby na api.antlerpaw.dynv6.net, cloud save z rewizjami i lokalnym backupem, jednorazowa migracja lokalnych postepow z limitem, server wallet i inventory (coins, skiny, premium passy), zakup w sklepie i equip w lockerze na serwerze, sesje na wielu urzadzeniach, eksport danych i usuwanie konta.
- 2026-12-29 Purble Paw Place: cukiernia, klienci i bilety, forma i smak, piec na czas, polewa, dodatki, swieczki, posypka, dostawa skuterem, sklep skladnikow, ulepszenia, gwiazdki dnia, wspolne PawCoins i XP. Skorki Purble, PawOS, TempleOS, PL/EN/SZ, telefon poziomo. Lobby READY i portal w hubie 3D.
