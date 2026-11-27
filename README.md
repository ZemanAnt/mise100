# Mise 100 – Přijímačky 2027 | v1.0.0

Samostatná statická webová aplikace pro žáky 9. třídy. 154 vlastních úloh (110 matematika, včetně 96 variant šesti šablon, a 44 čeština), 12 témat, denní mise, opakování chyb, XP, historie, 20úlohový Boss test (30 min). Bez závislostí, účtů a poplatků za AI. Nejde o oficiální aplikaci CERMAT ani o plnou simulaci JPZ.

## Nasazení – Cloudflare Pages (Git integration)

1. V Cloudflare Dashboard otevři Workers & Pages a vytvoř nový projekt Pages přes připojení GitHubu.
2. Vyber repozitář ZemanAnt/mise100 a produkční větev main.
3. Framework preset: None. Build command: prázdné. Build output directory: . (kořen repozitáře). Root directory: výchozí.
4. Save and Deploy. Cloudflare přidělí HTTPS adresu *.pages.dev.
5. Otevři adresu na mobilu. Android/Chrome: Instalovat aplikaci / Přidat na plochu. iOS/Safari: Sdílet > Přidat na plochu.
6. Ověř v Nastavení stav offline režimu, vypni internet a znovu otevři aplikaci z plochy.

Po propojení se nové commity do main nasazují automaticky. Žádné proměnné prostředí ani databáze nejsou potřeba.

## Lokální spuštění

V kořenové složce spusť `python -m http.server 8000` a otevři `http://localhost:8000`. Na mobilu použij HTTPS hosting pro funkční service worker.

## Data a aktualizace

Pokrok je uložen v localStorage konkrétního prohlížeče/originu; není automaticky synchronizován mezi zařízeními. Nastavení umožňuje export a import zálohy JSON. Mazání dat prohlížeče může pokrok odstranit. Při aktualizaci změň verzi CACHE v sw.js.

## Omezení

Zkrácené modelové testy, základní obtížnost a omezená variabilita generovaných matematických šablon. Zatím bez rýsovacích úloh, komplexních grafů, autentického bodování CERMAT, serverové synchronizace a adaptivního stupňování obtížnosti. Rozhraní používá barvy společně se symboly a textem. Instalaci a offline režim ověř po nasazení.
