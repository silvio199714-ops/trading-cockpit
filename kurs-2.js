/* Intensivkurs Optionshandel – Tage 6 bis 10. Alle Zahlen hypothetisch. */
{
const T=K.T;

K.L[6]={t:'Break-even sowie Gewinn- und Verlustrechnung',ph:'Grundlagen',dur:'2.5 Std.',
goal:`Du berechnest für jeden Long Call und Long Put sicher Einsatz, maximalen Verlust, Break-even und Gewinn/Verlust bei mehreren Kursständen, am Verfall und vor dem Verfall, mit Gebühren und Währung. Du verstehst, warum man vor Verfall auch unter dem Break-even Gewinn machen kann.`,
plan:[['25 Min.','Theorie: Formeln für Break-even, Einsatz, G/V'],['20 Min.','G/V vor dem Verfall, Gebühren, Währung'],['30 Min.','Rechenbeispiele und Payoff-Labor'],['30 Min.','Übungen und Rechentrainer (mind. 15 Aufgaben)'],['20 Min.','Quiz'],['15 Min.','Praxisauftrag']],
rev:[{q:`Aktie 100, Call 95 kostet 6.65. Zeitwert?`,a:`1.65.`},{q:`Wann ist der Zeitwert null?`,a:`Am Verfall.`},{q:`Was kostet ungefähr ein ATM-Call mit 4-facher Laufzeit?`,a:`Etwa das Doppelte (Wurzel aus 4).`}],
sec:[
{h:'Die Formeln',b:`<div class="formula">Long Call Break-even = Strike + Prämie</div> <div class="formula">Long Put Break-even = Strike − Prämie</div>
<div class="formula">Einsatz = max. Verlust = P × M × n + Gebühren</div>
<p><b>G/V am Verfall</b> = (innerer Wert am Verfall − Prämie) × M × n − Gebühren.</p>
<p><b>Maximaler Gewinn:</b> Long Call theoretisch unbegrenzt; Long Put (Strike − Prämie) × M × n, falls der Kurs auf 0 fällt.</p>`},
{h:'G/V vor dem Verfall',b:`<p>Im Swing-Trading verkaufst du fast immer vor dem Verfall. Dann gilt:</p>
<div class="formula">G/V = (Verkaufspreis − Kaufpreis) × M × n − Gebühren</div>
<p>Der Verkaufspreis enthält noch Zeitwert. Darum gilt der Break-even <b>nur am Verfall</b>. Vorher kann ein Call schon unter dem Break-even im Gewinn sein (wenn der Kurs schnell steigt) oder darüber im Verlust (wenn die Bewegung zu langsam kam oder die IV fiel).</p>`},
{h:'Rendite richtig messen',b:`<p>Rendite auf die Prämie: G/V ÷ Einsatz. Sie sieht bei Optionen oft spektakulär aus (+80 %). Wichtiger für dein Konto ist die Rendite <b>auf das Konto</b>: G/V ÷ Kontowert. Ein Gewinn von +80 % auf CHF 500 Einsatz ist +0.8 % auf ein Konto von CHF 50’000. Im Journal (Modul F) misst du deshalb auch in R-Vielfachen: G/V ÷ geplanter Verlust.</p>`},
{h:'Gebühren einrechnen',b:`<p>Bei IBKR kosten US-Optionen im Fixed-Tarif laut Preisliste USD 0.65 pro Kontrakt, mindestens USD 1.00 pro Order, zuzüglich kleiner Börsen- und Regulierungsgebühren (Stand Dezember 2026, prüfen). Rechne für Kauf und Verkauf. Bei kleinen Prämien wirken Gebühren stark: Eine Option für 0.20 (USD 20) mit USD 2 Gebühren hin und zurück kostet dich 10 % allein an Gebühren.</p>
<div class="formula">Break-even Call inkl. Gebühren = K + P + Gebühren ÷ (M × n)</div>`},
{h:'Währung einrechnen',b:`<p>G/V in CHF = Verkaufserlös × Kurs beim Verkauf − Kaufpreis × Kurs beim Kauf. Bei kurzen Haltedauern ist der Effekt meist klein; bei grossen Positionen oder starken Währungsbewegungen spürbar.</p>`}],
ex:[{h:'Long Put auf einen Index-ETF',b:`<p>ETF bei USD 450. Put Strike 440, Prämie 6.50, 1 Kontrakt. Einsatz USD 650. Break-even 440 − 6.50 = <b>433.50</b>. Maximaler Gewinn (Kurs 0): (440 − 6.50) × 100 = 43’350 (theoretisch).</p>
${T(['#ETF am Verfall','#Innerer Wert','#G/V je Anteil','#G/V Kontrakt (USD)'],[['420','20.00','+13.50','+1’350'],['430','10.00','+3.50','+350'],['433.50','6.50','0','0'],['436','4.00','−2.50','−250'],['440','0','−6.50','−650'],['460','0','−6.50','−650']])}`},
{h:'Vor dem Verfall: Gewinn unter dem Break-even',b:`<p>Aktie bei 100. Call Strike 105, 60 Tage, Prämie 3.09 (IV 30 %). Break-even am Verfall 108.09. Was ist der Call 10 Tage später wert?</p>
${T(['Szenario nach 10 Tagen','#Callpreis','#G/V je Kontrakt','#in %'],[['Aktie 104 (unter Break-even)','4.40','+131','+42 %'],['Aktie 106','5.49','+240','+78 %'],['Aktie 100 (unverändert)','2.65','−44','−14 %']])}
<p>Nach 30 Tagen bei 104 wäre der Call nur noch 3.26 wert (+17). Je früher die Bewegung kommt, desto mehr verdienst du.</p>`},
{h:'Vor dem Verfall, mit Gebühren',b:`<p>Du kaufst 2 Calls zu 3.00 und verkaufst sie 12 Tage später zu 4.80. Gebühren angenommen USD 1.40 je Order.</p>
<p>Brutto: (4.80 − 3.00) × 100 × 2 = USD 360. Gebühren: 2 × 1.40 = 2.80. Netto: <b>USD 357.20</b>. Rendite auf Einsatz (600 + 1.40): 357.20 / 601.40 = +59.4 %. Bei einem Paper-Konto von USD 25’000 sind das +1.4 % auf das Konto.</p>`},
{h:'Mit Wechselkurs',b:`<p>Kauf: 3 Calls zu 4.10 = USD 1’230 bei USD/CHF 0.81 = CHF 996.30. Verkauf: zu 6.25 = USD 1’875 bei 0.79 = CHF 1’481.25. Gewinn in USD: 645. Gewinn in CHF: 1’481.25 − 996.30 = <b>CHF 484.95</b> (statt 645 × 0.81 = 522).</p>`}],
viz:'payoff',
mist:[`<b>Den Break-even als Ziel vor Verfall verwenden.</b> Vor Verfall zählt der Marktpreis der Option, nicht die Verfallsrechnung.`,`<b>Beim Put das Vorzeichen falsch.</b> Put-Break-even = Strike <b>minus</b> Prämie.`,`<b>Gebühren bei billigen Optionen vergessen.</b> Mindestgebühr pro Order zählt prozentual stark.`,`<b>Prozentrendite auf die Prämie mit Kontorendite verwechseln.</b>`],
ibkr:`<p>IBKR zeigt in der Ordervorschau die Kommission an. Nutze im Paper-Konto die Vorschau («Prüfen» / «Preview»), um Gebühren pro Order zu sehen. In der Positionsübersicht zeigen «Unrealisierter G/V» und «Durchschnittspreis» deinen Stand; diese Werte sind vor Gebühren beim Verkauf.</p>`,
hkcm:`<p>Rechne für jede HKCM-Analyse den G/V bei drei Kursständen: Zielzone, Invalidation, unverändert. Erst die Kombination zeigt, ob sich der Trade lohnt. Die Szenario-Matrix unter Werkzeuge erledigt das automatisch.</p>`,
ux:[{q:`Long Call Strike 185, Prämie 7.40. Break-even? G/V am Verfall bei 180, 190, 200?`,a:`Break-even <b>192.40</b>. 180: −740. 190: (5 − 7.40) × 100 = <b>−240</b>. 200: (15 − 7.40) × 100 = <b>+760</b>.`},{q:`3 Puts zu 2.10 gekauft, zu 1.35 verkauft. Gebühren total USD 4. Ergebnis?`,a:`(1.35 − 2.10) × 100 × 3 = −225; − 4 = <b>USD −229</b>.`},{q:`Long Put Strike 90, Prämie 0.20, 5 Kontrakte, Gebühren total USD 6.50 (Kauf und Verkauf). Break-even inkl. Gebühren?`,a:`Gebühren je Anteil: 6.50 / 500 = 0.013. Break-even = 90 − 0.20 − 0.013 = <b>89.787</b>. Die Gebühren machen 6.5 % der Prämie aus.`},{q:`Paper-Konto USD 30’000. Trade-Gewinn USD 420 auf USD 700 Einsatz. Rendite auf Einsatz und auf Konto?`,a:`420 / 700 = <b>+60 %</b>; 420 / 30’000 = <b>+1.4 %</b>.`}],
gen:['payoff','be','pl'],
qz:[{q:`Long Call Strike 50, Prämie 2.40. Break-even am Verfall?`,n:52.4,tol:.01,e:`50 + 2.40.`},
{q:`Long Put Strike 120, Prämie 3.75. Break-even am Verfall?`,n:116.25,tol:.01,e:`120 − 3.75.`},
{q:`Long Put Strike 120, Prämie 3.75, 2 Kontrakte. Kurs am Verfall 110. G/V in USD?`,n:1250,tol:.5,e:`(10.00 − 3.75) × 100 × 2 = 1’250.`},
{q:`Long Call Strike 105, Prämie 3.00. Kurs am Verfall 107. G/V pro Kontrakt?`,n:-100,tol:.5,e:`(2 − 3) × 100 = −100. Im Geld, aber unter dem Break-even.`},
{q:`4 Calls zu 1.25 gekauft, zu 2.05 verkauft, Gebühren total USD 6. Netto?`,n:314,tol:.5,e:`0.80 × 400 − 6 = 314.`},
{q:`Gilt der Break-even «Strike + Prämie» auch 20 Tage vor Verfall?`,o:[`Ja, immer`,`Nein, nur am Verfall; vorher wirkt noch der Zeitwert`],a:1,e:`Vorher zählt der Marktpreis der Option.`},
{q:`1 Call zu 4.00, Gebühren 1.00 beim Kauf und 1.00 beim Verkauf. Break-even inkl. Gebühren bei Strike 60?`,n:64.02,tol:.006,e:`60 + 4 + 2/100 = 64.02.`},
{q:`Maximaler Gewinn eines Long Puts Strike 50, Prämie 2 (1 Kontrakt)?`,n:4800,tol:.5,e:`(50 − 2) × 100 = 4’800, wenn der Kurs auf 0 fällt.`},
{q:`Gewinn USD 300 auf Einsatz USD 600, Konto USD 20’000. Rendite auf das Konto in %?`,n:1.5,tol:.01,e:`300 / 20’000 = 1.5 %.`},
{q:`Call bei Aktie 100 gekauft, Break-even 108. Nach 10 Tagen steht die Aktie bei 104. Was ist möglich?`,o:[`Die Position ist sicher im Verlust`,`Die Position kann im Gewinn sein, weil der Call noch Zeitwert hat`,`Die Option ist wertlos`],a:1,e:`Vor Verfall zählt der Marktpreis; eine schnelle Bewegung kann schon unter dem Break-even Gewinn bringen.`}],
task:`<ol><li>Rechne für drei Optionen aus der Kette eines Index-ETF den Break-even inkl. Gebühren (Kauf und Verkauf).</li><li>Erstelle im Paper-Konto eine Order-Vorschau (nicht senden) für 1 und für 5 Kontrakte und notiere die angezeigten Gebühren.</li><li>Rechne im Rechentrainer 15 Aufgaben aus «G/V am Verfall», «Break-even» und «G/V vor Verfall».</li></ol>`,
fix:{t:`Kurz nachgeschult: Immer in dieser Reihenfolge: 1) innerer Wert am Verfall, 2) minus Prämie, 3) × Multiplikator × Kontrakte, 4) minus Gebühren. Vor Verfall: (Verkaufspreis − Kaufpreis) × M × n − Gebühren.`,q:`2 Puts Strike 75, Prämie 1.80, Kurs am Verfall 71, Gebühren 3. Ergebnis?`,a:`(4.00 − 1.80) × 100 × 2 = 440; − 3 = <b>437</b>.`},
sum:[`Call-BE = Strike + Prämie; Put-BE = Strike − Prämie (nur am Verfall).`,`Maximaler Verlust = Einsatz inkl. Gebühren.`,`Vor dem Verfall zählt der Verkaufspreis, nicht der innere Wert.`,`Gebühren für Kauf und Verkauf einrechnen, besonders bei kleinen Prämien.`,`Rendite auf das Konto zählt mehr als Rendite auf die Prämie.`,`G/V immer für mehrere Kursstände rechnen.`],
cards:[['Break-even Long Call','Strike + Prämie (am Verfall).'],['Break-even Long Put','Strike − Prämie (am Verfall).'],['G/V vor Verfall','(Verkaufspreis − Kaufpreis) × M × n − Gebühren.'],['Max. Gewinn Long Put','(Strike − Prämie) × M, wenn der Kurs auf 0 fällt.'],['Gebühren IBKR US-Optionen (Fixed)','USD 0.65 je Kontrakt, min. USD 1.00 je Order, plus Börsengebühren (prüfen).']]};

K.L[7]={t:'Wiederholung und Zwischenprüfung',ph:'Prüfung',dur:'2.5 Std.',exam:1,
goal:`Du prüfst dein Wissen aus Tag 1 bis 6 mit 20 Fragen. Die Auswertung zeigt, welche Tage du wiederholen solltest, bevor die Greeks kommen. Ziel: mindestens 80 %.`,
plan:[['30 Min.','Formelblatt wiederholen, Karteikarten aller Tage'],['20 Min.','Rechentrainer gemischt: 20 Aufgaben'],['60 Min.','Zwischenprüfung ohne Hilfsmittel (Taschenrechner erlaubt)'],['30 Min.','Auswertung, markierte Tage wiederholen']],
rev:[],
sec:[{h:'Die Formeln auf einen Blick',b:`${T(['Grösse','Long Call','Long Put'],[['Innerer Wert','max(S − K, 0)','max(K − S, 0)'],['Zeitwert','Prämie − innerer Wert','Prämie − innerer Wert'],['Break-even (Verfall)','K + Prämie','K − Prämie'],['Max. Verlust','P × M × n + Gebühren','gleich'],['Max. Gewinn','unbegrenzt','(K − P) × M × n'],['ITM, wenn','S > K','S < K'],['Hebel','Δ × S ÷ P','|Δ| × S ÷ P']],1)}
<p>S = Kurs des Basiswerts, K = Strike, P = Prämie, M = Multiplikator, n = Kontrakte.</p>`},
{h:'Selbstcheck vor der Prüfung',b:`<ul><li>Kann ich ohne Nachschlagen erklären, was Call, Put, Long, Short, ITM, ATM, OTM bedeuten?</li><li>Rechne ich G/V am Verfall in unter einer Minute?</li><li>Weiss ich, warum ich vor Verfall verkaufe und nicht ausübe?</li><li>Kenne ich die Multiplikatoren von SPY, SPX, ODAX, Micro-DAX?</li></ul><p>Wenn eine Antwort «nein» ist: zuerst den betreffenden Tag kurz wiederholen.</p>`}],
ex:[],ux:[],gen:['payoff','be','iwzw','kosten','money','pl'],
qz:[{d:1,q:`Ein Put gibt dem Käufer …`,o:[`das Recht zu kaufen`,`das Recht zu verkaufen`,`die Pflicht zu verkaufen`],a:1,e:`Put = Verkaufsrecht.`},
{d:1,q:`Call Strike 40, Prämie 1.50, Kurs am Verfall 45. G/V pro Kontrakt?`,n:350,tol:.5,e:`(5 − 1.50) × 100 = 350.`},
{d:1,q:`Was ist der maximale Verlust beim Kauf eines Puts?`,o:[`Unbegrenzt`,`Die bezahlte Prämie plus Gebühren`,`Strike × 100`],a:1,e:`Long-Optionen: Verlust auf Einsatz begrenzt.`},
{d:2,q:`Welche Position hat Pflichten?`,o:[`Long Put`,`Long Call`,`Short Put`],a:2,e:`Nur Short-Positionen tragen Pflichten.`},
{d:2,q:`Short Call Strike 80, Prämie 3, Kurs am Verfall 95. G/V des Verkäufers?`,n:-1200,tol:.5,e:`−(15 − 3) × 100.`},
{d:2,q:`Du hältst 3 Long Calls und verkaufst 3 gleiche Calls. Ergebnis?`,o:[`3 Short Calls`,`Keine Position mehr`,`6 Long Calls`],a:1,e:`Sell to close.`},
{d:3,q:`2 ODAX-Puts zu 96 Punkten. Kosten in EUR?`,n:960,tol:.5,e:`96 × 5 × 2.`},
{d:3,q:`SPX-Optionen sind …`,o:[`amerikanisch und physisch geliefert`,`europäisch und bar abgerechnet`,`europäisch und physisch geliefert`],a:1,e:`SPY (der ETF) dagegen amerikanisch und physisch.`},
{d:3,q:`USD-Prämie 2.60, 3 Kontrakte, USD/CHF 0.80. Kosten in CHF?`,n:624,tol:.5,e:`780 × 0.80.`},
{d:3,q:`Warum schliesst du Positionen vor Verfall?`,o:[`Um Zeitwert zu verlieren`,`Um automatische Ausübung und Lieferung zu vermeiden und den Restwert zu erhalten`,`Weil IBKR es verlangt`],a:1,e:`Ausübung braucht Kapital und verschenkt Zeitwert.`},
{d:4,q:`Kurs 230. Put Strike 220 ist …`,o:[`ITM`,`ATM`,`OTM`],a:2,e:`Put mit Kurs über Strike.`},
{d:4,q:`Welche Option braucht den grössten Kursanstieg bis zum Break-even?`,o:[`Call ITM`,`Call ATM`,`Call weit OTM`],a:2,e:`Strike weit weg plus Prämie.`},
{d:4,q:`Call Delta 0.60, Kurs 50, Prämie 3.00. Hebel?`,n:10,tol:.06,e:`0.6 × 50 / 3 = 10.`},
{d:5,q:`Kurs 64, Call 60 kostet 5.30. Zeitwert?`,n:1.3,tol:.01,e:`5.30 − 4.00.`},
{d:5,q:`Kurs 64, Put 60 kostet 0.85. Innerer Wert?`,n:0,tol:.001,e:`OTM.`},
{d:5,q:`ATM-Call mit 30 Tagen 2.00. Schätzung für 120 Tage?`,n:4,tol:.1,e:`√4 = 2 → 4.00.`},
{d:6,q:`Long Put Strike 300, Prämie 8.20. Break-even?`,n:291.8,tol:.01,e:`300 − 8.20.`},
{d:6,q:`3 Calls zu 2.20 gekauft, zu 3.10 verkauft, Gebühren total 5. Netto?`,n:265,tol:.5,e:`270 − 5.`},
{d:6,q:`Long Call Strike 150, Prämie 6, Kurs am Verfall 153. G/V pro Kontrakt?`,n:-300,tol:.5,e:`(3 − 6) × 100.`},
{d:6,q:`Gewinn 500 auf Konto 40’000. Kontorendite in %?`,n:1.25,tol:.01,e:`500 / 40’000.`}],
fix:{t:`Wiederhole die markierten Tage aus der Auswertung. Rechne dort die Übungen nochmals, ohne die Lösung zu öffnen, und danach 10 Aufgaben im Rechentrainer.`,q:`Bonusaufgabe: Put Strike 90, Prämie 2.40, 2 Kontrakte. Kurs am Verfall 85. Ergebnis und Break-even?`,a:`BE 87.60. (5 − 2.40) × 100 × 2 = <b>+520</b>.`},
task:`<p>Schreibe eine einseitige Zusammenfassung von Tag 1–6 in eigenen Worten, ohne Unterlagen. Vergleiche danach mit den Tageszusammenfassungen und ergänze Lücken. Optional: Schicke sie Claude im Chat zur Korrektur.</p>`,
sum:[`Erst weiter zu Tag 8, wenn du mindestens 80 % erreichst.`,`Fehler bei Rechnungen meist: Multiplikator, Anzahl Kontrakte oder Vorzeichen beim Put.`,`Moneyness immer aus Sicht «lohnt Ausüben jetzt?» bestimmen.`]};

K.L[8]={t:'Delta',ph:'Greeks',dur:'2.5 Std.',
goal:`Du verstehst Delta als Näherung dafür, wie stark sich der Optionspreis bewegt, wenn der Basiswert um 1 steigt, rechnest Preisänderungen und Positionsdelta, kennst Delta als grobe Wahrscheinlichkeit und nutzt Delta systematisch zur Strike-Wahl für Swing-Trades.`,
plan:[['20 Min.','Einführung: Was sind die Greeks?'],['30 Min.','Delta: Definition, Call und Put, drei Lesarten'],['20 Min.','Interaktive Grafik: Delta nach Kurs und Laufzeit'],['25 Min.','Rechenbeispiele, Positionsdelta'],['25 Min.','Übungen, Rechentrainer'],['20 Min.','Quiz'],['10 Min.','Praxisauftrag']],
rev:[{q:`Long Put Strike 120, Prämie 3.75: Break-even?`,a:`116.25.`},{q:`Warum gilt der Break-even nur am Verfall?`,a:`Vorher enthält der Preis noch Zeitwert.`},{q:`Call Strike 105 bei Aktie 100, 60 Tage, Preis 3.09. Kann er nach 10 Tagen bei Aktie 104 im Gewinn sein?`,a:`Ja, er war im Beispiel 4.40 wert.`}],
sec:[
{h:'Die Greeks im Überblick',b:`<p>Die <b>Greeks</b> sind Kennzahlen, die zeigen, wie der Optionspreis auf einzelne Einflüsse reagiert. Jede beantwortet eine Frage:</p>
${T(['Greek','Frage','Für Long-Optionen'],[['<b>Delta</b> Δ','Wie stark reagiert der Preis auf 1 Bewegung im Basiswert?','Call +, Put −'],['<b>Gamma</b> Γ','Wie stark ändert sich Delta?','immer +'],['<b>Theta</b> Θ','Wie viel Wert verliert die Option pro Tag?','immer −'],['<b>Vega</b> ν','Wie stark reagiert der Preis auf 1 Punkt IV?','immer +']],1)}
<p>Die Greeks sind Momentaufnahmen aus einem Modell. Sie ändern sich laufend, sind aber hervorragende Werkzeuge, um vor einem Trade zu rechnen.</p>`},
{h:'Delta',b:`<div class="formula">Preisänderung der Option ≈ Delta × Kursänderung des Basiswerts</div>
${T(['','Call','Put'],[['Bereich','0 bis +1','−1 bis 0'],['Deep ITM','nahe +1','nahe −1'],['ATM','etwa +0.50 (leicht darüber)','etwa −0.50'],['Weit OTM','nahe 0','nahe 0']],1)}
<p>Ein Put hat negatives Delta: Steigt der Basiswert, fällt der Put. Fällt der Basiswert um 1, steigt ein Put mit Δ −0.40 um etwa 0.40.</p>`},
{h:'Drei Arten, Delta zu lesen',b:`<ul><li><b>Preisreaktion:</b> Δ 0.40 → die Option bewegt sich etwa 0.40 pro 1 Bewegung im Basiswert.</li><li><b>Aktienäquivalent:</b> 1 Call mit Δ 0.40 × 100 = verhält sich wie 40 Aktien. Positionsdelta = Δ × M × n.</li><li><b>Grobe Wahrscheinlichkeit:</b> Δ 0.30 ≈ etwa 30 % Chance, im Geld zu verfallen (Faustregel, kein exakter Wert). Die Gewinnwahrscheinlichkeit (über Break-even) ist kleiner.</li></ul>`},
{h:'Delta verändert sich mit Kurs und Zeit',b:`<p>Steigt der Kurs, steigt das Call-Delta (Gamma, Tag 9). Mit abnehmender Restlaufzeit werden Deltas «extremer»: ITM-Optionen nähern sich 1, OTM-Optionen 0. Beispiel: Ein Call Strike 110 bei Kurs 100 (IV 30 %) hat bei 90 Tagen Δ 0.31, bei 30 Tagen 0.15 und bei 7 Tagen 0.01. Je weniger Zeit, desto weniger Chance.</p>`},
{h:'Delta für Swing-Trades auswählen',b:`${T(['Delta','Charakter','Typischer Einsatz'],[['0.20–0.35 (OTM)','günstig, grosser Hebel, viele Totalverluste','starke, schnelle Bewegung erwartet'],['0.45–0.55 (ATM)','ausgewogen, am meisten Zeitwert','klares Setup mit Ziel'],['0.60–0.75 (leicht ITM)','teurer, folgt dem Kurs enger, weniger Zeitwert','Einsteiger, die eine Aktie «nachbilden» wollen'],['über 0.85 (deep ITM)','fast wie Aktie, kaum Hebel, teuer','selten sinnvoll für kleine Konten']],1)}
<p>Viele Swing-Trader beginnen im Bereich Δ 0.50 bis 0.70. Das ist ein Ausgangspunkt zum Üben, keine Empfehlung.</p>
<div class="box"><h4>Delta mit dem Kursziel verbinden</h4>Erwarteter Gewinn ≈ Delta × erwartete Bewegung × 100, minus Zeitwertverlust in der Haltedauer. Eine Bewegung von +20 bei Δ 0.55 bringt grob +11 je Anteil, bei Δ 0.30 nur +6, aber auf einen viel kleineren Einsatz. Für grosse Bewegungen musst du Gamma berücksichtigen (Tag 9).</div>`}],
ex:[{h:'Grundrechnungen',b:`<p><b>Call:</b> Prämie 3.00, Δ 0.40. Aktie steigt um 2.00. Neue Prämie ≈ 3.00 + 0.40 × 2 = <b>3.80</b>. Pro Kontrakt +80.</p>
<p><b>Put:</b> Prämie 4.00, Δ −0.35. Aktie fällt um 3.00. Änderung ≈ −0.35 × (−3) = +1.05 → <b>5.05</b>. Pro Kontrakt +105.</p>
<p><b>Positionsdelta:</b> 3 Calls mit Δ 0.55 → 0.55 × 100 × 3 = <b>165 Aktienäquivalente</b>. Steigt die Aktie um 1, gewinnt die Position etwa USD 165.</p>`},
{h:'Vergleich zweier Strikes',b:`<p>Aktie 182.40, 45 Tage. Call 175 (Δ 0.68) kostet 12.80, Call 190 (Δ 0.40) kostet 5.40. Bei +5 Kursanstieg sofort:</p>
${T(['Strike','#Delta','#Preis','#Änderung','#Neu','#in %','#pro Kontrakt'],[['175','0.68','12.80','+3.40','16.20','+27 %','+340'],['190','0.40','5.40','+2.00','7.40','+37 %','+200']])}
<p>Der OTM-Call bringt mehr Prozent, der ITM-Call mehr Franken pro Kontrakt. Bei gleichem Einsatz (z. B. 2 × 190er = 1’080 vs. 1 × 175er = 1’280) liegen beide nahe beieinander; der Unterschied zeigt sich bei grossen Bewegungen und beim Zeitwertverlust.</p>`},
{h:'Delta-Dollar und Vergleich mit Aktien',b:`<p>2 QQQ-Calls mit Δ 0.60 bei QQQ = 500: Positionsdelta 120 Anteile, «Delta-Dollar» 120 × 500 = USD 60’000. Die Position reagiert kurzfristig wie USD 60’000 in QQQ, kostet aber vielleicht USD 4’000. Sinkt QQQ um 1 %, verlierst du etwa 600, also 15 % deines Einsatzes.</p>`}],
viz:'delta',
mist:[`<b>Delta als konstant betrachten.</b> Bei grossen Bewegungen ändert es sich (Gamma); deine Delta-Rechnung wird ungenau.`,`<b>Put-Delta-Vorzeichen falsch.</b> Kurs fällt (−) × Delta (−) = Gewinn (+).`,`<b>Delta 0.30 als «30 % Gewinnchance» lesen.</b> Es ist grob die Chance, im Geld zu verfallen; der Break-even liegt noch weiter weg.`,`<b>Positionsgrösse vergessen.</b> 5 Calls mit Δ 0.50 entsprechen 250 Aktien: Das Risiko ist grösser, als die Prämie vermuten lässt.`],
ibkr:`<p>In der Optionskette (TWS OptionTrader, IBKR Desktop) kannst du die Spalten Delta, Gamma, Theta, Vega und IV einblenden. Im Portfolio zeigt IBKR das Positionsdelta, bei TWS z. B. über die Spalte «Delta» bzw. «Delta-Dollar» (Spaltenauswahl prüfen).</p>`,
hkcm:`<p>Übersetze die erwartete Bewegung bis zur HKCM-Zielzone in Punkte. Delta × Bewegung zeigt den groben Gewinn pro Anteil. Vergleiche mit dem erwarteten Zeitwertverlust in der Haltedauer (Tag 10). Nur wenn der Delta-Gewinn klar überwiegt, lohnt sich das Setup.</p>`,
ux:[{q:`2 Puts mit Δ −0.45, Prämie 6.20. Der Index-ETF steigt um 4. Neue Prämie und G/V der Position?`,a:`−0.45 × 4 = −1.80 → 4.40. Position: −1.80 × 100 × 2 = <b>−360</b>.`},{q:`Du willst eine Position, die sich ungefähr wie 100 Aktien verhält. Wie viele Calls mit Δ 0.50?`,a:`100 / (0.50 × 100) = <b>2 Kontrakte</b>.`},{q:`Ziel: +15 Punkte im ETF in 3 Wochen. Call A: Δ 0.55, Preis 9.00. Call B: Δ 0.30, Preis 3.50. Grober Gewinn je Kontrakt nur mit Delta?`,a:`A: 0.55 × 15 = 8.25 → <b>+825</b> (+92 %). B: 0.30 × 15 = 4.50 → <b>+450</b> (+129 %). Beides vor Zeitwertverlust und ohne Gamma; B verliert bei Seitwärtsmarkt prozentual mehr.`},{q:`Positionsdelta von 4 Puts mit Δ −0.35?`,a:`−0.35 × 100 × 4 = <b>−140</b>: verhält sich wie 140 leerverkaufte Aktien.`}],
gen:['delta','posdelta'],
qz:[{q:`Call, Prämie 2.50, Δ 0.60. Basiswert +1.50. Neue Prämie?`,n:3.4,tol:.01,e:`2.50 + 0.90.`},
{q:`Put, Prämie 5.00, Δ −0.50. Basiswert −4.00. Neue Prämie?`,n:7,tol:.01,e:`−0.50 × −4 = +2.00.`},
{q:`Welches Delta hat ein ATM-Call ungefähr?`,o:[`0.10`,`0.50`,`1.00`,`−0.50`],a:1,e:`Am Geld etwa 0.50.`},
{q:`4 Calls mit Δ 0.35. Positionsdelta?`,n:140,tol:.5,e:`0.35 × 100 × 4.`},
{q:`Vorzeichen des Deltas eines Long Puts?`,o:[`positiv`,`negativ`,`null`],a:1,e:`Put verliert, wenn der Kurs steigt.`},
{q:`Was spricht für Δ 0.70 statt 0.30?`,o:[`Günstiger`,`Folgt dem Kurs enger, braucht keine so grosse Bewegung`,`Mehr Zeitwert`],a:1,e:`Mehr innerer Wert, weniger Zeitwert, höhere Trefferquote, aber teurer.`},
{q:`Ein Call hat Δ 0.25. Grobe Interpretation?`,o:[`25 % Chance auf Gewinn`,`Etwa 25 % Chance, im Geld zu verfallen`,`75 % Chance, im Geld zu verfallen`],a:1,e:`Gewinn (über Break-even) ist noch unwahrscheinlicher.`},
{q:`Was passiert mit dem Delta eines OTM-Calls, wenn die Restlaufzeit abnimmt und der Kurs gleich bleibt?`,o:[`Es steigt Richtung 1`,`Es sinkt Richtung 0`,`Es bleibt gleich`],a:1,e:`Weniger Zeit, weniger Chance, ins Geld zu laufen.`},
{q:`2 Calls Δ 0.60, Basiswert bei 500. Delta-Dollar der Position?`,n:60000,tol:1,e:`0.60 × 100 × 2 × 500 = 60’000.`},
{q:`Call Δ 0.55. Basiswert +20. Grobe Preisänderung nur mit Delta?`,n:11,tol:.01,e:`0.55 × 20 = 11. Bei so grossen Bewegungen unterschätzt Delta den Gewinn (Gamma).`}],
task:`<ol><li>Blende in der IBKR-Optionskette die Spalte Delta ein. Notiere für einen Index-ETF mit 45 Tagen die Strikes mit Δ 0.30, 0.50 und 0.70 und ihre Preise.</li><li>Rechne für jede: Gewinn bei einer Bewegung von +2 % (nur Delta). Welche hat das beste Verhältnis Gewinn zu Einsatz, welche den grössten Frankenbetrag?</li></ol>`,
fix:{t:`Kurz nachgeschult: Kursänderung × Delta = Preisänderung. Beim Put sind beide Vorzeichen wichtig: (−) × (−) = (+).`,q:`Put Δ −0.30, Prämie 2.00. Kurs +2. Neue Prämie?`,a:`−0.30 × 2 = −0.60 → <b>1.40</b>.`},
sum:[`Delta ≈ Preisänderung der Option pro 1 Bewegung im Basiswert.`,`Call 0 bis 1, Put −1 bis 0; ATM etwa ±0.50.`,`Positionsdelta = Δ × Multiplikator × Kontrakte (Aktienäquivalent).`,`Delta ist grob die Wahrscheinlichkeit, im Geld zu verfallen.`,`Mit weniger Restlaufzeit werden Deltas extremer.`,`Strike-Wahl: Δ 0.50–0.70 ist ein üblicher Übungsbereich.`],
cards:[['Delta','Preisänderung der Option pro 1 Bewegung im Basiswert.'],['Delta ATM','Etwa ±0.50.'],['Positionsdelta','Δ × Multiplikator × Kontrakte = Aktienäquivalente.'],['Delta als Wahrscheinlichkeit','Grob die Chance, im Geld zu verfallen.'],['Delta-Dollar','Positionsdelta × Kurs des Basiswerts.'],['Delta und Laufzeit','Kürzere Laufzeit: ITM-Delta → 1, OTM-Delta → 0.']]};

K.L[9]={t:'Gamma',ph:'Greeks',dur:'2 Std.',
goal:`Du verstehst, wie und warum sich Delta verändert, rechnest mit Gamma eine bessere Preisnäherung, erkennst, warum kurze Laufzeiten nahe dem Strike besonders sprunghaft sind, und kennst die Gamma-Theta-Abwägung.`,
plan:[['25 Min.','Theorie: Gamma, positive Konvexität'],['20 Min.','Gamma und Laufzeit, Gamma-Theta-Abwägung'],['20 Min.','Interaktive Grafik'],['25 Min.','Rechenbeispiele und Übungen'],['20 Min.','Quiz'],['10 Min.','Praxisauftrag']],
rev:[{q:`Call Prämie 3.00, Δ 0.40, Kurs +2: neue Prämie?`,a:`≈ 3.80.`},{q:`5 Calls Δ 0.60: Positionsdelta?`,a:`300 Aktienäquivalente.`},{q:`Was passiert mit dem OTM-Delta kurz vor Verfall?`,a:`Es geht gegen 0 (wenn der Kurs nicht in die Nähe des Strikes läuft).`}],
sec:[
{h:'Was Gamma misst',b:`<p><b>Gamma (Γ)</b> zeigt, um wie viel sich das Delta ändert, wenn der Basiswert um 1 steigt. Es ist das «Delta des Deltas».</p>
<div class="formula">Neues Delta ≈ altes Delta + Gamma × Kursänderung</div>
<div class="formula">Preisänderung ≈ Δ × ΔS + ½ × Γ × ΔS²</div>`},
{h:'Positive Konvexität: der Vorteil des Käufers',b:`<ul><li>Für Long Calls und Long Puts ist Gamma <b>immer positiv</b>.</li><li>Läuft der Kurs in deine Richtung, wird dein Delta grösser: Die Option reagiert immer stärker, Gewinne beschleunigen sich.</li><li>Läuft er gegen dich, wird dein Delta kleiner: Du verlierst immer langsamer, bis maximal zur Prämie.</li></ul><p>Das ist die «Konvexität» der Option: gekrümmte statt gerade Gewinnkurve. Sie ist der Grund, warum Optionen bei grossen Bewegungen so viel mehr bringen als die Delta-Rechnung vermuten lässt.</p>`},
{h:'Wo Gamma gross ist',b:`<ul><li>Gamma ist <b>ATM am grössten</b> und nimmt zum Rand (deep ITM, weit OTM) ab.</li><li>Gamma wird <b>gegen den Verfall sehr gross</b> bei ATM-Optionen: Kurz vor Verfall kann eine kleine Bewegung das Delta von 0.3 auf 0.8 schieben. Das macht kurzfristige Optionen sprunghaft.</li><li>Bei langen Laufzeiten ist Gamma klein: Delta ändert sich gemächlich.</li></ul>`},
{h:'Die Gamma-Theta-Abwägung',b:`<p>Hohes Gamma kostet hohes Theta. Eine kurzlaufende ATM-Option reagiert stark auf Kurse, verliert aber jeden Tag viel Zeitwert. Man kann ausrechnen, wie gross die tägliche Bewegung sein muss, damit der Gamma-Gewinn den Theta-Verlust ausgleicht:</p>
<div class="formula">Nötige Tagesbewegung ≈ √(2 × |Theta| ÷ Gamma)</div>
<p>Für Swing-Trades über Wochen ist ein moderates Gamma mit längerer Laufzeit meist die ruhigere Wahl. Kurzläufer belohnen nur sehr schnelle, grosse Bewegungen.</p>`}],
ex:[{h:'Delta-Rechnung gegen Gamma-Rechnung',b:`<p>Call: Prämie 4.00, Δ 0.50, Γ 0.05. Kurs steigt um 2.00.</p>
<p>Nur Delta: 4.00 + 0.50 × 2 = 5.00. Mit Gamma: 0.50 × 2 + ½ × 0.05 × 4 = 1.00 + 0.10 = 1.10 → <b>5.10</b>. Neues Delta ≈ 0.50 + 0.10 = <b>0.60</b>.</p>
<p>Fällt der Kurs um 2.00: −1.00 + 0.10 = −0.90 → <b>3.10</b> (nicht 3.00). Delta sinkt auf 0.40. Gamma dämpft die Verluste und verstärkt die Gewinne.</p>`},
{h:'Kurz vor Verfall: Gamma explodiert',b:`<p>ATM-Call Strike 100, 2 Tage Restlaufzeit, IV 30 %:</p>
${T(['#Kurs','#Preis','#Delta','#Gamma'],[['98','0.22','0.19','0.123'],['99','0.48','0.33','0.165'],['100','0.90','0.51','0.180'],['101','1.49','0.68','0.159'],['102','2.25','0.82','0.116']])}
<p>Von 100 auf 102 (+2 %) steigt der Preis von 0.90 auf 2.25: <b>+150 %</b>. Von 100 auf 98: −76 %. Zum Vergleich: Ein ATM-Call mit 45 Tagen hat Gamma 0.038, also fast fünfmal weniger.</p>`},
{h:'Gamma-Theta-Break-even',b:`<p>ATM-Call Kurs 100, 45 Tage, IV 30 %: Theta −0.052, Gamma 0.038. Nötige Tagesbewegung ≈ √(2 × 0.052 / 0.038) = √2.74 = <b>1.65</b>, also etwa 1.65 % pro Tag. Das entspricht ziemlich genau der Schwankung, die die IV erwartet (100 × 0.30 / √365 = 1.57). Der Markt preist also fair: Du gewinnst nur, wenn die Bewegung grösser ausfällt als erwartet oder in deine Richtung läuft.</p>`}],
viz:'gamma',
mist:[`<b>Kurzlaufende Optionen kaufen, weil sie «stärker reagieren».</b> Gamma wirkt in beide Richtungen und kostet hohes Theta.`,`<b>Bei grossen Bewegungen nur mit Delta rechnen.</b> Der Gewinn wird unterschätzt; nutze die Szenario-Matrix.`,`<b>Beim Put das neue Delta falsch.</b> Fällt der Kurs, wird ein Put-Delta negativer (z. B. −0.45 → −0.57).`],
ibkr:`<p>Gamma wird in der IBKR-Optionskette als Spalte angezeigt (einblenden). Vergleiche für denselben Strike Gamma bei 14, 45 und 90 Tagen. Im Risk Navigator (TWS) lassen sich Positionen über Kursszenarien simulieren (Verfügbarkeit prüfen).</p>`,
hkcm:`<p>Erwartet die HKCM-Analyse eine schnelle, impulsive Bewegung (z. B. eine starke Welle), ist moderates Gamma hilfreich. Erwartet sie einen langsamen, korrektiven Verlauf, ist niedriges Gamma mit längerer Laufzeit und höherem Delta robuster.</p>`,
ux:[{q:`Put: Prämie 3.20, Δ −0.45, Γ 0.04. Kurs fällt um 3. Neue Prämie (mit Gamma) und neues Delta?`,a:`−0.45 × (−3) + ½ × 0.04 × 9 = 1.35 + 0.18 = 1.53 → <b>4.73</b>. Delta: −0.45 − 0.04 × 3 = <b>−0.57</b>.`},{q:`ATM-Call, Theta −0.10, Gamma 0.05. Nötige Tagesbewegung, damit Gamma den Theta-Verlust ausgleicht?`,a:`√(2 × 0.10 / 0.05) = √4 = <b>2.00</b> pro Tag.`},{q:`Warum verliert eine Long-Option bei einer Bewegung gegen dich langsamer als bei Delta-Rechnung erwartet?`,a:`Weil Gamma positiv ist: Das Delta wird mit jeder Gegenbewegung kleiner, die Option reagiert immer schwächer.`}],
gen:['gamma','delta'],
qz:[{q:`Δ 0.40, Γ 0.06. Kurs +3. Neues Delta?`,n:.58,tol:.005,e:`0.40 + 0.18.`},
{q:`Prämie 2.00, Δ 0.40, Γ 0.06, Kurs +3. Neue Prämie mit Gamma?`,n:3.47,tol:.01,e:`1.20 + 0.27 = 1.47 → 3.47.`},
{q:`Wo ist Gamma am grössten?`,o:[`Deep ITM, lange Laufzeit`,`ATM, kurz vor Verfall`,`Weit OTM, lange Laufzeit`],a:1,e:`Dort kippt die Option am schnellsten.`},
{q:`Vorzeichen von Gamma bei gekauften Optionen?`,o:[`positiv`,`negativ`,`hängt vom Typ ab`],a:0,e:`Long Call und Long Put: Gamma positiv.`},
{q:`Was ist der Preis für hohes Gamma kurz vor Verfall?`,o:[`Hohes Theta`,`Tieferes Delta`,`Keiner`],a:0,e:`Gamma und Theta gehören zusammen.`},
{q:`Δ 0.55, Γ 0.03, Kurs −4. Neues Delta?`,n:.43,tol:.005,e:`0.55 − 0.12.`},
{q:`Theta −0.08, Gamma 0.04. Nötige Tagesbewegung?`,n:2,tol:.02,e:`√(2 × 0.08 / 0.04) = √4 = 2.`},
{q:`Call Prämie 4.00, Δ 0.50, Γ 0.05. Kurs −2. Neue Prämie mit Gamma?`,n:3.1,tol:.01,e:`−1.00 + 0.10 = −0.90 → 3.10.`},
{q:`Was bedeutet positive Konvexität für dich als Käufer?`,o:[`Gewinne beschleunigen sich, Verluste verlangsamen sich`,`Gewinne und Verluste sind linear`,`Verluste sind unbegrenzt`],a:0,e:`Das ist der strukturelle Vorteil der Long-Option.`}],
task:`<ol><li>Notiere in der IBKR-Kette Gamma und Theta eines ATM-Calls mit 14, 45 und 90 Tagen und rechne jeweils die nötige Tagesbewegung √(2|Θ|/Γ).</li><li>Spiele im Greeks-Rechner (Werkzeuge) einen Kurssprung von +3 % bei 7 und bei 60 Tagen Restlaufzeit durch. Vergleiche die Prozentgewinne.</li></ol>`,
fix:{t:`Kurz nachgeschult: Gamma ist das «Delta des Deltas». Neues Delta = Delta + Gamma × Bewegung. Preis ≈ Δ·ΔS + ½·Γ·ΔS².`,q:`Δ 0.45, Γ 0.05, Kurs +4. Neues Delta und Preisänderung?`,a:`Delta 0.65. Preis: 1.80 + ½ × 0.05 × 16 = 1.80 + 0.40 = <b>+2.20</b>.`},
sum:[`Gamma = Änderung des Deltas pro 1 Bewegung.`,`Long-Optionen haben positives Gamma: Gewinne beschleunigen, Verluste bremsen.`,`Gamma ist ATM und kurz vor Verfall am grössten.`,`Hohes Gamma geht mit hohem Theta einher.`,`Nötige Tagesbewegung ≈ √(2|Θ|/Γ).`],
cards:[['Gamma','Änderung des Deltas pro 1 Bewegung im Basiswert.'],['Preisnäherung mit Gamma','Δ × ΔS + ½ × Γ × ΔS²'],['Wo ist Gamma am grössten?','ATM und kurz vor Verfall.'],['Konvexität','Gekrümmte Gewinnkurve: Gewinne beschleunigen, Verluste bremsen.'],['Gamma-Theta-Break-even','Nötige Tagesbewegung ≈ √(2|Θ|/Γ).']]};

K.L[10]={t:'Theta und Zeitwertverlust',ph:'Greeks',dur:'2.5 Std.',
goal:`Du rechnest den täglichen Zeitwertverlust mit Theta, erkennst den Beschleunigungseffekt gegen Verfall und den Wochenend-Effekt, vergleichst Theta in Prozent des Preises und wählst Laufzeiten und Zeitstopps so, dass dein Swing-Trade genug Zeit hat.`,
plan:[['25 Min.','Theorie: Theta, Beschleunigung, Wochenende'],['20 Min.','Theta nach Moneyness in % des Preises'],['20 Min.','Interaktive Grafik'],['25 Min.','Rechenbeispiele: Laufzeitvergleich'],['25 Min.','Übungen, Rechentrainer'],['20 Min.','Quiz'],['15 Min.','Praxisauftrag: Zeitregeln für dich festlegen']],
rev:[{q:`Δ 0.50, Γ 0.05, Kurs +2: neues Delta?`,a:`0.60.`},{q:`Wo ist Gamma am grössten?`,a:`ATM, kurz vor Verfall.`},{q:`Formel für die nötige Tagesbewegung?`,a:`√(2|Θ|/Γ).`}],
sec:[
{h:'Was Theta misst',b:`<p><b>Theta (Θ)</b> gibt an, wie viel Wert die Option pro Kalendertag verliert, wenn sonst nichts passiert. Bei gekauften Optionen ist Theta <b>negativ</b>: Zeit arbeitet gegen dich.</p>
<div class="formula">Wertverlust über n Tage ≈ |Theta| × n (für kurze Zeiträume)</div>`},
{h:'Die Theta-Kurve',b:`<ul><li>Theta ist in Franken bei ATM-Optionen am grössten (dort steckt am meisten Zeitwert).</li><li>In Prozent des Preises ist Theta bei OTM-Optionen am grössten: Sie schmelzen am schnellsten ganz weg.</li><li>Theta <b>beschleunigt</b> gegen Verfall, besonders in den letzten 30 Tagen; in den letzten 1 bis 2 Wochen extrem.</li><li>Für lange Laufzeiten (90+ Tage) ist der tägliche Verlust klein.</li></ul>`},
{h:'Wochenenden und Feiertage',b:`<p>Der Zeitwert läuft auch am Samstag und Sonntag. Market Maker preisen das oft schon im Lauf der Woche, spätestens am Freitag ein. Eine Position über das Wochenende zu halten kostet also etwa drei Tage Theta, die du am Freitagnachmittag teilweise schon im Preis siehst.</p>`},
{h:'Laufzeitregeln für Swing-Trades (zum Üben)',b:`<ul><li><b>Laufzeit 2 bis 3 Mal länger als die geplante Haltedauer.</b> Geplant 2 bis 3 Wochen → 45 bis 90 Tage Restlaufzeit.</li><li><b>Zeitstopp:</b> Wenn das Ziel nach X Tagen nicht erreicht ist, aussteigen, unabhängig vom Kurs. Die These hatte einen Zeitrahmen; ist er vorbei, ist die These schwächer.</li><li><b>Spätester Ausstieg:</b> nicht in die letzten 2 bis 3 Wochen hineinhalten, wenn es nicht nötig ist (z. B. raus bei 21 Tagen Restlaufzeit).</li><li><b>Theta-Budget:</b> Erwarteter Zeitwertverlust in der Haltedauer sollte klar kleiner sein als der erwartete Delta-Gewinn.</li></ul>`},
{h:'Was Theta nicht ist',b:`<p>Theta ist kein fester Abzug, sondern eine Momentaufnahme. Steigt der Kurs, ändert sich Theta (bei ITM-Calls sinkt es meist). Steigt die IV, steigt auch Theta. Darum ist Theta × Tage nur für kurze Zeiträume eine gute Schätzung; für längere nutze den Greeks-Rechner oder die Szenario-Matrix.</p>`}],
ex:[{h:'10 Tage Seitwärtsbewegung',b:`<p>Aktie 100, ATM-Call, IV 30 %. Der Kurs steht nach 10 Tagen immer noch bei 100.</p>
${T(['Laufzeit beim Kauf','#Kaufpreis','#Theta/Tag am Anfang','#Preis nach 10 Tagen','#Verlust','#in %'],[['14 Tage','2.42','−0.089','1.27','−1.15','−48 %'],['60 Tage','5.17','−0.046','4.69','−0.48','−9 %']])}
<p>Rechenweg 14 Tage: 2.42 − 1.27 = 1.15; 1.15 / 2.42 = 48 %. Die einfache Rechnung Theta × 10 = 0.89 unterschätzt den Verlust, weil Theta in den letzten Tagen steigt.</p>`},
{h:'Theta nach Moneyness (45 Tage, Aktie 100, IV 30 %)',b:`${T(['Call','#Preis','#Theta/Tag','#Theta in % des Preises'],[['ITM 90','11.20','−0.034','0.30 %'],['ATM 100','4.44','−0.052','1.17 %'],['OTM 110','1.19','−0.036','3.03 %']])}
<p>Der OTM-Call verliert pro Tag zehnmal so viel Prozent wie der ITM-Call. Ohne schnelle Bewegung ist er nach wenigen Wochen weitgehend wertlos.</p>`},
{h:'Laufzeitvergleich bei derselben Aktie',b:`<p>Aktie 182.40, Call Strike 185, IV 32 %:</p>
${T(['#Laufzeit','#Preis','#Delta','#Theta/Tag','#Theta in %'],[['21 Tage','4.60','0.45','−0.141','3.1 %'],['45 Tage','7.39','0.49','−0.100','1.4 %'],['90 Tage','11.19','0.52','−0.073','0.65 %']])}
<p>Gleiches Delta, aber der 90-Tage-Call verliert pro Tag fast fünfmal weniger Prozent als der 21-Tage-Call. Dafür ist der Einsatz höher.</p>`}],
viz:'theta',
mist:[`<b>Kurze Laufzeiten kaufen, weil sie günstiger sind.</b> Pro Tag sind sie teurer, und die Bewegung muss sofort kommen.`,`<b>Verluste «aussitzen».</b> Bei Optionen ist Warten nicht kostenlos; jeder Tag kostet Theta.`,`<b>Keinen Zeitstopp haben.</b> Ohne Zeitregel wird aus einem Swing-Trade ein Verfallstrade.`,`<b>Theta × Tage über lange Zeiträume rechnen.</b> Gegen Verfall unterschätzt das den Verlust.`],
ibkr:`<p>Die Theta-Spalte in der IBKR-Kette zeigt den Wertverlust pro Tag je Anteil. Positions-Theta = Theta × 100 × Kontrakte; in TWS teils direkt im Portfolio als Spalte verfügbar. Prüfe Freitagabend und Montagmorgen die Preise gleicher Optionen, um den Wochenend-Effekt zu sehen.</p>`,
hkcm:`<p>Nenne für jede HKCM-basierte These einen Zeitrahmen: «Ziel innerhalb von etwa X Handelstagen». Daraus folgen Laufzeit (2–3 × X) und Zeitstopp (etwa X bis 1.5 × X). Ohne Zeitrahmen kein Options-Trade.</p>`,
ux:[{q:`Option 6.40, Theta −0.08. Verlust über ein Wochenende (3 Kalendertage), wenn sonst nichts passiert?`,a:`3 × 0.08 = 0.24 → etwa <b>6.16</b>, pro Kontrakt −24.`},{q:`Dein HKCM-Szenario erwartet das Ziel in etwa 2 bis 4 Wochen. Laufzeit und Zeitstopp?`,a:`Z. B. 60 bis 90 Tage Restlaufzeit; Zeitstopp nach ca. 4 bis 5 Wochen oder spätestens bei 21 bis 30 Tagen Restlaufzeit.`},{q:`ATM-Call 5.00, Theta −0.06, Delta 0.52. Erwartete Bewegung +6 in 15 Tagen. Delta-Gewinn gegen Theta-Verlust?`,a:`Delta: 0.52 × 6 = +3.12. Theta: 15 × 0.06 = −0.90 (eher etwas mehr). Netto grob <b>+2.2</b>: lohnend. Bei +2 Bewegung wären es nur +0.14.`},{q:`OTM-Call 1.20, Theta −0.04. Wie viel Prozent verliert er pro Tag, und wie viel in 10 Tagen ohne Bewegung (grob)?`,a:`0.04 / 1.20 = <b>3.3 %</b> pro Tag; in 10 Tagen etwa −0.40, also <b>−33 %</b>, eher mehr.`}],
gen:['theta'],
qz:[{q:`Option 3.50, Theta −0.07. Wert nach 5 Tagen ohne Kursbewegung?`,n:3.15,tol:.01,e:`3.50 − 0.35.`},
{q:`Vorzeichen von Theta bei gekauften Optionen?`,o:[`positiv`,`negativ`],a:1,e:`Zeit arbeitet gegen den Käufer.`},
{q:`Wann beschleunigt der Zeitwertverlust am stärksten?`,o:[`Bei 180 Tagen`,`In den letzten Wochen vor Verfall`,`Gleichmässig`],a:1,e:`Wurzel-Zeit-Effekt.`},
{q:`2 Calls, Theta je −0.12. Verlust der Position pro Tag in USD?`,n:24,tol:.5,e:`0.12 × 100 × 2.`},
{q:`Du erwartest eine Bewegung in 3 Wochen. Welche Laufzeit passt?`,o:[`7 Tage`,`21 Tage`,`60 Tage`],a:2,e:`Puffer und keine steile Theta-Phase.`},
{q:`Kurs stieg wie erwartet leicht, die Option verlor trotzdem. Mögliche Ursache?`,o:[`Theta war grösser als der Delta-Gewinn`,`Unmöglich`,`Die Gebühren waren zu tief`],a:0,e:`Langsame Bewegung, schneller Zeitwertverlust.`},
{q:`Bei welcher Option ist Theta in Prozent des Preises am grössten?`,o:[`Deep ITM`,`ATM`,`Weit OTM`],a:2,e:`Kleiner Preis, der ganz aus Zeitwert besteht.`},
{q:`OTM-Call 2.00, Theta −0.05. Theta in % des Preises pro Tag?`,n:2.5,tol:.01,e:`0.05 / 2.00 = 2.5 %.`},
{q:`Was ist ein Zeitstopp?`,o:[`Ausstieg nach festgelegter Zeit, wenn das Ziel nicht erreicht ist`,`Eine Order, die nur zu bestimmten Uhrzeiten gilt`,`Das Verfallsdatum`],a:0,e:`Schützt vor schleichendem Zeitwertverlust.`},
{q:`Geplante Haltedauer 3 Wochen. Ungefähr welche Restlaufzeit nach der Faustregel 2–3 ×?`,o:[`21 Tage`,`42 bis 63 Tage oder mehr`,`7 Tage`],a:1,e:`2–3 × 21 Tage.`}],
task:`<ol><li>Lege deine persönlichen Zeitregeln fest und schreibe sie ins Journal: Laufzeit beim Kauf, Zeitstopp, spätester Ausstieg (DTE).</li><li>Vergleiche in der IBKR-Kette Theta in % des Preises für einen ATM-Call mit 21, 45, 90 Tagen.</li><li>Spiele im Simulator eine Runde, in der du bewusst keinen Trade machst und nur beobachtest, wie die Optionspreise bei Seitwärtsbewegung fallen.</li></ol>`,
fix:{t:`Kurz nachgeschult: |Theta| × Tage ≈ Verlust bei Seitwärtsmarkt. Kurz vor Verfall ist der echte Verlust grösser als diese Näherung. Theta in % = |Theta| ÷ Preis.`,q:`3 Puts, Theta −0.05, 7 Tage seitwärts. Positionsverlust?`,a:`0.05 × 7 × 100 × 3 = <b>USD 105</b> (Näherung).`},
sum:[`Theta = Wertverlust pro Kalendertag, negativ für Käufer.`,`ATM in Franken am grössten, OTM in Prozent am grössten.`,`Beschleunigt in den letzten Wochen; Wochenenden kosten mit.`,`Laufzeit 2–3 × länger als die geplante Haltedauer.`,`Zeitstopp und spätester Ausstieg gehören in jeden Plan.`],
cards:[['Theta','Wertverlust der Option pro Kalendertag bei sonst gleichen Bedingungen.'],['Theta in % des Preises','Am grössten bei OTM-Optionen.'],['Laufzeit-Faustregel Swing','Restlaufzeit 2–3 × länger als die geplante Haltedauer.'],['Zeitstopp','Ausstieg nach festgelegter Zeit, wenn das Ziel nicht erreicht ist.'],['Theta-Beschleunigung','In den letzten 30 Tagen, besonders den letzten 1–2 Wochen.']]};
}
