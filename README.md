# Mise 100 – Přijímačky 2027 | v1.1.0 Smart Learning

Samostatná statická webová aplikace pro žáky 9. třídy. 586 vlastních úloh (470 matematických, z nichž 360 nových jsou varianty 18 šablon; 116 českých). 12 témat, adaptivní trénink ve třech stupních, interaktivní souřadnicová síť, schémata a grafy, šest sektorů, 17 odznaků, dvě pevné modelové varianty A/B (16 matematických a 30 českých úloh v každé; 70/60 minut; 50+50 bodů s vlastním hodnocením), rodičovský přehled a odpočet do 12. dubna 2027. Bez závislostí, účtů a poplatků za AI.

## Nasazení – Cloudflare Workers (aktuální produkce)

Repozitář je propojený s Cloudflare Workers. Příkaz `npx wrangler deploy`, kořen `/`, produkční větev `main`, bez build příkazu. Konfigurace `wrangler.jsonc` a `.assetsignore` jsou již v repozitáři. Produkční adresa: https://mise100.zeman-ant28.workers.dev/

## Alternativní nasazení – Cloudflare Pages (Git integration)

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

Modely jsou vlastní tréninkové úlohy s vlastním bodováním bez dílčích bodů; nejsou totožné s CERMAT a jejich skóre není predikce přijetí. Obtížnost je pravidlová, odhadovaná ze samostatně zvládnutých posledních odpovědí, nikoli AI ani psychometricky kalibrovaná. Geometrie zahrnuje schémata a dotykový výběr bodů, nikoli kompletní rýsování kružítkem a pravítkem. Rodičovský přehled je lokální, ne vzdálený účet. Rozpracovaný model se ukládá do sessionStorage, návrat po úplném zavření prohlížeče není zaručen. Termíny JPZ: https://prijimacky.cermat.gov.cz/menu/jednotna-prijimaci-zkouska/prihlasky-na-ss.html .

Verze PWA má verzované JS/CSS zdroje, nový service worker a zachovává klíč localStorage `mise100-v1`. Ověř instalaci, aktualizaci a offline režim na skutečném zařízení po nasazení.
