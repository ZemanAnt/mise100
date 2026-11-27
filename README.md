# Mise 100 – Přijímačky 2027 | v1.7.0 CERMAT Mastery

Samostatná statická webová aplikace pro žáky 9. třídy. 1 002 vlastních úloh (808 matematických a 194 českých, včetně akademických úloh; část tvoří šablonové varianty). 12 témat, adaptivní trénink ve třech stupních, interaktivní souřadnicová síť, schémata a grafy, šest sektorů, 17 odznaků, dvě pevné modelové varianty A/B (16 matematických a 30 českých úloh v každé; 70/60 minut; 50+50 bodů s vlastním hodnocením), rodičovský přehled a odpočet do 12. dubna 2027. Bez závislostí, účtů a poplatků za AI.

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

## Exam Intelligence 1.2

Osm originálních českých testů CERMAT z roku 2026 pro čtyřleté obory (oba řádné i náhradní termíny, oba předměty). Přímé odkazy na zadání, arch a klíč z oficiálního archivu. Oficiální TAU, archiv dalších ročníků a specifikace 2026/2027. Místní časomíra 70/60 minut přetrvá při obnovení stránky, výsledky 0–50 se zapisují ručně podle oficiálního klíče a odděleně od herních modelů. Součty posledních pokusů stejného termínu jsou do 100 bodů. PDF nejsou zkopírovány do repozitáře; pro otevření online zdrojů je třeba internet. Automatické hodnocení originálních testů ani úplné digitální rýsování nejsou implementovány. Přidáno 44 vlastních náročnějších tréninkových úloh (32 matematických variant čtyř šablon, 12 českých). Zachováno úložiště mise100-v1. Odkazy ověřeny 27. 11. 2026.

## Training Academy 1.3

24 krátkých lekcí ve dvou cestách, 5 úloh na lekci. 4/5 samostatně správně = 2 hvězdy a odemčení další lekce, 5/5 = 3 hvězdy. Denní cíl 1–3 lekce, opakování chyb ihned a správných samostatných odpovědí po 1/3/7/14 dnech. 36 nových vlastních úloh v akademické bance, celkem 666 včetně původních 630. ANO/NE, přiřazování, řazení, krátké textové a číselné odpovědi, dílčí body, souřadnicová síť. Vlastní bodování, nikoli autentické CERMAT; plné rýsování a automatické hodnocení postupu nejsou implementovány. Pomocný záznamový arch pro 8 originálních testů uchovává poznámky lokálně, nikoli automatické hodnocení. Oficiální požadavky https://prijimacky.cermat.gov.cz/menu/specifikace-pozadavku-k-jpz.html . Zachována data, XP i modelové testy.

## Personal Coach 1.4

Miko: original animated SVG robot with idle, wave, think, happy and supportive states; respects prefers-reduced-motion. Local rule-based recommendations from at least five responses, recent independent performance, overdue review and selected subject focus. Editable 10/20/30 minute daily plan (rolling seven days to 12 April 2027; test sessions separate), 12 worked mini-lessons, targeted five-question practice without bypassing academy unlocks, two more difficult fixed model variants C/D with 16 mathematics or 30 Czech questions and 50 points per subject, checkpoint history and same-variant comparisons. Original CERMAT materials and prior XP/history remain separate and preserved. No generative AI, no admissions prediction; fixed variants can be learned through repetition. Local data only. Browser/PWA runtime must be verified after deployment.

## Adventure World 1.5

12 illustrated SVG worlds, 5 cosmetic skins, crystals earned once per independently correct question after upgrade, first boss victory bonus and weekly reward (20 unique correct questions, four completed lessons, one boss win). Bosses require both academy lessons in topic at two stars and 8/10 independent correct answers; practice remains open. Optional local Web Audio effects and Czech speech synthesis when a Czech voice is available; disabled by default, speech only on request in lessons. Interactive rectangle, fraction and linear relationship labs. 336 added original tasks (288 mathematical variants of 24 templates and 48 Czech items); total 1002 including 36 academy tasks. Existing fixed model exams A–D retain original question pools. No paid content, external accounts or real currency. Models not calibrated to official CERMAT. Progress stays local. Browser/audio/PWA behavior must be verified on device.

## Learning Intelligence 1.6

24 separate original diagnostic items (two per topic), no XP or crystals, local resumable answer sheet and delayed feedback. Topic readiness uses up to 20 most recently answered distinct training items since v1.6, independent correctness and minimum sample sizes. Diagnostic results inform coaching for topics with insufficient recent evidence; distractor-linked or numeric error hypotheses, not a diagnosis of the learner's reasoning. Six step-by-step illustrated math examples, eight format-specific practice modes using existing tasks, targeted review and links to official JPZ specifications. The existing 1002 training questions and fixed models A–D are unchanged. No calibrated CERMAT prediction or automatic construction/procedure grading. Local storage only.

## CERMAT Mastery 1.7

Four verified official 2025 regular-term tests added (12 direct test sets total); source archive https://prijimacky.cermat.gov.cz/menu/testova-zadani-k-procvicovani/testova-zadani-v-pdf.html . Three original grid construction exercises with selectable points, line, segment and circle tools and geometric checks; not full freehand CAD or official marking. Three original long texts with 15 comprehension tasks plus six algebra/fraction/geometry/word tasks. Twenty-minute adaptive repair tests using distinct question families, local saved answers, marking for return and delayed feedback. Fixed model exam question pools unchanged. Original official scoring remains manual. No predicted JPZ score. 

Content audit: structural validation of all 1,023 training items (including 36 academy questions), unique IDs, options and expected answer; independent recalculation of 776 original arithmetic/template/coordinate tasks, no mismatches. No exact duplicate question/option/passage groups in the core bank. This does not constitute a complete expert linguistic or pedagogical review. Mixed repair test chooses two topics per subject. Geometry exercises use integer-grid snapping, checks for required circles, lines, segments and points. Four official 2025 tests linked from the official archive, remaining years via archive links.

## Learning RPG 1.8
Six sequential story chapters, original interactive SVG map and six animated guardian variations; six mixed-subject tasks per mission (four selected from existing bank and two new original multi-part tasks), five independent correct tasks to pass. Six cosmetic artifacts, 20 crystals once per first clear. 12 added tasks (1,035 total including academy, plus separate diagnostic). Error notebook captures submitted wrong answers from v1.8 and preserves legacy error markers without inventing answer text; independent correct retry marks resolved. Rolling seven-day report uses new daily aggregate attempts, distinct item IDs, independent correct responses and manually entered official results. No tracking minutes, cloud sync, or automated report delivery. Original model pools unchanged. All new progress stored locally.

Diagnostic and older boss-test answers are captured after submission; skipped tasks store no answer. Campaign and notebook retries are blocked during a timed official or repair test. Six guardians have distinct decorative crests.

## Immersive Learning 1.9
Simplified five-tab navigation with full tool directory and preserved academy pathway. Six local SVG scene illustrations, branching preparation dialogue (math or language hint), live story seal counter based on fully correct independent answers, reduced-motion-aware feedback. Four mini-games (12 new original questions, 1,047 total plus separate diagnostics); use existing lesson grading. Searchable 12-topic library with favorites, worked examples and access to labs. Daily nine-question mixed practice plan (up to three due items, three math and three Czech, remaining slots filled), stable per local date, estimated 15 minutes without enforced timer, completion and best independent score saved. No duplicate completion bonus. Existing models and official archives preserved; no external AI or assets. Browser and Cloudflare deployment need independent verification.

Battle seals are capped at five; sixth independent correct response is celebrated separately. Completed story campaign is shown explicitly on the home screen. Legacy review and digital answer sheet remain reachable from the directory.

## Professional Learning Platform 2.0
16 official test sets (all 2025–2026 regular and replacement dates; direct links). Separate local parent dashboard and first-record official score analysis with repeat separation; not calibrated or verified admissions results. Validated startup/import, blocked writes on damaged primary storage, local recovery checkpoint, manual JSON transfer (replace, no merge; not encrypted, no remote sync). Unified blue/gold tokens and responsive controls, new vector logo and initial loading screen; existing PNG install icons retained as fallback. No new question count inflation. Automatic structural and regression smoke tests in CI. Full human pedagogical review and real mobile/browser deployment remain outstanding.

Regression smoke suite: `node tests/smoke.cjs`. Checks migration, question integrity, archive and first-record analysis, daily and story progress, model exam scoring, corrupt-storage preservation, backup replace/restore and active test guard. GitHub Actions configuration included; external CI run not independently verified.

## CERMAT Exam Simulator 2.1
32 directly linked official tests: all regular and replacement dates 2023–2026; older years via CERMAT archive. One separate fixed 16-group math and 30-group Czech simulation, 50 points per subject, own explicit independent subanswer weights, 70/60 minutes, local persistent draft and delayed feedback, item and format loss analysis. Six new multi-step math items and three adapted open Czech prompts in simulator only; other items selected from existing bank. No official marking of written procedures, no calibrated prediction. Adaptive weekly study plan to 12 April 2027; settings and history local. Legacy bank and A–D unchanged.

## Master Teacher 2.2
12 original guided lessons (six math, six Czech), three checked steps each, four visual types and two original extended reading passages; local resumable progress, explicit solution reveal and error-based recommendations without XP inflation. Two additional fixed simulator variants per subject (B/C), 16 math and 30 Czech groups each, 50 points per subject, distinct bank sources across A/B/C, own partial scoring. A remains unchanged and legacy history/drafts without variant are treated as A. New variants use previously existing training questions; not independently calibrated. No full pedagogical or linguistic review is claimed.

Master Teacher regression tests verify all 36 guided steps, incorrect response and reveal, stored lesson resume, six 50-point simulator models, prior A scoring and timer guards. The guided lessons are separate from the 1,047-item core training bank. Full expert review remains outstanding.

## Adaptive Learning Engine 2.3
Persistent per-item review stages 1/3/7/14/30 days; independent correct answers only advance when due, early correct responses do not advance or postpone the deadline, errors or hints reset. Previous review dates and wrong-answer markers remain available without inventing retrospective retention evidence. Explicit subskill mapping for common math templates and selected Czech grammar/spelling/syntax, remaining items in labeled mixed-topic groups. Difficulty selection uses distinct recent item evidence with cautious thresholds. Long-interval indicator requires at least two distinct items verified after a scheduled ≥14-day interval and ≥80% recent accuracy; not a prediction of mastery. Fixed 12-question weekly check (one per topic, 6 per subject), no hint control, immediate feedback; first completed result per local Monday week preserved. Existing exams and bank retained. No full pedagogical audit.

Adaptive regression checks: 69 skill groups (57 named, 12 mixed-topic groups), staged due dates, early repeat, hint reset, evidence and difficulty changes, weekly first-submission protection across restarts, saved state validation, prior 2.0–2.2 tests and unchanged fixed model pools. New engine changes practice selection, not the original question text or answer keys. Partial editorial sampling of six Czech items did not warrant changing answer keys; broader independent expert review remains outstanding. Weekly score is first submitted answer per item, not the later corrected response.

## Intelligent Tutor 2.4
Rule-based local tutor dialogue with three graduated hints, answer-specific feedback for some numeric patterns, explicit final solution and resumable draft. 64 deterministic math variants in eight families and 12 Czech items, including four questions on two original passages; appended to academy bank with stable IDs and named skill mappings. Tutor completion is recorded separately from independent training and exam scores. Eight math families include four word-problem types. Targeted recommendation uses matching unresolved errors, adaptive skill status and recent tutor outcomes. Rolling 7/30/90-day tutor summaries (last 300 records). No external AI or cloud transfer. Existing fixed model pools are unchanged; full expert content audit remains outstanding.

Tutor regression checks cover all 76 answer keys, three hints, correct/incorrect/reveal paths, local restore, statistics, timed test exclusion, unchanged fixed simulator pools and all previous regression suites. Independent algebraic recalculation of 64 generated math variants and structural check of 1,123 training questions passed. Tutor records are deliberately separate from XP and retention evidence. The recommended remediation now also considers named Czech skills. Sampled legacy Czech items without altering fixed exam keys; full human editorial and difficulty audit remains outstanding.

## Knowledge Quality & Exam Readiness 2.5
Official 2026/2027 specification linked; broad coverage map is not item-level certification. 20 original multi-part questions, 16 math and four Czech. Structural/duplicate audit and review queue; legacy v17-m-1 excluded from new adaptive selection, due review and new daily/weekly plans, existing plans and fixed model questions unchanged. Thales construction labeled enrichment. Target scores by subject, mean of last three distinct first-record official scores, non-predictive gap, priorities from adaptive evidence and latest simulator lost points; weekly plan entry. Main home simplified. Full expert audit and browser/mobile performance validation pending.

Added goal-aware allocation of short study blocks based on gaps from first recorded scores, with provisional allocation when evidence is missing. All 20 added multi-part keys exercised, 16 new math tasks independently checked. 19 repeated prompt pairs are flags, not proven duplicates. Excluded enrichment from newly selected story, boss, format and repair practice as well. Six regression suites passed; fixed model signatures unchanged. Existing daily/weekly stored plans are retained. The official specifications source is https://prijimacky.cermat.gov.cz/menu/specifikace-pozadavku-k-jpz.html (2026/2027).

## Ultimate Exam Preparation 2.6
New independent D/E digital simulator variants (16 math and 30 Czech groups per variant, 50 points per subject), selected requirement mapping based on current CERMAT 2026/2027 specification C1. A–C unchanged. New models are original practice, not certified comprehensive or calibrated tests. Timing strategy and flagged items, blank vs incorrect point loss, self-reported cause labels; no automatic inference of carelessness. Selected requirement map (27 categories); paper workshop with four self-check tasks, no automatic construction/process marking. 14/30-day rolling intensive plan. Existing 1,143 core items remain unchanged, new tests separate. Full content review remains outstanding.

D/E Czech prompts differentiated where shared; related templates and skills are intentionally repeated, not equivalent independent psychometric forms. Approximate visible-screen timing in D/E recorded only for short active intervals; excludes background time and does not measure thinking on paper. Classifications can be cleared. Seven regression suites passed, legacy fixed models unchanged. Sources: https://prijimacky.cermat.gov.cz/menu/specifikace-pozadavku-k-jpz.html (math C1 pp. 10–11, Czech C1 pp. 9–11). No complete item-by-item expert certification.
