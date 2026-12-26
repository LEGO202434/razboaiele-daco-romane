# Războaiele daco-romane

Site despre războaiele dintre daci și romani (101–102 și 105–106), pentru elevi.

Online: https://lego202434.github.io/razboaiele-daco-romane/

Pe pagina principală sunt povestea în 7 scene, lecția, o cronologie, un dicționar și un test cu 10 întrebări. În folderul `pagini` mai sunt 31 de articole, fiecare cu un mini-test.

## Cum îl deschizi

Dublu-clic pe `index.html`. Nu trebuie instalat nimic și merge și fără internet.

Dacă vrei un clasament comun pentru toată clasa, ai nevoie de [Node.js](https://nodejs.org) 22.5 sau mai nou. Deschide un terminal în folderul proiectului și scrie:

```
npm start
```

În terminal apar două adrese: una pentru calculator și una pentru telefoanele de pe același Wi-Fi. Fără server, rezultatele la test se salvează doar în browserul fiecăruia.

## Ce e în fiecare folder

- `index.html`: pagina principală
- `pagini/`: articolele din enciclopedie
- `css/style.css`: stilurile paginii principale
- `css/pagini.css`: stilurile articolelor
- `js/`: câte un fișier pentru fiecare lucru (testul, clasamentul, pașaportul dacic)
- `imagini/`: sculpturile și ilustrațiile
- `server/`: serverul și baza de date SQLite
- `research.md` și `research/`: sursele pentru datele istorice
- `arhiva/film-3d/`: prima versiune a începutului, un film 3D

## Cum adaug o întrebare la test

În `js/intrebari.js` copiez o întrebare și îi schimb textul. `corect` e numărul variantei bune, numărat de la 0. Dacă există deja rezultate salvate, trebuie șters folderul `data`, pentru că ele au fost făcute cu întrebările vechi.

## Cum merge lumina de pe sculpturi

Fiecare sculptură are două poze puse una peste alta: una luminată din stânga și una din dreapta. Poza de deasupra apare și dispare încet, cu o animație din `css/style.css` (`plimba-lumina`), așa că par să se miște și umbrele.
