# Slagerij Everaert

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** Elke gids toont andere openingsuren, voor donderdag zelfs drie verschillende, en nergens staat wat de slager maakt. Voor een feest bellen klanten met dezelfde vraag: hoeveel vlees heb ik nodig?

**Oplossing:** Klanten vullen in met hoeveel ze zijn en zien meteen hoeveel vlees ze ongeveer nodig hebben. De bestelling komt volledig binnen, met dag, uur en naam. De uren staan op één plek juist.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Loofblommestraat 17, telefoon 09 221 53 62 | Google Maps en gidsen |
| Everaert Tony BV, BE 0819.044.541 | Companyweb en Trendstop |
| Slager en traiteur | Joyn, Webhero, handelsgids.be |
| Zondag en maandag gesloten, dinsdag 8:00 tot 12:30 en 13:30 tot 18:30 | Google Maps, december 2026, en alle gidsen |
| Woensdag, vrijdag en zaterdag | Meest voorkomende uren in openingsuren.com, handelsgids.be en Webhero |
| Vers vlees, slaatjes, bereide gerechten, bokalen en wijn | Foto van de toog op Google Maps |

## Nog na te vragen bij de zaak
- De uren van donderdag (drie bronnen, drie antwoorden) en van woensdag, vrijdag en zaterdag.
- De hoeveelheden per persoon. Op de site staan gangbare richtlijnen, de slager kent zijn klanten beter.
- Welke formules hij wil aanbieden, met prijs.
- Tot wanneer klanten mogen bestellen en via welk mailadres.
- Of er studenten nodig zijn en voor welke taken.
- Een logo als dat er is. De naam is nu gezet in een letter die bij de zaak past.
- Toestemming voor de foto van de toog, of een eigen foto.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.
