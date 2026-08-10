# Glamur Pozivnice — početna verzija

## Struktura

glamur-pozivnice/
├── index.html
├── pozivnice.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── (ovde ubaciti logo i fotografije)

## Logo

U `index.html` trenutno postoji stilizovan placeholder:

`GLAMUR / POZIVNICE`

Kada dobiješ logo, u istom mestu zameni `.logo-placeholder` element sa:

<img class="logo-image" src="images/logo.png" alt="Glamur Pozivnice">

Ako se fajl zove drugačije, samo promeni putanju.

## Važno — dark mode

Sajt je namerno zaključan na svetlu/pastelnu paletu:

`color-scheme: light;`

Postoji i dodatna `prefers-color-scheme: dark` zaštita u CSS-u, tako da telefon sa uključenim dark mode-om neće prebaciti sajt u tamne boje.

## PHP

Za ovu početnu stranicu PHP nije potreban.

HTML + CSS + JavaScript su dovoljni. PHP ćemo dodati tek ako uvedemo backend funkcije, npr. slanje i čuvanje porudžbina, kontakt formu, administraciju ili bazu podataka.

## Sledeća faza

`pozivnice.html` je samo placeholder. Sledeće možemo napraviti:
- kategorije pozivnica
- kartice sa fotografijama
- filtere
- detaljnu stranicu svake pozivnice
- dugme "Poruči"
- formu za poručivanje
- WhatsApp / Instagram kontakt
