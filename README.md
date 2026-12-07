# Vrtić Bonum: sajt

Običan statički sajt (HTML, CSS, JS). Nema instalacije ni build koraka. Vercel ga diže direktno iz roota repozitorija, a radi i na GitHub Pagesu.

`index.html` je napravljen iz dizajna u `design/Main.dc.html` (desktop) i `design/Telefon.dc.html` (telefon). Dizajn je izvor istine: kad se dizajn promijeni, sajt se ponovo izgradi iz njega.

## Šta je u folderu

```
index.html          cijela stranica
404.html  favicon.svg  robots.txt  .nojekyll
assets/css/style.css
assets/js/main.js   meni, forma za posjetu, jelovnik, lokacije, obavijest, animacije
assets/js/vendor/   GSAP, ScrollTrigger, Lenis (lokalno, bez CDN-a)
assets/fonts/       Grandstander, Lexend, Nunito (lokalno)
assets/img/         fotografije, logo i karte
design/             izvorni dizajn (Claude Design) i design system
```

## Forma "Zakažite posjetu"

Sajt nema server. Na vrhu `assets/js/main.js` su dvije postavke:

- `FORM_TO` je adresa na koju ide poruka (sada `info@vrticbonum.org`).
- `FORM_ENDPOINT` je prazan. Dok je prazan, "Zakažite posjetu" otvara e-mail program s popunjenom porukom koju roditelj samo pošalje.

Za pravo slanje bez e-mail programa napravi besplatnu formu na formspree.io (ili web3forms.com) i upiši njenu adresu:

```js
var FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxxx';
```

Termini i dani su prijedlog (radni dani, 15 dana unaprijed), ne stvarni kalendar vrtića.

## Šta mijenjati

- Tekstovi: `index.html`, običan tekst između tagova.
- Slike: `assets/img/` (zamijeni istim imenom fajla). Fotografije su većinom stock i ne prikazuju vrtić Bonum, pa ih prije objave treba zamijeniti pravim, uz pristanak roditelja.
- Telefon, adresa, e-mail: traži `033 565 255`, `Alipašina 22a` i `info@vrticbonum.org` u `index.html` i `assets/js/main.js`.
- Animacije se gase same kod ljudi koji imaju uključeno "smanji pokrete" u sistemu.
