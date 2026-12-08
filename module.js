/* Intensivkurs Optionshandel – Vertiefungsmodule A–H, Glossar, Formeln, IBKR-Seite, Vorlagen. Alle Zahlen hypothetisch. */
{
const T=K.T;

K.M.push({id:'a',t:'Risikomanagement und Positionsgrösse',ph:'Vertiefung',dur:'2 Std.',
goal:`Du legst ein Risikobudget pro Trade und für alle offenen Positionen fest, berechnest die Anzahl Kontrakte, verstehst, warum Verluste überproportional schwer aufzuholen sind, und kennst die nötige Trefferquote für dein Chance/Risiko-Verhältnis.`,
plan:[['30 Min.','Risikobudget und Positionsgrösse'],['20 Min.','Drawdown und Verlustserien'],['20 Min.','Trefferquote und Chance/Risiko'],['25 Min.','Übungen und Rechentrainer'],['25 Min.','Quiz']],
rev:[{q:`Stopp-Verlust USD 452, USD/CHF 0.80. In CHF?`,a:`CHF 361.60.`},{q:`Was heisst «konservative» Positionsgrösse bei Long-Optionen?`,a:`Die ganze Prämie darf verloren gehen und liegt trotzdem im Budget.`}],
sec:[
{h:'Risikobudget pro Trade',b:`<p>Das <b>Risikobudget</b> ist der Betrag, den du bei einem Trade höchstens verlieren willst, wenn dein Plan scheitert. Übliche Richtgrösse für Übungs- und Einsteigerkonten: <b>0.5 bis 2 % des Kontos</b>. Bei CHF 25’000 und 1 % sind das CHF 250, bei 2 % CHF 500.</p>
<div class="formula">Anzahl Kontrakte = abrunden( Risikobudget ÷ Verlust je Kontrakt )</div>
<p>Den Verlust je Kontrakt bestimmst du auf eine von zwei Arten: <b>konservativ</b> als ganze Prämie (plus Gebühren), oder <b>mit Stopp</b> als geschätzter Optionsverlust bei Erreichen der Invalidation. Wer mit Stopp rechnet, muss ihn konsequent umsetzen und Kurslücken einkalkulieren.</p>`},
{h:'Gesamtrisiko und Korrelation',b:`<ul><li>Lege ein <b>Gesamtbudget</b> fest, z. B. höchstens 5 % des Kontos in allen offenen Trades zusammen und höchstens 3 offene Positionen.</li><li>Ein Call auf QQQ und ein Call auf SPY sind fast dieselbe Wette: Die Indizes bewegen sich meist gemeinsam. Zähle solche Positionen zusammen.</li><li>Auch DAX und US-Indizes laufen in starken Abverkäufen oft gleich.</li></ul>`},
{h:'Verluste wiegen schwerer als Gewinne',b:`<div class="formula">Nötiger Gewinn zum Aufholen = 1 ÷ (1 − Verlust) − 1</div>
${T(['#Verlust','#nötiger Gewinn'],[['10 %','11.1 %'],['20 %','25.0 %'],['30 %','42.9 %'],['50 %','100.0 %'],['75 %','300.0 %']])}
<p>Darum ist das Ziel der ersten Phase nicht maximaler Gewinn, sondern <b>Kapital erhalten und Erfahrung sammeln</b>.</p>`},
{h:'Verlustserien sind normal',b:`<p>Bei einer Trefferquote von 40 % ist die Wahrscheinlichkeit, dass <b>bestimmte</b> 5 Trades in Folge verlieren, 0.6<sup>5</sup> = 7.8 %. Über 100 Trades hinweg ist eine Serie von 5 oder mehr Verlusten sehr wahrscheinlich. Mit 2 % Risiko je Trade sind 5 Verluste etwa −10 %; mit 10 % Risiko je Trade wären es etwa −41 %.</p>`},
{h:'Trefferquote und Chance/Risiko',b:`<div class="formula">Break-even-Trefferquote = 1 ÷ (1 + Chance/Risiko)</div>
<p>Bei Chance/Risiko 2 reicht eine Trefferquote über 33.3 %, um langfristig nicht zu verlieren (vor Kosten). Bei 1 braucht es über 50 %. Long-Optionen haben oft eine eher tiefe Trefferquote, weil Richtung, Ausmass und Timing stimmen müssen; darum brauchst du ein gutes Chance/Risiko.</p>`}],
ex:[{h:'Kontrakte berechnen',b:`<p>Konto CHF 25’000, Budget 2 % = CHF 500, USD/CHF 0.80. 510er Call zu 11.55, geschätzter Stopp-Verlust USD 452 je Kontrakt = CHF 361.60.</p>
<p><b>Mit Stopp:</b> 500 ÷ 361.60 = 1.38 → <b>1 Kontrakt</b>. <b>Konservativ:</b> Prämie 1’155 × 0.80 = CHF 924 &gt; 500 → <b>0 Kontrakte</b> dieses Calls; Alternative: 520er Call zu 7.95 = CHF 636, immer noch zu hoch; oder aussetzen bzw. Micro-/ETF-Produkt mit kleinerem Kontraktwert wählen.</p>`},
{h:'Fixer vs. prozentualer Einsatz',b:`<p>10 Verluste von je 2 %: Mit fixem Betrag (2 % vom Startkapital CHF 25’000 = 500) bleiben CHF 20’000. Mit 2 % vom jeweils aktuellen Konto: 25’000 × 0.98<sup>10</sup> = <b>CHF 20’426.80</b>. Prozentual schrumpft der Einsatz in Verlustphasen automatisch.</p>`}],
mist:[`<b>Positionsgrösse nach Gefühl.</b> Immer rechnen.`,`<b>Nach Verlusten den Einsatz erhöhen, um «aufzuholen».</b> Der direkteste Weg in einen grossen Drawdown.`,`<b>Mehrere korrelierte Positionen einzeln betrachten.</b>`,`<b>Den billigsten OTM-Call wählen, damit die Prämie ins Budget passt.</b> Dann lieber kein Trade oder ein kleineres Produkt.`],
ux:[{q:`Konto CHF 40’000, Budget 1.5 %. Geschätzter Verlust je Kontrakt CHF 260. Wie viele Kontrakte?`,a:`Budget CHF 600; 600 / 260 = 2.3 → <b>2 Kontrakte</b>.`},{q:`Chance/Risiko 2.5. Break-even-Trefferquote?`,a:`1 / 3.5 = <b>28.6 %</b>.`},{q:`Konto −35 %. Nötiger Gewinn?`,a:`1 / 0.65 − 1 = <b>53.8 %</b>.`}],
gen:['crv','drawdown','kosten'],
qz:[{q:`Konto CHF 25’000, Risiko 1 %. Budget in CHF?`,n:250,tol:.5,e:`25’000 × 0.01.`},
{q:`Budget CHF 500, Verlust je Kontrakt CHF 180. Anzahl Kontrakte?`,n:2,tol:.01,e:`2.78 → abrunden auf 2.`},
{q:`Konto −25 %. Nötiger Gewinn in % (auf 0.1)?`,n:33.3,tol:.06,e:`1 / 0.75 − 1.`},
{q:`Chance/Risiko 2. Break-even-Trefferquote in % (auf 0.1)?`,n:33.3,tol:.06,e:`1 / 3.`},
{q:`Trefferquote 40 %. Wahrscheinlichkeit, dass 4 bestimmte Trades in Folge verlieren, in % (auf 0.1)?`,n:13,tol:.06,e:`0.6⁴ = 0.1296.`},
{q:`Long Call QQQ und Long Call SPY gleichzeitig. Wie behandelst du das Risiko?`,o:[`Als zwei unabhängige Risiken`,`Weitgehend als ein gemeinsames Risiko`,`Gar nicht`],a:1,e:`Hohe Korrelation.`},
{q:`Nach drei Verlusten willst du den Einsatz verdoppeln. Bewertung?`,o:[`Sinnvoll, um aufzuholen`,`Regelbruch, erhöht das Ruinrisiko`,`Egal`],a:1,e:`Risikobudget bleibt fix oder sinkt.`},
{q:`Prämie CHF 924 je Kontrakt, Budget CHF 500, konservative Methode. Kontrakte?`,n:0,tol:.01,e:`Prämie über Budget → 0.`}],
task:`<ol><li>Lege schriftlich fest: Risiko je Trade (%), Gesamtrisiko (%), maximale Anzahl offener Positionen, Regel für korrelierte Positionen.</li><li>Trage die Werte in die Plan-Vorlage ein und nutze sie bei jedem Simulator- und Paper-Trade.</li></ol>`,
fix:{t:`Kurz nachgeschult: Kontrakte = abrunden(Budget ÷ Verlust je Kontrakt). Aufholgewinn = 1/(1−Verlust) − 1. Break-even-Trefferquote = 1/(1+CRV).`,q:`Budget CHF 300, Verlust je Kontrakt CHF 140. Kontrakte?`,a:`300/140 = 2.14 → <b>2</b>.`},
sum:[`Risiko je Trade 0.5–2 % des Kontos.`,`Kontrakte = abrunden(Budget ÷ Verlust je Kontrakt).`,`Korrelierte Positionen zusammenzählen.`,`Verluste brauchen überproportional grosse Gewinne zum Aufholen.`,`Chance/Risiko bestimmt die nötige Trefferquote.`],
cards:[['Risikobudget','Maximaler geplanter Verlust je Trade, z. B. 1–2 % des Kontos.'],['Anzahl Kontrakte','abrunden(Budget ÷ Verlust je Kontrakt).'],['Aufholgewinn nach Verlust','1 ÷ (1 − Verlust) − 1.'],['Break-even-Trefferquote','1 ÷ (1 + Chance/Risiko).'],['Korrelation','Gleichlaufende Positionen sind ein gemeinsames Risiko.']]});

K.M.push({id:'b',t:'Orders und Trade-Management bei IBKR',ph:'Vertiefung',dur:'2 Std.',
goal:`Du kennst die für Optionen sinnvollen Order-Typen bei IBKR, setzt Ziel- und Stopp-Regeln technisch um, kannst Teilgewinne mitnehmen, eine Position in einen späteren Verfall rollen und Kommissionen berechnen.`,
plan:[['30 Min.','Order-Typen und Gültigkeit'],['30 Min.','Bracket, OCA, bedingte Orders'],['20 Min.','Teilverkauf und Rollen'],['20 Min.','Kosten'],['20 Min.','Quiz']],
rev:[{q:`Welche Order-Art ist Standard für Optionen?`,a:`Limit, Start beim Mid.`},{q:`Warum Stopp am Basiswert statt auf der Option?`,a:`Breite Options-Spreads lösen Stopps auf der Option zu früh oder zu schlechten Preisen aus.`}],
sec:[
{h:'Order-Typen',b:`${T(['Typ','Was','Für Optionen'],[['Limit (LMT)','Kauf höchstens / Verkauf mindestens zum Limit','Standard'],['Market (MKT)','sofort zum besten verfügbaren Preis','vermeiden'],['Stop (STP)','wird bei Erreichen eines Preises zur Market-Order','auf der Option riskant'],['Stop-Limit','wird bei Erreichen zur Limit-Order','besser als STP, kann unausgeführt bleiben'],['Adaptive (IBKR-Algo)','Limit, das der Algo zwischen Bid und Ask arbeitet','gute Alternative zum manuellen Nachziehen']],1)}
<p><b>Gültigkeit:</b> DAY (verfällt am Tagesende) oder GTC (gilt bis auf Widerruf). Für Gewinnziele auf mehrere Tage kann GTC sinnvoll sein; prüfe offene Orders täglich.</p>`},
{h:'Ziel und Stopp technisch umsetzen',b:`<ul><li><b>Bracket-Order</b>: Kauforder mit angehängter Gewinnmitnahme (Limit) und Stopp. Ziel und Stopp bilden eine OCA-Gruppe («one cancels all»): Wird eine ausgeführt, wird die andere storniert.</li><li><b>Bedingte Order</b> (Conditions): Verkaufsorder für die Option, die erst aktiv wird, wenn der <b>Basiswert</b> einen Preis erreicht. So setzt du «Stopp am Basiswert» um.</li><li><b>Manuell</b>: Nach Börsenschluss (US: 22:00 Schweizer Zeit, bei Sommerzeit-Verschiebungen abweichend) Schlusskurs gegen Invalidation prüfen; bei Verletzung am nächsten Tag mit Limit verkaufen. Für Einsteiger oft am klarsten.</li></ul>
<p class="small">Bezeichnungen und Menüs unterscheiden sich zwischen TWS, IBKR Desktop und Mobile. Teste jede Order-Art zuerst im Paper-Konto.</p>`},
{h:'Teilgewinne',b:`<p>Mit 2 oder mehr Kontrakten kannst du staffeln: einen Kontrakt am ersten Ziel verkaufen, den Rest mit enger gefasster Stopp-Regel (z. B. Invalidation auf Einstiegsniveau des Basiswerts nachziehen) bis zum zweiten Ziel laufen lassen. Lege die Staffel vor dem Einstieg fest.</p>`},
{h:'Rollen',b:`<p><b>Rollen</b> heisst: bestehende Option verkaufen und gleichzeitig eine andere (späterer Verfall und/oder anderer Strike) kaufen. Bei Long-Optionen ist Rollen nur sinnvoll, wenn die <b>These noch gültig</b> ist und ein neuer Plan entsteht. Rollen ist kein Mittel, Verluste «aufzuschieben»: Der realisierte Verlust bleibt. IBKR kann Rolls als Kombi-Order (Spread-Order) ausführen.</p>`},
{h:'Kosten',b:`<div class="formula">Kommission US-Optionen (IBKR Pro, Fixed) ≈ max(0.65 × Kontrakte; 1.00) USD je Order, plus Börsen- und Regulierungsgebühren</div>
<p>Kauf und Verkauf sind zwei Orders. Bei 1 Kontrakt also rund USD 2 Rundweg. Stand der Recherche; aktuelle Preisliste prüfen.</p>`}],
ex:[{h:'Staffelverkauf',b:`<p>2 Calls zu 5.00 gekauft. Ein Kontrakt am ersten Ziel zu 8.00 verkauft, der zweite später zu 6.50. G/V: (3.00 + 1.50) × 100 = <b>+450</b> vor Gebühren. Gebühren: 3 Orders zu je USD 1.30 bzw. 1.00 → 1.30 + 1.00 + 1.00 = USD 3.30.</p>`},
{h:'Rollen',b:`<p>510er Call, These intakt, 25 Tage Restlaufzeit, Wert 14.00 (Kauf 11.55). Verkauf → +2.45 realisiert (+245). Neuer Plan: Kauf 520er Call mit 60 Tagen zu 9.80. Frei gewordenes Kapital: 14.00 − 9.80 = 4.20 × 100 = USD 420. Der neue Trade hat ein neues Risiko von bis zu USD 980.</p>`}],
mist:[`<b>Stopp-Market direkt auf eine Option.</b> Kann bei einem kurzen Spread-Ausreisser zu einem sehr schlechten Preis auslösen.`,`<b>Vergessene GTC-Orders.</b> Täglich offene Orders prüfen.`,`<b>Verlust-Trades rollen statt schliessen.</b>`,`<b>Kauf und Verkauf verwechseln.</b> Vor dem Senden «BUY/SELL» und «to open/to close» prüfen.`],
ux:[{q:`Kommission (Fixed) für 3 Kontrakte in einer Order?`,a:`3 × 0.65 = 1.95 &gt; 1.00 → <b>USD 1.95</b> plus Gebühren.`},{q:`Bracket: Kauf 6.00, Ziel-Limit 9.00, Stopp 4.20. Das Ziel wird ausgeführt. Was passiert mit dem Stopp?`,a:`Er wird storniert (OCA).`},{q:`3 Calls zu 4.00. Verkauf 1 zu 6.00, 1 zu 7.20, 1 zu 3.50. G/V?`,a:`(2.00 + 3.20 − 0.50) × 100 = <b>+470</b>.`}],
qz:[{q:`Kommission für 1 Kontrakt (Fixed, ohne Börsengebühren)?`,n:1,tol:.01,e:`Minimum USD 1.00.`},
{q:`Kommission für 10 Kontrakte in einer Order?`,n:6.5,tol:.01,e:`10 × 0.65.`},
{q:`Was bedeutet OCA?`,o:[`One cancels all`,`Option call auto`,`Order cash account`],a:0,e:`Eine Ausführung storniert die anderen.`},
{q:`Wie setzt du einen Stopp am Basiswert um?`,o:[`Bedingte Order auf Preis des Basiswerts oder manuelle Prüfung des Schlusskurses`,`Stop-Market auf die Option`,`Gar nicht möglich`],a:0,e:`Siehe Abschnitt.`},
{q:`2 Calls zu 3.00; Verkauf 1 zu 5.00, 1 zu 2.40. G/V?`,n:140,tol:.5,e:`(2.00 − 0.60) × 100.`},
{q:`Wann ist Rollen einer Long-Option vertretbar?`,o:[`Wenn die These gültig ist und ein neuer Plan existiert`,`Um einen Verlust nicht realisieren zu müssen`,`Immer am Freitag`],a:0,e:`Ein Roll ist ein neuer Trade.`},
{q:`Welche Gültigkeit verfällt am Ende des Handelstages?`,o:[`GTC`,`DAY`,`Beide`],a:1,e:`DAY.`}],
task:`<ol><li>Im Paper-Konto: eine Bracket-Order auf einen ETF-Call anlegen (Kauf Limit beim Mid, Ziel Limit, Stopp). Beobachte, wie die OCA-Gruppe angezeigt wird.</li><li>Eine bedingte Verkaufsorder erstellen, die bei einem Preis des Basiswerts aktiv wird.</li><li>Beide Orders anschliessend stornieren und notieren, was du gelernt hast.</li></ol>`,
fix:{t:`Kurz nachgeschult: Limit-Orders; Ziel und Stopp als OCA; Stopp am Basiswert per Bedingung oder manuell; Kommission max(0.65 × n; 1.00) je Order.`,q:`Kommission für 2 Kontrakte, Kauf und Verkauf je eine Order?`,a:`2 × 1.30 = <b>USD 2.60</b> plus Gebühren.`},
sum:[`Limit-Orders; Adaptive als Alternative.`,`Bracket und OCA verbinden Ziel und Stopp.`,`Bedingte Orders setzen Stopps am Basiswert um.`,`Teilverkäufe vorher planen.`,`Rollen ist ein neuer Trade, kein Verlustaufschub.`,`Kosten Rundweg pro Kontrakt rund USD 2.`],
cards:[['Bracket-Order','Einstieg mit angehängtem Ziel- und Stopp-Auftrag.'],['OCA','One cancels all: Ausführung einer Order storniert die anderen.'],['Bedingte Order','Order wird erst bei einer Bedingung aktiv, z. B. Preis des Basiswerts.'],['Rollen','Option schliessen und eine andere Laufzeit/Strike eröffnen.'],['IBKR-Kommission US-Optionen','USD 0.65 je Kontrakt, min. USD 1.00 je Order, plus Gebühren.']]});

K.M.push({id:'c',t:'Produkte: ETF-, Index- und Eurex-Optionen',ph:'Vertiefung',dur:'2 Std.',
goal:`Du wählst für eine Indexanalyse das passende Produkt (SPY/QQQ, SPX/XSP, NDX/XND, ODAX/Micro-DAX), kennst Multiplikator, Ausübungsart, Abrechnung und Kontraktgrösse und rechnest Kosten und Exposure korrekt.`,
plan:[['30 Min.','Produktübersicht'],['30 Min.','Amerikanisch vs. europäisch, physisch vs. bar'],['30 Min.','Kontraktgrösse und Exposure'],['30 Min.','Übungen und Quiz']],
rev:[{q:`Wie überträgst du eine Indexmarke auf den ETF?`,a:`ETF-Kurs × (Marke ÷ Indexkurs).`},{q:`Multiplikator einer ODAX-Option?`,a:`EUR 5 je Indexpunkt.`}],
sec:[
{h:'Übersicht',b:`${T(['Produkt','Basiswert','Multiplikator','Ausübung','Abrechnung','Währung'],[['SPY','S&amp;P-500-ETF','100 Anteile','amerikanisch','physisch (Anteile)','USD'],['QQQ','Nasdaq-100-ETF','100 Anteile','amerikanisch','physisch','USD'],['SPX','S&amp;P-500-Index','USD 100 je Punkt','europäisch','bar','USD'],['XSP','Mini-S&amp;P-500 (1/10 SPX)','USD 100 je Punkt','europäisch','bar','USD'],['NDX','Nasdaq-100-Index','USD 100 je Punkt','europäisch','bar','USD'],['XND','Micro-Nasdaq-100 (1/100 NDX)','USD 100 je Punkt','europäisch','bar','USD'],['ODAX','DAX (Eurex)','EUR 5 je Punkt','europäisch','bar','EUR'],['Micro-DAX','DAX (Eurex)','EUR 1 je Punkt','europäisch','bar','EUR']],1)}
<p class="small">Stand der Recherche. Spezifikationen, Verfallsarten (z. B. AM- und PM-Settlement bei SPX), Handelszeiten und Liquidität vor dem Handel im IBKR-Kontraktdetail bzw. bei Cboe/Nasdaq/Eurex prüfen.</p>`},
{h:'Amerikanisch oder europäisch',b:`<p><b>Amerikanisch</b>: Ausübung jederzeit bis zum Verfall (ETF- und Aktienoptionen). <b>Europäisch</b>: nur am Verfall (die meisten Indexoptionen). Für dich als Käufer, der vor dem Verfall verkauft, ist der Unterschied klein. Wichtig wird er am Verfall: ITM-ETF-Optionen werden in Anteile umgewandelt, Indexoptionen werden bar ausgeglichen.</p>`},
{h:'AM- und PM-Settlement',b:`<p>Bei SPX gibt es Serien, die auf Basis der <b>Eröffnungskurse</b> am Verfallstag abgerechnet werden (AM, klassische Monatsoptionen), und solche mit Schlusskurs (PM, z. B. SPXW). Bei AM-Settlement endet der Handel am Vortag; der Abrechnungswert kann über Nacht stark abweichen. Einfache Regel für dich: Indexoptionen <b>einige Tage vor Verfall</b> schliessen.</p>`},
{h:'Kontraktgrösse und Exposure',b:`<div class="formula">Basiswert-Exposure ≈ Delta × Multiplikator × Kurs × Kontrakte</div>
<p>Ein SPX-Call mit Δ 0.50 bei Index 6’000: 0.50 × 100 × 6’000 = USD 300’000 Exposure. Ein SPY-Call bei SPY 600 mit Δ 0.50: USD 30’000. Ein XSP-Call: ebenfalls rund USD 30’000. Für ein Konto von CHF 25’000 sind SPX und NDX meist zu gross; ETF- und Micro-Produkte erlauben feinere Grössen.</p>`},
{h:'Was spricht wofür?',b:`<ul><li><b>ETF-Optionen</b>: sehr liquide, enge Spreads, kleine Einheiten. Nachteil: physische Lieferung, Dividenden beeinflussen Preise leicht.</li><li><b>Indexoptionen</b>: Barausgleich, keine vorzeitige Ausübung. Nachteil: grosse Kontrakte (ausser Mini/Micro), Spreads in Punkten breiter.</li><li><b>Eurex DAX</b>: EUR-Währungsrisiko statt USD; Handelszeiten europäisch, passend für DAX-Analysen.</li></ul>`}],
ex:[{h:'Kosten vergleichen',b:`${T(['Produkt','#Prämie','#Multiplikator','#Kosten je Kontrakt'],[['SPY-Call','12.40','100','USD 1’240'],['XSP-Call','12.60','100','USD 1’260'],['SPX-Call','126.00','100','USD 12’600'],['ODAX-Call','180 Pkt.','EUR 5','EUR 900'],['Micro-DAX-Call','180 Pkt.','EUR 1','EUR 180']])}`},
{h:'Barausgleich',b:`<p>NDX-Call Strike 21’000, Abrechnungswert 21’150: 150 × 100 = <b>USD 15’000</b> Gutschrift (abzüglich bezahlter Prämie ergibt sich der G/V). Keine Anteile werden geliefert.</p>`}],
mist:[`<b>SPX statt SPY kaufen, ohne den Multiplikator zu beachten.</b> Zehnfache Grösse.`,`<b>AM-settled Indexoptionen über den letzten Handelstag halten.</b>`,`<b>Indexmarken direkt auf den ETF übertragen</b> statt prozentual.`,`<b>EUR-Optionen ohne EUR-Guthaben</b>: negativer EUR-Saldo mit Zinsen.`],
ux:[{q:`Micro-DAX-Call zu 95 Punkten, 3 Kontrakte. Kosten?`,a:`95 × 1 × 3 = <b>EUR 285</b>.`},{q:`QQQ 520, Call Δ 0.60, 2 Kontrakte. Exposure?`,a:`0.60 × 100 × 520 × 2 = <b>USD 62’400</b>.`},{q:`SPX-Call Strike 6’000 am Verfall, Abrechnung 6’042. Barausgleich?`,a:`42 × 100 = <b>USD 4’200</b>.`}],
gen:['kosten'],
qz:[{q:`SPX-Call zu 45.00. Kosten je Kontrakt in USD?`,n:4500,tol:.5,e:`45 × 100.`},
{q:`ODAX-Call zu 120 Punkten. Kosten in EUR?`,n:600,tol:.5,e:`120 × 5.`},
{q:`Welche Option wird bei ITM am Verfall in Anteile umgewandelt?`,o:[`QQQ`,`NDX`,`ODAX`],a:0,e:`ETF-Optionen: physisch.`},
{q:`Europäische Ausübung bedeutet …`,o:[`nur am Verfall`,`jederzeit`,`nur in Europa handelbar`],a:0,e:`Ausübungsart, nicht Handelsort.`},
{q:`SPY 600, Call Δ 0.50, 1 Kontrakt. Exposure in USD?`,n:30000,tol:1,e:`0.5 × 100 × 600.`},
{q:`XND im Vergleich zu NDX?`,o:[`1/100 des NDX`,`gleich gross`,`10× grösser`],a:0,e:`Micro.`},
{q:`Warum Indexoptionen mit AM-Settlement vor dem letzten Handelstag schliessen?`,o:[`Abrechnung auf Eröffnungskurs nach Handelsende: Übernachtrisiko`,`Weil sie dann wertlos sind`,`Wegen Dividenden`],a:0,e:`Unkontrollierbarer Abrechnungswert.`}],
task:`<ol><li>Öffne bei IBKR für SPY, XSP, QQQ und ODAX das Kontraktdetail einer Option. Notiere Multiplikator, Ausübungsart, Abrechnung, letzter Handelstag.</li><li>Vergleiche die Spreads (in % vom Mid) eines ATM-Calls mit 45–60 Tagen.</li><li>Entscheide, welche Produkte zu deinem Paper-Konto passen.</li></ol>`,
fix:{t:`Kurz nachgeschult: Kosten = Prämie × Multiplikator × Kontrakte. ETF = amerikanisch/physisch; Index = europäisch/bar.`,q:`XSP-Call zu 8.30, 2 Kontrakte. Kosten?`,a:`8.30 × 100 × 2 = <b>USD 1’660</b>.`},
sum:[`ETF-Optionen: amerikanisch, physisch, kleine Einheiten, sehr liquide.`,`Indexoptionen: europäisch, Barausgleich, oft grosse Kontrakte.`,`Mini/Micro-Produkte (XSP, XND, Micro-DAX) für kleinere Konten.`,`Exposure = Δ × M × Kurs × n.`,`Spezifikationen vor dem Handel im Kontraktdetail prüfen.`],
cards:[['SPY / QQQ','ETF-Optionen: amerikanisch, physisch, 100 Anteile.'],['SPX / NDX','Indexoptionen: europäisch, Barausgleich, USD 100 je Punkt.'],['XSP','Mini-SPX: 1/10 des SPX, Barausgleich.'],['ODAX / Micro-DAX','EUR 5 bzw. EUR 1 je DAX-Punkt, europäisch, bar.'],['Exposure','Delta × Multiplikator × Kurs × Kontrakte.'],['AM-Settlement','Abrechnung auf Eröffnungskurse am Verfallstag.']]});

K.M.push({id:'d',t:'Verfall, Ausübung und Zuteilung',ph:'Vertiefung',dur:'1.5 Std.',
goal:`Du weisst, was am Verfallstag mit ITM- und OTM-Optionen passiert, warum du Long-Optionen vorher verkaufst, welche Kapitalfolgen eine Ausübung hat und welche Sonderfälle (Dividenden, Liquidation durch IBKR, Pin Risk) es gibt.`,
plan:[['30 Min.','Automatische Ausübung'],['20 Min.','Vorzeitige Ausübung und Dividenden'],['20 Min.','IBKR-Regeln vor Verfall'],['20 Min.','Quiz']],
rev:[{q:`Was bedeutet Barausgleich?`,a:`Statt Lieferung wird die Differenz in Geld gutgeschrieben.`},{q:`Wann sollten Long-Optionen spätestens geschlossen werden?`,a:`Vor dem Verfall; im Kursplan meist bei etwa 21–30 Tagen Restlaufzeit.`}],
sec:[
{h:'Was am Verfall passiert',b:`<ul><li><b>OTM</b>: Die Option verfällt wertlos.</li><li><b>ITM</b>: US-Optionen werden in der Regel <b>automatisch ausgeübt</b>, wenn sie mindestens USD 0.01 im Geld sind («Exercise by Exception»).</li><li><b>Long Call ausgeübt</b>: Du kaufst 100 Anteile je Kontrakt zum Strike. <b>Long Put ausgeübt</b>: Du verkaufst 100 Anteile zum Strike, ohne sie zu besitzen, also eine <b>Short-Aktienposition</b>.</li><li><b>Indexoptionen</b>: Barausgleich, keine Lieferung.</li></ul>`},
{h:'Kapitalbedarf',b:`<p>2 SPY-Calls Strike 590, am Verfall SPY bei 600: Ausübung = Kauf von 200 Anteilen zu 590 = <b>USD 118’000</b>. Hast du das Geld nicht, entsteht ein Margin-Defizit. IBKR kann in solchen Fällen Positionen <b>vor dem Verfall selbst glattstellen</b> (Liquidation) – zu Marktpreisen.</p>`},
{h:'Vorzeitige Ausübung',b:`<p>Eine amerikanische Long-Option vorzeitig auszuüben lohnt sich fast nie, weil du den Zeitwert verschenkst: Verkaufen bringt mehr. Ausnahme: tief ITM-Calls mit sehr wenig Zeitwert kurz vor einem <b>Ex-Dividenden-Tag</b>, wenn die Dividende grösser als der Zeitwert ist. Für Short-Positionen (Stillhalter) bedeutet das Zuteilungsrisiko; für dich als Käufer reicht: <b>verkaufen statt ausüben</b>.</p>`},
{h:'Pin Risk und nachbörsliche Bewegungen',b:`<p>Liegt der Kurs am Verfall knapp beim Strike, ist unklar, ob die Option ausgeübt wird. US-Optionen können bis kurz nach Börsenschluss noch ausgeübt werden; nachbörsliche Kursbewegungen können eine knapp OTM-Option zur Ausübung lohnend machen (für Gegenparteien). Lösung für dich: <b>nie über den Verfall halten</b>.</p>`}],
ex:[{h:'Knapp ITM am Verfall',b:`<p>Long Call Strike 100, Prämie 2.00, Aktie am Verfall 100.30. Die Option wird automatisch ausgeübt. Optionsergebnis: (0.30 − 2.00) × 100 = −170. Du besitzt nun aber 100 Aktien zu 100, für die du USD 10’000 brauchst, und trägst ab Montag das volle Aktienrisiko.</p>`},
{h:'Long Put ausgeübt',b:`<p>Long Put Strike 50, Aktie am Verfall 47, keine Aktien im Depot. Ausübung: Verkauf von 100 Aktien zu 50 → Short-Position −100 Aktien. Steigt die Aktie nach dem Wochenende auf 52, verlierst du darauf 500.</p>`}],
mist:[`<b>Bis zum Verfall halten «weil noch Zeit ist».</b>`,`<b>Annehmen, OTM sei sicher</b>, wenn der Kurs knapp beim Strike liegt.`,`<b>Long-Option ausüben statt verkaufen.</b> Zeitwert geht verloren.`],
ux:[{q:`3 QQQ-Calls Strike 500, QQQ am Verfall 512. Kapitalbedarf bei Ausübung?`,a:`300 × 500 = <b>USD 150’000</b>.`},{q:`Call Strike 80, Kurs 86, Optionspreis 6.40. Ausüben oder verkaufen?`,a:`Verkaufen: 6.40 &gt; innerer Wert 6.00. Ausüben verschenkt 0.40 × 100 = 40.`}],
qz:[{q:`Ab welchem Betrag ITM werden US-Optionen in der Regel automatisch ausgeübt?`,n:.01,tol:.001,e:`USD 0.01.`},
{q:`Was entsteht, wenn ein Long Put ohne Aktienbestand ausgeübt wird?`,o:[`Short-Aktienposition`,`Long-Aktienposition`,`Nichts`],a:0,e:`Du verkaufst Aktien, die du nicht hast.`},
{q:`2 SPY-Calls Strike 590 ausgeübt. Kapitalbedarf?`,n:118000,tol:1,e:`200 × 590.`},
{q:`Was kann IBKR tun, wenn das Kapital für eine Ausübung fehlt?`,o:[`Positionen vor Verfall selbst glattstellen`,`Nichts`,`Die Option verlängern`],a:0,e:`Liquidation zu Marktpreisen.`},
{q:`Option 6.40, innerer Wert 6.00. Verlust durch Ausüben statt Verkaufen je Kontrakt?`,n:40,tol:.5,e:`0.40 × 100.`},
{q:`Was passiert mit einer ITM-NDX-Option am Verfall?`,o:[`Barausgleich`,`Lieferung von Aktien`,`Verfällt wertlos`],a:0,e:`Indexoption.`}],
task:`<ol><li>Suche bei IBKR die Einstellungen bzw. Hinweise zu Ausübung und Verfall (z. B. Ausübungsanfrage, Liquidationsregeln) und notiere sie.</li><li>Ergänze in deiner Plan-Vorlage die Regel: «Spätester Ausstieg: X Tage vor Verfall».</li></ol>`,
fix:{t:`Kurz nachgeschult: ITM ab USD 0.01 → automatische Ausübung; Long Call → Kauf von Anteilen; Long Put → Verkauf (Short). Immer vor Verfall verkaufen.`,q:`1 Call Strike 210 ausgeübt. Kapitalbedarf?`,a:`<b>USD 21’000</b>.`},
sum:[`OTM verfällt wertlos, ITM wird meist automatisch ausgeübt.`,`Ausübung erzeugt Aktienpositionen und hohen Kapitalbedarf.`,`Indexoptionen: Barausgleich.`,`Verkaufen schlägt Ausüben, weil Zeitwert erhalten bleibt.`,`Nie über den Verfall halten.`],
cards:[['Exercise by Exception','Automatische Ausübung von US-Optionen ab USD 0.01 ITM.'],['Ausübung Long Put ohne Aktien','Erzeugt eine Short-Aktienposition.'],['Pin Risk','Unsicherheit über Ausübung bei Kurs nahe Strike am Verfall.'],['Verkaufen statt ausüben','Erhält den Zeitwert.']]});

K.M.push({id:'e',t:'Ausblick: Spreads und Short-Optionen (nur konzeptionell)',ph:'Vertiefung',dur:'1.5 Std.',
goal:`Du verstehst, wie ein Debit Spread (Long Call plus Short Call höherer Strike) Kosten, Theta und Vega senkt, aber den Gewinn begrenzt, und warum ungedeckte Short-Optionen nicht Teil deiner Lernphase sind.`,
plan:[['30 Min.','Bull Call Spread und Bear Put Spread'],['20 Min.','Vergleich mit dem einzelnen Long Call'],['20 Min.','Short-Risiken'],['20 Min.','Quiz']],
rev:[{q:`Maximaler Verlust eines Short Calls?`,a:`Theoretisch unbegrenzt.`},{q:`Vorzeichen von Theta bei Long-Optionen?`,a:`Negativ.`}],
sec:[
{h:'Hinweis',b:`<div class="box warn">Dieses Modul ist ein Ausblick. In deiner ersten Paper-Trading-Phase handelst du nur Long Calls und Long Puts. Spreads enthalten eine Short-Komponente und erfordern zusätzliche Berechtigungen und Erfahrung.</div>`},
{h:'Bull Call Spread',b:`<p>Kauf eines Calls (z. B. Strike 510) und gleichzeitiger Verkauf eines Calls mit höherem Strike (z. B. 530), gleicher Verfall. Die Einnahme aus dem Short Call senkt die Kosten.</p>
<div class="formula">Max. Verlust = Netto-Prämie · Max. Gewinn = Strike-Differenz − Netto-Prämie · Break-even = tiefer Strike + Netto-Prämie</div>
<p>Spiegelbildlich: <b>Bear Put Spread</b> (Long Put hoher Strike, Short Put tiefer Strike) für fallende Erwartung.</p>`},
{h:'Eigenschaften',b:`<ul><li>Weniger Einsatz, tieferer Break-even.</li><li>Theta und Vega sind kleiner, weil sich die beiden Optionen teilweise ausgleichen: Seitwärtsphasen und IV crush schaden weniger.</li><li>Gewinn begrenzt: Über dem oberen Strike gibt es keinen Mehrgewinn.</li><li>Zwei Spreads (Kauf und Verkauf je Bein) erhöhen die Transaktionskosten.</li></ul>`},
{h:'Ungedeckte Short-Optionen',b:`<p>Ein Short Call ohne Absicherung hat theoretisch unbegrenztes Risiko; ein Short Put ein Risiko bis Strike minus Prämie. Bei Kurslücken kann der Verlust das Konto übersteigen. Sie gehören nicht in deinen Lernplan.</p>`}],
ex:[{h:'Spread vs. einzelner Call',b:`<p>ETF bei 500, 60 Tage, IV 18 %. Long 510er Call 11.55, Short 530er Call 5.27 → Netto <b>6.28</b>. Max. Gewinn 20 − 6.28 = 13.72, Break-even am Verfall 516.28.</p>
${T(['Szenario','#510er Call allein','#Spread 510/530'],[['Einsatz','11.55','6.28'],['Ziel 522 nach 15 Tagen','21.50 (+86 %)','10.79 (+72 %)'],['Seitwärts 500 nach 20 Tagen','8.49 (−27 %)','5.44 (−13 %)'],['Stark 540 nach 20 Tagen','34.67 (+200 %)','14.88 (+137 %)']])}
<p class="small">Werte mit Black-Scholes, IV konstant, hypothetisch.</p>`}],
mist:[`<b>Spreads als «risikolos» ansehen.</b> Die Netto-Prämie kann vollständig verloren gehen.`,`<b>Ein Bein einzeln schliessen</b> und damit ungewollt eine ungedeckte Short-Option behalten.`],
ux:[{q:`Long 100er Call 4.00, Short 110er Call 1.50. Max. Verlust, max. Gewinn, Break-even?`,a:`Netto 2.50 → max. Verlust 250; max. Gewinn (10 − 2.50) × 100 = 750; Break-even 102.50.`}],
qz:[{q:`Long Call 6.00, Short Call 2.20. Netto-Prämie?`,n:3.8,tol:.01,e:`6.00 − 2.20.`},
{q:`Strikes 50/55, Netto 1.80. Max. Gewinn je Kontrakt?`,n:320,tol:.5,e:`(5 − 1.80) × 100.`},
{q:`Break-even eines 50/55-Bull-Call-Spreads mit Netto 1.80?`,n:51.8,tol:.01,e:`50 + 1.80.`},
{q:`Was ist beim Spread im Vergleich zum Long Call geringer?`,o:[`Theta- und Vega-Risiko`,`Kosten für Gebühren`,`Anzahl Beine`],a:0,e:`Die Short-Seite gleicht teilweise aus.`},
{q:`Sind ungedeckte Short Calls Teil deiner ersten Lernphase?`,o:[`Ja`,`Nein`],a:1,e:`Unbegrenztes Risiko.`}],
fix:{t:`Kurz nachgeschult: Netto = Long-Prämie − Short-Prämie; Max. Gewinn = Strike-Differenz − Netto; Break-even = tiefer Strike + Netto.`,q:`Strikes 200/210, Netto 3.60. Max. Gewinn?`,a:`(10 − 3.60) × 100 = <b>640</b>.`},
sum:[`Debit Spreads senken Einsatz, Theta und Vega.`,`Der Gewinn ist begrenzt.`,`Short-Optionen ohne Absicherung haben sehr grosse Risiken.`,`Spreads erst nach erfolgreicher Long-Phase anschauen.`],
cards:[['Bull Call Spread','Long Call tiefer Strike + Short Call höherer Strike.'],['Max. Gewinn Debit Spread','Strike-Differenz − Netto-Prämie.'],['Bear Put Spread','Long Put hoher Strike + Short Put tiefer Strike.']]});

K.M.push({id:'f',t:'Journal, Auswertung und Erwartungswert',ph:'Vertiefung',dur:'1.5 Std.',
goal:`Du führst ein vollständiges Trading-Journal, misst Ergebnisse in R-Vielfachen, berechnest Trefferquote, Durchschnittsgewinn und -verlust, Profitfaktor und Erwartungswert und ziehst aus 10 Trades vorsichtige Schlüsse.`,
plan:[['20 Min.','Was ins Journal gehört'],['25 Min.','R-Vielfache'],['25 Min.','Kennzahlen'],['20 Min.','Quiz']],
rev:[{q:`Break-even-Trefferquote bei Chance/Risiko 2?`,a:`33.3 %.`},{q:`Was ist das Risikobudget?`,a:`Der geplante maximale Verlust je Trade.`}],
sec:[
{h:'Was ins Journal gehört',b:`<ul><li>Datum, Basiswert, Option (Typ, Strike, Verfall), Menge, Einstieg, Ausstieg, Gebühren.</li><li>These, Analysequelle (z. B. HKCM-Analyse vom Datum X), Invalidation, Ziel, Zeitstopp.</li><li>Geplantes Risiko (1R) in CHF.</li><li>Ergebnis in CHF und in R, Grund des Ausstiegs (Ziel, Stopp, Zeitstopp, Regelbruch).</li><li><b>Plan eingehalten? ja/nein</b>, und was du nächstes Mal anders machst.</li></ul>`},
{h:'R-Vielfache',b:`<div class="formula">R = Ergebnis ÷ geplantes Risiko</div>
<p>Geplantes Risiko CHF 400, Gewinn CHF 840 → +2.1 R. Verlust CHF 400 → −1 R. So werden Trades verschiedener Grösse vergleichbar.</p>`},
{h:'Kennzahlen',b:`<div class="formula">Erwartungswert = Trefferquote × Ø Gewinn − (1 − Trefferquote) × Ø Verlust<br>Profitfaktor = Summe Gewinne ÷ Summe Verluste</div>
<p><b>Vorsicht mit kleinen Stichproben:</b> 10 Trades sagen wenig über deine Fähigkeit, aber viel über deine <b>Planeinhaltung</b>. Werte zuerst diese aus.</p>`}],
ex:[{h:'Auswertung von 10 Trades',b:`<p>Ergebnisse in R: +2.1, −1.0, −0.6, +1.5, −1.0, −1.0, +2.8, −0.4, −1.0, +0.9.</p>
${T(['Kennzahl','#Wert'],[['Summe','+2.3 R'],['Trefferquote','4 / 10 = 40 %'],['Ø Gewinn','7.3 / 4 = 1.83 R'],['Ø Verlust','5.0 / 6 = 0.83 R'],['Erwartungswert','+0.23 R je Trade'],['Profitfaktor','7.3 / 5.0 = 1.46']],1)}
<p>Bei 1R = CHF 400 wären das CHF +920 über 10 Trades. Statistisch nicht belastbar; trotzdem ein Hinweis, dass Verluste klein gehalten wurden.</p>`}],
mist:[`<b>Nur Gewinne notieren.</b>`,`<b>Nach 5 Trades das System wechseln.</b>`,`<b>Ergebnis statt Entscheidungsqualität bewerten.</b> Ein regelkonformer Verlust ist ein guter Trade.`],
ux:[{q:`Risiko CHF 300, Verlust CHF 180. R?`,a:`−180 / 300 = <b>−0.6 R</b>.`},{q:`Trefferquote 50 %, Ø Gewinn 1.4 R, Ø Verlust 0.9 R. Erwartungswert?`,a:`0.7 − 0.45 = <b>+0.25 R</b>.`}],
gen:['erw'],
qz:[{q:`Risiko CHF 400, Gewinn CHF 1’000. R (auf 0.1)?`,n:2.5,tol:.01,e:`1’000 / 400.`},
{q:`Trefferquote 40 %, Ø Gewinn 2 R, Ø Verlust 1 R. Erwartungswert in R?`,n:.2,tol:.01,e:`0.8 − 0.6.`},
{q:`Summe Gewinne 7.3 R, Summe Verluste 5.0 R. Profitfaktor (auf 0.01)?`,n:1.46,tol:.006,e:`7.3 / 5.0.`},
{q:`Was wertest du nach den ersten 10 Trades zuerst aus?`,o:[`Planeinhaltung`,`Gesamtgewinn`,`Bester Trade`],a:0,e:`Prozessqualität vor Ergebnis.`},
{q:`Ein Trade verliert −1 R, aber exakt nach Plan. Bewertung?`,o:[`Guter Trade`,`Schlechter Trade`],a:0,e:`Regelkonform.`}],
task:`<ol><li>Übernimm deine Simulator-Runden ins <a href="#journal">Journal</a> und ergänze für jeden Trade «Plan eingehalten».</li><li>Nach 10 Einträgen: Trefferquote, Ø Gewinn, Ø Verlust, Erwartungswert und Planeinhaltung berechnen (das Journal zeigt die Kennzahlen).</li></ol>`,
fix:{t:`Kurz nachgeschult: R = Ergebnis ÷ Risiko. Erwartungswert = p × Ø Gewinn − (1 − p) × Ø Verlust.`,q:`p = 35 %, Ø Gewinn 2.4 R, Ø Verlust 1 R. Erwartungswert?`,a:`0.84 − 0.65 = <b>+0.19 R</b>.`},
sum:[`Jeder Trade ins Journal, auch Verluste und «kein Trade».`,`R-Vielfache machen Trades vergleichbar.`,`Erwartungswert und Profitfaktor erst bei grösserer Stichprobe aussagekräftig.`,`Planeinhaltung ist die wichtigste Kennzahl der Lernphase.`],
cards:[['R-Vielfaches','Ergebnis ÷ geplantes Risiko.'],['Erwartungswert','p × Ø Gewinn − (1 − p) × Ø Verlust.'],['Profitfaktor','Summe Gewinne ÷ Summe Verluste.'],['Planeinhaltung','Anteil der Trades, die exakt nach Plan liefen.']]});

K.M.push({id:'g',t:'Psychologie und Routinen',ph:'Vertiefung',dur:'1 Std.',
goal:`Du erkennst typische Denkfehler beim Trading (FOMO, Revenge-Trading, Verlustaversion, Overtrading) und baust eine Wochen- und Tagesroutine mit HKCM-Analyse, Ereigniskalender und Journal auf.`,
plan:[['20 Min.','Denkfehler'],['20 Min.','Routinen'],['20 Min.','Quiz und eigene Regeln']],
rev:[{q:`Was ist die wichtigste Kennzahl der Lernphase?`,a:`Planeinhaltung.`}],
sec:[
{h:'Typische Denkfehler',b:`${T(['Muster','Woran du es erkennst','Gegenmittel'],[['FOMO','Einstieg nach starkem Anstieg ohne Plan','Nur Trades aus der Plan-Vorlage'],['Revenge-Trading','sofortiger Gegentrade nach Verlust','Pflichtpause: nach 2 Verlusten in Folge 1 Tag kein Trade'],['Verlustaversion','Stopp wird verschoben, «es kommt zurück»','Stopp am Basiswert vorab festlegen, bedingte Order'],['Gewinne zu früh nehmen','Verkauf bei kleinem Plus aus Angst','Ziel und Staffel vorab definieren'],['Overtrading','viele kleine Trades ohne Setup','Maximal X neue Trades pro Woche'],['Bestätigungsfehler','nur Infos, die die These stützen','Alternativszenario aktiv lesen']],1)}`},
{h:'Wochenroutine',b:`<ol><li><b>Wochenende</b>: aktuelle HKCM-Analysen lesen, Primär- und Alternativszenario je Index notieren, Marken auf ETF übertragen.</li><li>Ereigniskalender der Woche prüfen.</li><li>Pro Index entscheiden: Setup möglich, beobachten, oder kein Trade.</li><li>Offene Positionen: Zeitstopp, Restlaufzeit, Invalidation prüfen.</li></ol>`},
{h:'Tagesroutine',b:`<ul><li>Vor Handel: Marken und Orders prüfen, keine Trades in den ersten 15 Minuten.</li><li>Nach US-Schluss: Schlusskurse gegen Invalidation und Ziel prüfen, Journal nachführen.</li><li>Maximal eine bestimmte Bildschirmzeit; kein Dauerbeobachten von Optionspreisen.</li></ul>`}],
ex:[],
mist:[`<b>Regeln im Trade ändern.</b> Regeln werden nur ausserhalb eines Trades angepasst.`,`<b>Trading aus Langeweile.</b>`],
ux:[{q:`Nach zwei Verlusten siehst du sofort ein neues «perfektes» Setup. Was sagt deine Regel?`,a:`Pflichtpause. Setup notieren, am nächsten Tag mit vollständigem Plan prüfen.`}],
qz:[{q:`Du verschiebst den Stopp, weil «es zurückkommt». Welches Muster?`,o:[`Verlustaversion`,`FOMO`,`Overtrading`],a:0,e:`Verluste werden nicht realisiert.`},
{q:`Gegenmittel gegen FOMO?`,o:[`Nur Trades aus der Plan-Vorlage`,`Schneller einsteigen`,`Grössere Positionen`],a:0,e:`Plan vor Einstieg.`},
{q:`Wann werden Regeln angepasst?`,o:[`Ausserhalb eines Trades, nach Auswertung`,`Während eines Trades`,`Nach jedem Verlust`],a:0,e:`Mit Abstand und Daten.`},
{q:`Was gehört zur Wochenroutine?`,o:[`HKCM-Analysen lesen und Szenarien notieren`,`Jeden Tag mindestens einen Trade`,`Stopps entfernen`],a:0,e:`Vorbereitung.`}],
task:`<ol><li>Schreibe 5 persönliche Verhaltensregeln (z. B. Pflichtpause, maximale Trades pro Woche).</li><li>Lege fixe Zeiten für Wochen- und Tagesroutine im Kalender fest.</li></ol>`,
fix:{t:`Kurz nachgeschult: Muster erkennen, Gegenmittel vorab als Regel festlegen.`,q:`Welche Regel hilft gegen Revenge-Trading?`,a:`Pflichtpause nach 2 Verlusten in Folge.`},
sum:[`Denkfehler sind normal; Regeln schützen davor.`,`Wochenroutine: Analyse, Szenarien, Ereignisse, offene Positionen.`,`Tagesroutine: Marken prüfen, nach Schluss Journal.`,`Regeln nur ausserhalb von Trades ändern.`],
cards:[['FOMO','Fear of missing out: Einstieg ohne Plan nach starker Bewegung.'],['Revenge-Trading','Sofortiger Trade nach Verlust, um ihn «zurückzuholen».'],['Verlustaversion','Verluste werden ungern realisiert, Stopps verschoben.'],['Overtrading','Zu viele Trades ohne Setup.']]});

K.M.push({id:'h',t:'Steuern, Währung und Kosten aus Schweizer Sicht',ph:'Vertiefung',dur:'1.5 Std.',
goal:`Du kennst die Grundzüge der Besteuerung von Optionsgeschäften im Privatvermögen, die Safe-Haven-Kriterien des ESTV-Kreisschreibens Nr. 36 und ihre Bedeutung für Optionstrading, sowie Währungs- und Kostenfragen bei IBKR. Unsicherheiten sind markiert.`,
plan:[['30 Min.','Privatvermögen und Gewerbsmässigkeit'],['20 Min.','Deklaration'],['20 Min.','Währung'],['20 Min.','Quiz']],
rev:[{q:`Kommission für 1 US-Option bei IBKR (Fixed)?`,a:`Minimum USD 1.00 je Order plus Gebühren.`}],
sec:[
{h:'Hinweis',b:`<div class="box warn">Keine Steuerberatung. Stand: allgemeine Recherche. Die Beurteilung erfolgt im Einzelfall durch die kantonale Steuerverwaltung. Vor dem Echtgeldhandel dort oder bei einer Steuerberatung nachfragen.</div>`},
{h:'Privatvermögen',b:`<p>Kapitalgewinne aus dem Privatvermögen sind in der Schweiz grundsätzlich <b>steuerfrei</b>, Kapitalverluste <b>nicht abziehbar</b>. Wer als <b>gewerbsmässiger Wertschriftenhändler</b> gilt, versteuert Gewinne als Einkommen und zahlt Sozialversicherungsbeiträge; Verluste sind dann abziehbar.</p>`},
{h:'Safe-Haven-Kriterien (KS Nr. 36)',b:`<p>Sind <b>alle</b> Kriterien erfüllt, wird Gewerbsmässigkeit ausgeschlossen:</p>
<ol><li>Haltedauer der Wertschriften mindestens 6 Monate.</li><li>Transaktionsvolumen pro Jahr höchstens das 5-Fache des Wertschriftenbestands zu Beginn der Periode.</li><li>Kapitalgewinne machen weniger als 50 % des Reineinkommens aus.</li><li>Keine Fremdfinanzierung bzw. steuerbare Vermögenserträge übersteigen die Schuldzinsen.</li><li>Derivate (insbesondere Optionen) nur zur Absicherung eigener Positionen.</li></ol>
<p>Spekulatives Swing-Trading mit Optionen verletzt typischerweise Kriterium 1 und 5. Das macht dich <b>nicht automatisch</b> gewerbsmässig, führt aber zu einer Gesamtbeurteilung (Häufigkeit, Volumen, Fremdfinanzierung, Zusammenhang mit dem Beruf, systematisches Vorgehen). <span class="small">Unsicherheit: Praxis der Kantone unterscheidet sich.</span></p>`},
{h:'Deklaration',b:`<ul><li>Offene Optionen am 31.12. gehören mit Steuerwert ins <b>Wertschriftenverzeichnis</b> (Vermögenssteuer).</li><li>IBKR-Konto und Guthaben deklarieren. Prüfe, welche Jahresberichte IBKR liefert (z. B. Aktivitätsauszug); ob ein Schweizer Steuerauszug verfügbar ist, ist bei IBKR zu klären.</li><li>Formular W-8BEN bei IBKR korrekt ausfüllen (US-Quellensteuer auf Dividenden betrifft ETF-Anteile, nicht Optionsprämien).</li></ul>`},
{h:'Währung',b:`<p>US-Optionen kosten USD, DAX-Optionen EUR. Dein Ergebnis in CHF hängt vom Wechselkurs ab. Ohne gezielten Umtausch entsteht bei IBKR ein negativer Fremdwährungssaldo (Kredit mit Zins). Lösung: vor dem Trade CHF in USD/EUR umtauschen (IBKR: Forex-Order, kleine Kommission).</p>`}],
ex:[{h:'Währungseffekt',b:`<p>Gewinn USD 1’000. Kurs beim Einstieg 0.88, beim Rücktausch 0.80: in CHF 800 statt 880. Die Option hat gewonnen, aber der Franken-Gewinn ist 9 % kleiner.</p>`}],
mist:[`<b>Annahme «Optionsgewinne sind immer steuerfrei».</b>`,`<b>Mit CHF-Guthaben USD-Optionen kaufen</b> und den negativen USD-Saldo übersehen.`,`<b>Offene Positionen am 31.12. nicht deklarieren.</b>`],
ux:[{q:`Gewinn EUR 600, EUR/CHF 0.93. Gewinn in CHF?`,a:`600 × 0.93 = <b>CHF 558</b>.`}],
qz:[{q:`Kapitalgewinne im Privatvermögen sind grundsätzlich …`,o:[`steuerfrei`,`voll steuerbar`,`zur Hälfte steuerbar`],a:0,e:`Ausnahme: Gewerbsmässigkeit.`},
{q:`Welches Safe-Haven-Kriterium verletzt spekulatives Optionstrading typischerweise?`,o:[`Derivate nur zur Absicherung`,`Keine`,`Nur das Einkommenskriterium`],a:0,e:`Und meist die Haltedauer.`},
{q:`Ist man bei Verletzung eines Kriteriums automatisch gewerbsmässig?`,o:[`Ja`,`Nein, Beurteilung im Einzelfall`],a:1,e:`Gesamtbeurteilung.`},
{q:`Gewinn USD 1’000, USD/CHF 0.80. Gewinn in CHF?`,n:800,tol:.5,e:`1’000 × 0.80.`},
{q:`Mindesthaltedauer im Safe-Haven-Kriterium (Monate)?`,n:6,tol:.01,e:`6 Monate.`}],
task:`<ol><li>Kläre mit dem kantonalen Steueramt oder einer Fachperson, wie dein geplantes Optionstrading beurteilt würde.</li><li>Lege fest, in welcher Währung du Guthaben hältst und wann du umtauschst.</li></ol>`,
fix:{t:`Kurz nachgeschult: Privatvermögen steuerfrei, Ausnahme Gewerbsmässigkeit; 5 Safe-Haven-Kriterien; Wertschriftenverzeichnis; Währungseffekt.`,q:`Nenne zwei Safe-Haven-Kriterien.`,a:`z. B. Haltedauer ≥ 6 Monate; Derivate nur zur Absicherung.`},
sum:[`Kapitalgewinne Privatvermögen grundsätzlich steuerfrei, Verluste nicht abziehbar.`,`Gewerbsmässigkeit möglich; Safe-Haven-Kriterien kennen.`,`Optionen am Jahresende deklarieren.`,`Fremdwährung gezielt umtauschen, Wechselkurs beachten.`,`Vor Echtgeld steuerlich abklären.`],
cards:[['Kapitalgewinn Privatvermögen (CH)','Grundsätzlich steuerfrei; Verluste nicht abziehbar.'],['KS Nr. 36','ESTV-Kreisschreiben zu gewerbsmässigem Wertschriftenhandel mit 5 Safe-Haven-Kriterien.'],['Safe-Haven Derivate','Derivate nur zur Absicherung eigener Positionen.'],['Negativer USD-Saldo','Kredit bei IBKR mit Zinsen, wenn ohne Umtausch in USD gekauft wird.']]});

/* ---------- Glossar ---------- */
K.G.push(...[['Adaptive Order','IBKR-Algo, der eine Limit-Order zwischen Bid und Ask arbeitet.'],['Alternativszenario','Zweite mögliche Entwicklung; wird es aktiv, ist die Primärthese ungültig.'],['Amerikanisch','Ausübung jederzeit bis Verfall möglich.'],['Ask','Preis, zu dem du sofort kaufen kannst.'],['ATM','At the money: Kurs ≈ Strike.'],['Ausübung','Wahrnehmen des Optionsrechts.'],['Barausgleich','Cash Settlement: Differenz wird in Geld ausgeglichen statt geliefert.'],['Basiswert','Underlying: Aktie, ETF, Index oder Future.'],['Bid','Preis, zu dem du sofort verkaufen kannst.'],['Bracket-Order','Einstieg mit angehängtem Ziel- und Stopp-Auftrag.'],['Break-even','Kurs am Verfall mit G/V null. Call: K + P; Put: K − P.'],['Call','Kaufoption: Recht, zum Strike zu kaufen.'],['Chance/Risiko','Gewinn beim Ziel ÷ Verlust beim Stopp.'],['Debit Spread','Long-Option plus Short-Option gleicher Art mit Nettozahlung.'],['Delta','Preisänderung der Option pro 1 Bewegung des Basiswerts.'],['Drawdown','Rückgang vom Höchststand des Kontos.'],['DTE','Days to Expiration: Tage bis Verfall.'],['Erwartete Bewegung','Kurs × IV × √(Tage/365).'],['Erwartungswert','Durchschnittlicher Gewinn je Trade über viele Trades.'],['Europäisch','Ausübung nur am Verfall.'],['Exposure','Delta × Multiplikator × Kurs × Kontrakte.'],['Gamma','Änderung des Deltas pro 1 Bewegung des Basiswerts.'],['GTC','Good till cancelled: Order gilt bis auf Widerruf.'],['Hebel (Omega)','Delta × Kurs ÷ Optionspreis.'],['Historische Volatilität','Gemessene vergangene Schwankung.'],['Innerer Wert','Wert bei sofortiger Ausübung, nie negativ.'],['Invalidation','Kurslevel, bei dem die These ungültig wird.'],['ITM','In the money: Call S &gt; K, Put S &lt; K.'],['IV','Implizite Volatilität: im Preis erwartete Schwankung.'],['IV crush','Starker IV-Rückgang nach Ereignissen.'],['IV Rank','Lage der IV in der Jahresspanne (0–100).'],['Kontrakt','Handelseinheit einer Option.'],['Limit-Order','Order mit Höchst- bzw. Mindestpreis.'],['Long','Gekaufte Position.'],['Market-Order','Order zum besten verfügbaren Preis; bei Optionen vermeiden.'],['Mid','Mittelpreis zwischen Bid und Ask.'],['Moneyness','Lage des Kurses zum Strike: ITM, ATM, OTM.'],['Multiplikator','Einheiten je Kontrakt, z. B. 100 Anteile oder EUR 5 je Punkt.'],['OCA','One cancels all: Ausführung einer Order storniert die anderen.'],['Open Interest','Anzahl offener Kontrakte einer Serie.'],['OTM','Out of the money: Call S &lt; K, Put S &gt; K.'],['Paper-Trading','Simulierter Handel ohne echtes Geld.'],['Pin Risk','Unsicherheit über Ausübung bei Kurs nahe Strike am Verfall.'],['Prämie','Preis der Option je Anteil bzw. Punkt.'],['Primärszenario','Wahrscheinlichste Entwicklung laut Analyse.'],['Profitfaktor','Summe Gewinne ÷ Summe Verluste.'],['Put','Verkaufsoption: Recht, zum Strike zu verkaufen.'],['R-Vielfaches','Ergebnis ÷ geplantes Risiko.'],['Risikobudget','Maximal geplanter Verlust je Trade.'],['Rollen','Option schliessen und andere Laufzeit/Strike eröffnen.'],['Short','Verkaufte Position mit Pflichten.'],['Skew','Unterschiedliche IV je Strike; bei Indizes OTM-Puts höher.'],['Spread (Preis)','Differenz zwischen Ask und Bid.'],['Stillhalter','Verkäufer einer Option.'],['Strike','Ausübungspreis.'],['Szenario-Matrix','Tabelle der Optionswerte nach Kurs und Zeit.'],['Theta','Wertverlust pro Kalendertag.'],['Vega','Preisänderung pro 1 Punkt IV.'],['Verfall','Letzter Tag der Option.'],['VIX / VXN','30-Tage-IV von S&amp;P 500 bzw. Nasdaq-100.'],['Volumen','Heute gehandelte Kontrakte.'],['Zeitstopp','Ausstieg nach festgelegter Zeit ohne Zielerreichung.'],['Zeitwert','Prämie minus innerer Wert; am Verfall null.']]);

/* ---------- Formeln ---------- */
K.formeln=`<h3>Grundlagen</h3>${T(['Grösse','Formel','Beispiel'],[['Kosten','P × M × n','2.50 × 100 × 2 = 500'],['Innerer Wert Call','max(S − K; 0)','S 105, K 100 → 5'],['Innerer Wert Put','max(K − S; 0)','S 95, K 100 → 5'],['Zeitwert','P − innerer Wert','7.30 − 5 = 2.30'],['Break-even Call','K + P','100 + 3 = 103'],['Break-even Put','K − P','100 − 3 = 97'],['G/V Call am Verfall','(max(S − K; 0) − P) × M × n','(8 − 3) × 100 = 500'],['G/V vor Verfall','(Verkauf − Kauf) × M × n − Gebühren','(4.20 − 3.00) × 100 − 2 = 118']],1)}
<h3>Greeks</h3>${T(['Grösse','Formel','Beispiel'],[['Delta-Effekt','Δ × Kursänderung','0.55 × 2 = 1.10'],['Gamma: neues Delta','Δ + Γ × Kursänderung','0.45 + 0.04 × 5 = 0.65'],['Delta+Gamma-Effekt','Δ × ΔS + ½ × Γ × ΔS²','0.5 × 4 + 0.5 × 0.03 × 16 = 2.24'],['Theta-Effekt','Θ × Tage','−0.07 × 5 = −0.35'],['Vega-Effekt','Vega × IV-Punkte','0.12 × 8 = 0.96'],['Positionsdelta','Δ × M × n','0.65 × 100 × 3 = 195'],['Hebel (Omega)','Δ × S ÷ P','0.45 × 80 ÷ 3 = 12'],['Exposure','Δ × M × S × n','0.5 × 100 × 600 = 30’000']],1)}
<h3>Volatilität</h3>${T(['Grösse','Formel','Beispiel'],[['Erwartete Bewegung (1 σ)','S × IV × √(Tage ÷ 365)','100 × 0.30 × 0.2867 = 8.60'],['IV Rank','(IV − Tief) ÷ (Hoch − Tief) × 100','(24 − 14) ÷ 26 × 100 = 38'],['Straddle-Bewegung','ATM-Call + ATM-Put','6.06 + 6.02 = 12.08']],1)}
<h3>Optionskette und Planung</h3>${T(['Grösse','Formel','Beispiel'],[['Mid','(Bid + Ask) ÷ 2','(4.80 + 5.00) ÷ 2 = 4.90'],['Spread in %','(Ask − Bid) ÷ Mid × 100','0.20 ÷ 4.90 = 4.1 %'],['Marke übertragen','ETF × Indexmarke ÷ Indexkurs','500 × 21’840 ÷ 21’000 = 520'],['Chance/Risiko','Gewinn Ziel ÷ Verlust Stopp','995 ÷ 452 = 2.2']],1)}
<h3>Risiko und Auswertung</h3>${T(['Grösse','Formel','Beispiel'],[['Risikobudget','Konto × Risiko %','25’000 × 2 % = 500'],['Kontrakte','abrunden(Budget ÷ Verlust je Kontrakt)','500 ÷ 180 → 2'],['Aufholgewinn','1 ÷ (1 − Verlust) − 1','25 % → 33.3 %'],['Break-even-Trefferquote','1 ÷ (1 + CRV)','CRV 2 → 33.3 %'],['R-Vielfaches','Ergebnis ÷ Risiko','840 ÷ 400 = 2.1 R'],['Erwartungswert','p × Ø Gewinn − (1 − p) × Ø Verlust','0.4 × 2 − 0.6 × 1 = 0.2 R'],['Profitfaktor','Σ Gewinne ÷ Σ Verluste','7.3 ÷ 5.0 = 1.46']],1)}`;

/* ---------- IBKR & Produkte ---------- */
K.ibkr=`<section class="band"><div class="wrap">
<h2>Interactive Brokers, Produkte und Schweizer Besonderheiten</h2>
<div class="box warn">Stand: Recherche Dezember 2026 und allgemeines Fachwissen. Gebühren, Spezifikationen, Verfügbarkeit und Steuerpraxis ändern sich. Vor jeder praktischen Nutzung an der Originalquelle prüfen; Unsicherheiten sind markiert.</div>
<h3>Produkte für deine HKCM-Indizes</h3>
${T(['Produkt','Art','Multiplikator','Ausübung','Abrechnung','Währung','Bemerkung'],[
['SPY','ETF-Option (S&amp;P 500)','100 Anteile','amerikanisch','physisch','USD','sehr liquide; SPY ≈ SPX/10 (schwankt)'],
['QQQ','ETF-Option (Nasdaq-100)','100 Anteile','amerikanisch','physisch','USD','sehr liquide; QQQ ≈ NDX/40 (schwankt)'],
['SPX','Indexoption','USD 100 je Punkt','europäisch','bar','USD','grosse Kontrakte; Monthlies AM-, SPXW PM-Settlement'],
['XSP','Mini-SPX-Option','USD 100 je Punkt (Index = SPX/10)','europäisch','bar','USD','kleinere Einheit; Liquidität prüfen'],
['NDX','Indexoption','USD 100 je Punkt','europäisch','bar','USD','sehr grosse Kontrakte'],
['XND','Micro-Nasdaq-100-Option','USD 100 je Punkt (Index = NDX/100)','europäisch','bar','USD','Liquidität und Verfügbarkeit bei IBKR prüfen'],
['ODAX','DAX-Option (Eurex)','EUR 5 je Punkt','europäisch','bar','EUR','Verfall 3. Freitag'],
['Micro-DAX','DAX-Option (Eurex)','EUR 1 je Punkt','europäisch','bar','EUR','Liquidität prüfen']],1)}
<p class="small">Weitere HKCM-Indizes (z. B. SMI, Dow Jones, Russell 2000) haben eigene Optionsprodukte (SMI-Optionen an der Eurex, DIA/IWM als ETF-Optionen). Spezifikationen jeweils im IBKR-Kontraktdetail prüfen. Details in <a href="#modul-c">Modul C</a>.</p>
<div class="two">
<div><h3>Vorbereitung bei IBKR</h3><ol>
<li><b>Paper-Trading-Konto</b> im Kundenportal aktivieren (eigener Login, simuliertes Guthaben).</li>
<li><b>Handelsberechtigung für Optionen</b> beantragen (Angaben zu Erfahrung und Wissen). Für Long-Optionen reicht in der Regel die tiefste Optionsstufe; Bezeichnungen je nach Konto prüfen.</li>
<li><b>Marktdaten-Abo</b>: Für Echtzeit-Kurse von US-Optionen (OPRA) und Eurex sind oft Abos nötig; ohne Abo sind Kurse verzögert. Paper-Konten teilen die Abos des Echtkontos (Einstellung prüfen).</li>
<li><b>Optionskette</b> einrichten: Bid, Ask, Delta, Theta, Vega, IV, Volumen, Open Interest (<a href="#tag-12">Tag 12</a>).</li>
<li><b>Orders</b>: Limit, DAY; Bracket und bedingte Orders im Paper-Konto testen (<a href="#modul-b">Modul B</a>).</li>
<li><b>Währung</b>: vor dem Kauf CHF in USD bzw. EUR umtauschen.</li></ol></div>
<div><h3>Kosten</h3>
<p><b>US-Optionen</b> (IBKR Pro, Fixed): USD 0.65 je Kontrakt, mindestens USD 1.00 je Order, plus Börsen- und Regulierungsgebühren. Tiered-Tarif volumenabhängig. Eurex-Optionen haben eigene Tarife. <a href="https://www.interactivebrokers.com/en/pricing/commissions-options.php" target="_blank" rel="noopener">Aktuelle Preisliste</a>.</p>
<p><b>Spreads</b> sind oft die grösseren Kosten als Kommissionen: Limit beim Mid.</p>
<p><b>Ausübung:</b> Long-Optionen vor Verfall schliessen. ITM-ETF-Optionen werden automatisch ausgeübt; fehlt Kapital, kann IBKR vorher liquidieren (<a href="#modul-d">Modul D</a>).</p></div></div>
<h3>Steuern in der Schweiz (Hinweise, keine Beratung)</h3>
<p>Kapitalgewinne im Privatvermögen sind grundsätzlich steuerfrei, Verluste nicht abziehbar. Bei <b>gewerbsmässigem Wertschriftenhandel</b> werden Gewinne als Einkommen besteuert. Das ESTV-Kreisschreiben Nr. 36 nennt fünf Safe-Haven-Kriterien (Haltedauer ≥ 6 Monate; Volumen ≤ 5× Anfangsbestand; Kapitalgewinne &lt; 50 % des Reineinkommens; keine wesentliche Fremdfinanzierung; Derivate nur zur Absicherung). Spekulatives Optionstrading erfüllt mindestens das Derivate-Kriterium nicht; das führt zu einer Beurteilung im Einzelfall, nicht automatisch zur Gewerbsmässigkeit. Offene Optionen am 31.12. ins Wertschriftenverzeichnis. <b>Vor Echtgeld mit dem kantonalen Steueramt oder einer Steuerberatung klären.</b> Details in <a href="#modul-h">Modul H</a>.</p>
<h3>Weitere Werkzeuge</h3>
<p><a href="https://optionstrat.com" target="_blank" rel="noopener">OptionStrat</a>: Payoff-Simulation. <a href="https://www.tradingview.com" target="_blank" rel="noopener">TradingView</a>: Marken aus der HKCM-Analyse einzeichnen. IBKR: Probability Lab und Greeks in der Optionskette (Verfügbarkeit je Plattform prüfen). In diesem Kurs: <a href="#simulator">Simulator</a>, <a href="#werkzeuge">Greeks-Rechner und Szenario-Matrix</a>.</p>
</div></section>`;

/* ---------- Vorlagen ---------- */
K.plan=`TRADE-PLAN (Paper-Trading)
Datum: ............  Basiswert: ............  Kurs: ............

1. ANALYSE (Quelle: HKCM-Analyse vom ............)
   Primärszenario: ..................................
   Alternativszenario: ..............................
   Zielzone: ........ bis ........   Zeitrahmen: ........
   Invalidation (Basiswert): ........  Regel: Tagesschluss über/unter
   Marken auf ETF übertragen: Ziel ........ Invalidation ........

2. UMFELD
   Ereignisse bis Zeitstopp (Fed/EZB/SNB, Daten, Quartalszahlen): ........
   IV: ....  IV Rank: ....  VIX/VXN: ....
   Erwartete Bewegung (Kurs × IV × √(Tage/365)): ± ........

3. ENTSCHEID: Long Call / Long Put / kein Trade
   Begründung: ......................................

4. KONTRAKT (Kandidaten vergleichen)
   Verfall: ........ (Tage: ....)  Strike: ........  Delta: ....
   Bid/Ask/Mid: ..../..../....  Spread %: ....  OI: ....
   Break-even am Verfall: ........ (liegt vor dem Ziel? ja/nein)

5. ZAHLEN
   Einsatz: Prämie × M × n = ........ (CHF ........)
   Risikobudget: ....% von Konto = CHF ........
   Geschätzter Optionswert bei Ziel: ....  Gewinn: ........
   Geschätzter Optionswert bei Invalidation: ....  Verlust: ........
   Seitwärts bis Zeitstopp: ....  Verlust: ........
   Chance/Risiko: ........   Anzahl Kontrakte: ....

6. REGELN
   Einstieg: Limit beim Mid ........
   Ziel: ........   Stopp: ........   Zeitstopp: nach .... Tagen
   Spätester Ausstieg: .... Tage vor Verfall

7. NACHBESPRECHUNG (nach Ausstieg)
   Ausstieg zu ........ wegen: Ziel / Stopp / Zeitstopp / Regelbruch
   Ergebnis: CHF ........ = .... R
   Plan eingehalten? ja/nein   Lehre: ...........................`;

K.check=[`Primär- und Alternativszenario notiert, mit Datum der Analyse`,`Invalidation am Basiswert und Regel (z. B. Tagesschluss) festgelegt`,`Ereigniskalender bis zum Zeitstopp geprüft`,`IV/IV Rank geprüft, keine IV-Falle`,`Verfall mindestens 2–3 × geplante Haltedauer`,`Break-even liegt vor dem Kursziel`,`Spread unter 5 % vom Mid, ausreichend Open Interest`,`Szenario-Matrix: Ziel, Stopp, Seitwärts gerechnet`,`Verlust beim Stopp innerhalb des Risikobudgets`,`Gesamtrisiko aller offenen Trades im Rahmen`,`Chance/Risiko mindestens 2`,`Limit-Order beim Mid vorbereitet, nicht in den ersten 15 Minuten`,`Währung vorhanden (USD/EUR), kein ungewollter Fremdwährungskredit`,`Journal-Eintrag angelegt`];
K.review=[`Wurde der Plan vollständig eingehalten? Wenn nein: wo genau abgewichen und warum?`,`Hat sich die Option ungefähr wie geschätzt verhalten (Delta, Theta, IV)?`,`War die Kontraktwahl (Strike, Laufzeit) im Nachhinein passend?`,`Wie gross war der Spread-Anteil an den Kosten?`,`Ergebnis in R? Stimmt das mit dem geplanten Chance/Risiko überein?`,`Was mache ich beim nächsten Trade gleich, was anders?`];
K.phases=[{w:'Woche 1',t:'Tag 1–7: Grundlagen',d:'Call und Put, Long und Short, Kontrakt, Moneyness, innerer Wert und Zeitwert, Break-even und G/V, Zwischenprüfung.',c:''},
{w:'Woche 2',t:'Tag 8–14: Greeks und Praxis',d:'Delta, Gamma, Theta, Vega und IV, Optionsketten, HKCM-Analyse in ein Setup übersetzen, Prüfung Optionswissen.',c:'g'},
{w:'Woche 3',t:'Tag 15–21: Chartanalyse',d:'Marktstruktur, Price Action, Volumen und Volumenprofil, Elliott-Wellen (Impulse und Korrekturen), Zyklen, Konfluenz und Abschlussprüfung.',c:'g'},
{w:'Woche 4',t:'Module A–H und Simulator',d:'Risiko, Orders, Produkte, Verfall, Ausblick Spreads, Journal, Psychologie, Steuern. Dazu mindestens 10 Simulator-Runden.',c:'m'},
{w:'ab Woche 5',t:'Paper-Trading bei IBKR',d:'Mindestens 10 dokumentierte Paper-Trades mit Plan-Vorlage. Auswertung nach Modul F. Echtgeld erst nach Planeinhaltung ≥ 90 % und steuerlicher Abklärung.',c:'x'}];
}
