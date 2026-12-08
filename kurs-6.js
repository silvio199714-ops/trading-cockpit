/* Intensivkurs Optionshandel – Woche 4: Trading-System (Tage 22 bis 26). Alle Zahlen hypothetisch. */
{
const T=K.T;

K.L[22]={t:'Risikomanagement II: Portfolio, Drawdown-Regeln und Stresstest',ph:'System',dur:'3 Std.',
goal:`Du steuerst Risiko auf allen Ebenen (Trade, Woche, Portfolio, Konto), liest die Greeks deines ganzen Portfolios in CHF, machst einen Stresstest für Kurs- und IV-Schocks, legst einen Drawdown-Stufenplan fest und verstehst mit Kelly und Monte-Carlo, warum kleine Positionen überleben.`,
plan:[['20 Min.','Vier Risiko-Ebenen'],['30 Min.','Portfolio-Greeks in CHF'],['30 Min.','Stresstest interaktiv'],['25 Min.','Drawdown-Stufenplan'],['25 Min.','Kelly und Ruinrisiko'],['15 Min.','Ereignis-, Gap- und Betriebsrisiko'],['20 Min.','Quiz'],['15 Min.','Praxisauftrag: deine Risiko-Regeln']],
rev:[{q:`Konto CHF 25’000, 2 % Risiko. Budget je Trade?`,a:`CHF 500 (Modul A).`},{q:`Konfluenz-Score: ab wie vielen Punkten ein Trade?`,a:`Ab 10 von 14, ohne 0 bei Struktur und Options-Umfeld.`}],
sec:[
{h:'Vier Risiko-Ebenen',b:`${T(['Ebene','Frage','Beispielregel für die Lernphase'],[['Trade','Wie viel verliere ich, wenn dieser Trade scheitert?','max. 1–2 % des Kontos bis zur Invalidation; Prämie ≤ 3 %'],['Woche/Monat','Wie viel darf ich in einer schlechten Phase verlieren?','Woche −3 %, Monat −6 %: dann Pause bis zur nächsten Woche bzw. zum Review'],['Portfolio','Was passiert, wenn alle offenen Positionen gleichzeitig falsch liegen?','Summe aller Stopp-Verluste ≤ 5 %; max. 3 Positionen; Stresstest ≤ 5 %'],['Konto','Ab welchem Drawdown ändere ich grundsätzlich etwas?','Stufenplan bei −5 / −10 / −15 % (siehe unten)']],1)}
<p>Risikomanagement ist der Teil des Systems, den du <b>vollständig kontrollierst</b>. Richtung und Timing kontrollierst du nicht.</p>`},
{h:'Portfolio-Greeks in CHF',b:`<p>Einzelne Optionen sehen klein aus, zusammen können sie ein grosses Exposure ergeben. Rechne die Greeks deines Portfolios in Franken:</p>
<div class="formula">Netto-Delta (Anteile) = Σ Δ × Multiplikator × Kontrakte · CHF je 1 % = Netto-Delta × Kurs × 1 % × USD/CHF<br>Theta je Tag (CHF) = Σ Θ × M × n × FX · Vega je IV-Punkt (CHF) = Σ Vega × M × n × FX</div>
<ul><li><b>Delta-Exposure</b> in % des Kontos zeigt, wie stark du «im Markt» bist. Über 100 % heisst: Du bewegst dich stärker als ein vollständig investiertes Konto.</li><li><b>Theta</b> ist deine tägliche Miete. Setze ein Budget, z. B. höchstens 0.1 % des Kontos pro Tag.</li><li><b>Vega</b> zeigt, wie sehr dich ein IV-Rückgang trifft (Tag 11, Modul I).</li><li>Positionen auf <b>korrelierte</b> Basiswerte (SPY, QQQ, DAX) zählst du für die Portfolio-Sicht zusammen.</li></ul>`},
{h:'Stresstest',b:`<p>Frage vor jedem neuen Trade: Was passiert mit <b>allen</b> Positionen bei −5 % und −10 % im Index, bei gleichzeitigem IV-Anstieg oder -Rückgang? Ein Crash bringt bei Calls typischerweise «Kurs runter, IV rauf», eine Erholung bei Puts «Kurs rauf, IV runter» (Modul I). Grenze für die Lernphase: <b>schlechtester Fall der Matrix ≤ 5 % des Kontos.</b></p>`},
{h:'Drawdown-Stufenplan',b:`${T(['Drawdown vom Kontohöchststand','Massnahme'],[['−5 %','Risiko je Trade halbieren (z. B. 2 % → 1 %), nur A-Setups (Score ≥ 12)'],['−10 %','2 Wochen Handelspause, vollständiges Journal-Review (Tag 23), Fehler-Tags auswerten'],['−15 %','zurück in den Simulator/Paper-Modus, Strategie neu validieren (Tag 25)'],['zurück über −5 %','schrittweise wieder normales Risiko']],1)}
<p>Der Plan wird <b>vorher</b> festgelegt, nicht während eines Drawdowns. Er schützt vor dem gefährlichsten Muster: nach Verlusten grösser handeln, um aufzuholen.</p>`},
{h:'Kelly und Ruinrisiko',b:`<div class="formula">Kelly-Anteil f = p − (1 − p) ÷ b, mit p = Trefferquote, b = Ø Gewinn ÷ Ø Verlust</div>
<p>Kelly gibt den theoretisch wachstumsoptimalen Einsatz an, wenn p und b <b>genau bekannt</b> sind. Das sind sie nie. Kleine Schätzfehler führen bei vollem Kelly zu sehr tiefen Drawdowns. Praxis: höchstens ein Viertel bis ein Halb von Kelly als <b>Obergrenze</b>, nicht als Ziel. Long-Optionen haben zudem schiefe Ergebnisse (viele kleine Verluste, wenige grosse Gewinne): Verlustserien sind normal.</p>`},
{h:'Ereignis-, Gap- und Betriebsrisiko',b:`<ul><li><b>Ereignisse</b>: Notenbank, Inflationsdaten, Quartalszahlen der Index-Schwergewichte. Vorher Positionsgrösse prüfen.</li><li><b>Gaps und Nachrichten</b>: Stopps werden übersprungen (April 2025). Schutz: Positionsgrösse, nicht Stopp-Typ.</li><li><b>Betriebsrisiko</b>: falsche Order (Kauf statt Verkauf, falscher Verfall), Internet weg, Ferien. Regeln: Order vor dem Senden laut vorlesen; keine offenen Positionen ohne Plan in den Ferien; IBKR-App mit Benachrichtigungen.</li><li><b>Währungsrisiko</b>: USD/CHF schwankt; bei grossen USD-Beständen beachten (Modul H).</li></ul>`}],
ex:[{h:'Zwei Calls, ein Portfolio',b:`<p>ETF bei USD 500, IV 18 %, USD/CHF 0.80, Konto CHF 25’000. Positionen: 1 Call 500 (60 Tage) und 1 Call 520 (30 Tage).</p>
${T(['Position','#Preis','#Delta','#Theta/Tag','#Vega'],[['Call 500, 60 T.','16.20','0.55','−0.149','0.80'],['Call 520, 30 T.','3.78','0.25','−0.150','0.46'],['Summe je Anteil','19.98','0.80','−0.299','1.26']])}
<ul><li>Prämie: 19.98 × 100 × 0.80 = <b>CHF 1’598</b> (6.4 % des Kontos).</li><li>Netto-Delta: 0.80 × 100 = 80 Anteile → Exposure 80 × 500 × 0.80 = <b>CHF 32’000 = 128 % des Kontos</b>.</li><li>Je 1 % Kursbewegung: 80 × 5 × 0.80 = <b>CHF 320</b>.</li><li>Theta: −0.299 × 100 × 0.80 = <b>CHF −23.92 pro Tag</b>, rund CHF 700 in einem Monat Seitwärtsmarkt.</li><li>Vega: 1.26 × 100 × 0.80 = <b>CHF 100.80 je IV-Punkt</b>.</li></ul>`},
{h:'Stresstest dieses Portfolios',b:`${T(['Szenario (sofort)','#G/V USD','#G/V CHF','#% Konto'],[['Index −10 %, IV unverändert','−1’856','−1’485','−5.9 %'],['Index −5 %, IV unverändert','−1’365','−1’092','−4.4 %'],['Index −5 %, IV +15 Punkte','+103','+82','+0.3 %'],['Index unverändert, IV −5 Punkte','−609','−487','−1.9 %']])}
<p>Das Portfolio verletzt die 5-%-Grenze beim −10-%-Szenario. Lösung: den kurzlaufenden 520er Call weglassen oder einen Basiswert-Stopp konsequent einplanen. Beachte die dritte Zeile: Ein IV-Anstieg kann Calls in einem Abverkauf teilweise stützen, darauf verlassen darfst du dich aber nicht.</p>`},
{h:'Kelly konkret',b:`<p>Trefferquote 40 %, Ø Gewinn 2 R, Ø Verlust 1 R: f = 0.40 − 0.60 ÷ 2 = <b>10 %</b>. Viertel-Kelly: 2.5 %. Sinkt die wahre Trefferquote auf 35 %: f = 0.35 − 0.65 ÷ 2 = <b>2.5 %</b>. Ein kleiner Schätzfehler viertelt den «optimalen» Einsatz. Darum bleibt 1–2 % die vernünftige Obergrenze.</p>`},
{h:'Gleiche Strategie, anderes Risiko (Monte-Carlo, 100 Trades)',b:`<p>Trefferquote 40 %, Gewinn 2 R, Verlust 1 R (Erwartungswert +0.2 R je Trade). Rund 20’000 simulierte Reihenfolgen:</p>
${T(['Risiko je Trade','#Max. Drawdown Median','#Max. Drawdown (schlechteste 5 %)','#P(Drawdown ≥ 20 %)'],[['1 %','≈ 10 %','≈ 18 %','≈ 2 %'],['2 %','≈ 19 %','≈ 33 %','≈ 42 %'],['5 %','≈ 41 %','≈ 65 %','≈ 99 %'],['10 %','≈ 69 %','≈ 90 %','100 %']])}
<p>Eine Strategie mit positivem Erwartungswert kann bei zu grossem Einsatz trotzdem in tiefe, psychologisch kaum aushaltbare Drawdowns führen. Prüfe es selbst an Tag 25 im Monte-Carlo-Simulator.</p>`}],
viz:'stress',
mist:[`<b>Nur das Einzeltrade-Risiko prüfen.</b> Drei korrelierte Calls sind ein grosser Trade.`,`<b>Delta-Exposure unterschätzen</b>, weil die Prämie klein ist.`,`<b>Den Drawdown-Plan im Drawdown ändern.</b>`,`<b>Volles Kelly einsetzen.</b>`,`<b>Theta als «kleinen Betrag» abtun.</b> Über Wochen summiert es sich.`],
ibkr:`<p>IBKR zeigt im Portfolio die Greeks der Positionen (Spalten Delta, Gamma, Theta, Vega einblenden) und in TWS das «Risk Navigator»-Werkzeug für Szenarien mit Kurs- und Volatilitätsschocks. Beides im Paper-Konto ausprobieren. Für Kontolimits kannst du dir Konto-Benachrichtigungen einrichten.</p>`,
hkcm:`<p>Wenn mehrere HKCM-Indizes gleichzeitig bullish sind (z. B. Nasdaq-100, S&amp;P 500, DAX), ist das kein Grund für drei Calls. Wähle das beste Setup (höchster Konfluenz-Score) und zähle korrelierte Signale als ein Risiko.</p>`,
ux:[{q:`2 Calls mit Δ 0.60 auf ETF 450, USD/CHF 0.85. CHF je 1 % Kursbewegung?`,a:`0.60 × 100 × 2 × 450 × 1 % × 0.85 = <b>CHF 459</b>.`},{q:`Kontohoch CHF 27’000, aktuell CHF 25’400. Drawdown? Massnahme?`,a:`1’600 / 27’000 = <b>5.9 %</b> → Stufe 1: Risiko je Trade halbieren.`},{q:`p = 45 %, b = 1.5. Kelly?`,a:`0.45 − 0.55 / 1.5 = <b>8.3 %</b>; Viertel-Kelly ≈ 2.1 %.`},{q:`Theta deines Portfolios −0.35 je Anteil (Summe), M = 100, FX 0.80. Kosten für 20 Tage seitwärts (vereinfacht)?`,a:`0.35 × 100 × 0.80 × 20 = <b>CHF 560</b>.`}],
qz:[{q:`Netto-Delta 80 Anteile, Kurs 500, USD/CHF 0.80. CHF je 1 % Kursbewegung?`,n:320,tol:.5,e:`80 × 500 × 1 % × 0.80.`},
{q:`Gleiche Werte, Konto CHF 25’000. Exposure in % des Kontos?`,n:128,tol:.6,e:`80 × 500 × 0.80 = 32’000.`},
{q:`Theta-Summe −0.299 je Anteil, M = 100, FX 0.80. CHF pro Tag (auf 0.01, negativ)?`,n:-23.92,tol:.011,e:`−0.299 × 80.`},
{q:`Trefferquote 40 %, b = 2. Kelly-Anteil in %?`,n:10,tol:.06,e:`0.40 − 0.30.`},
{q:`Warum nur ein Bruchteil von Kelly?`,o:[`Trefferquote und Gewinnverhältnis sind nur geschätzt`,`Kelly ist verboten`,`Kelly ist immer zu klein`],a:0,e:`Schätzfehler führen zu Überdosierung.`},
{q:`Drawdown −10 % vom Kontohoch. Massnahme laut Stufenplan?`,o:[`2 Wochen Pause und Journal-Review`,`Risiko verdoppeln`,`Nichts`],a:0,e:`Stufe 2.`},
{q:`Drei Calls auf SPY, QQQ und DAX. Wie behandelst du das Portfolio-Risiko?`,o:[`Weitgehend als ein gemeinsames Risiko`,`Als drei unabhängige Risiken`,`Gar nicht`],a:0,e:`Hohe Korrelation.`},
{q:`Was schützt am ehesten vor einem Nachrichten-Sprung über den Stopp hinaus?`,o:[`Kleine Positionsgrösse`,`Ein Stopp-Market auf die Option`,`Mehr Positionen`],a:0,e:`Stopps werden übersprungen.`},
{q:`Stresstest: schlechtester Fall CHF −1’485 bei Konto CHF 25’000. Innerhalb der 5-%-Grenze?`,o:[`Nein (5.9 %)`,`Ja`],a:0,e:`1’485 / 25’000.`},
{q:`Wann legst du den Drawdown-Stufenplan fest?`,o:[`Vorher, schriftlich`,`Wenn der Drawdown eintritt`,`Nach dem ersten Gewinn`],a:0,e:`Im Drawdown entscheidet man schlecht.`}],
gen:['netdelta','kelly','drawdown'],
task:`<ol><li>Schreibe deine Risiko-Regeln für alle vier Ebenen (Trade, Woche/Monat, Portfolio, Konto) in das Playbook (Tag 24) bzw. in die Werkzeuge.</li><li>Gib im Stresstest deine aktuellen oder geplanten Paper-Positionen ein. Liegt der schlechteste Fall unter 5 %?</li><li>Blende im IBKR-Paper-Konto die Greeks im Portfolio ein und vergleiche mit dem Stresstest.</li></ol>`,
fix:{t:`Kurz nachgeschult: Netto-Delta × Kurs × 1 % × FX = CHF je 1 %. Theta/Vega × M × n × FX. Kelly = p − (1−p)/b, davon höchstens ein Viertel. Drawdown-Stufen vorher festlegen.`,q:`Netto-Delta 50, Kurs 600, FX 0.80. CHF je 1 %?`,a:`50 × 600 × 1 % × 0.80 = <b>CHF 240</b>.`},
sum:[`Risiko auf vier Ebenen: Trade, Woche/Monat, Portfolio, Konto.`,`Portfolio-Greeks in CHF zeigen Exposure, Miete (Theta) und IV-Risiko.`,`Stresstest vor jedem neuen Trade: schlechtester Fall ≤ 5 % des Kontos.`,`Drawdown-Stufenplan vorher festlegen.`,`Kelly nur als Obergrenze, höchstens ein Viertel.`,`Gegen Sprünge hilft nur die Positionsgrösse.`],
cards:[['Netto-Delta (Anteile)','Σ Delta × Multiplikator × Kontrakte.'],['CHF je 1 %','Netto-Delta × Kurs × 1 % × USD/CHF.'],['Kelly-Anteil','f = p − (1 − p) ÷ b; höchstens ¼ davon nutzen.'],['Drawdown-Stufenplan','−5 %: Risiko halbieren; −10 %: Pause + Review; −15 %: zurück ins Paper-Trading.'],['Stresstest-Grenze','Schlechtester Fall aller Positionen ≤ 5 % des Kontos.']]};

K.L[23]={t:'Journaling und Review: aus Trades lernen',ph:'System',dur:'2.5 Std.',
goal:`Du führst ein Journal, das Entscheidungen statt nur Ergebnisse festhält (Setup, Fehler, Emotion, Screenshots), wertest es täglich, wöchentlich und monatlich aus, misst Fehlerkosten und die Qualität einzelner Setups und schätzt ein, wie belastbar deine Zahlen bei kleiner Stichprobe sind.`,
plan:[['20 Min.','Warum ein Journal'],['25 Min.','Was du erfasst'],['20 Min.','Tags: Setup, Fehler, Emotion'],['20 Min.','MAE und MFE'],['25 Min.','Review-Rhythmus und Kennzahlen'],['20 Min.','Journal-Review interaktiv'],['20 Min.','Quiz']],
rev:[{q:`Was ist ein R-Vielfaches?`,a:`Ergebnis ÷ geplantes Risiko.`},{q:`Drawdown −5 % vom Hoch: Massnahme?`,a:`Risiko je Trade halbieren.`}],
sec:[
{h:'Warum ein Journal',b:`<p>Ohne Journal erinnerst du dich an die spektakulären Trades und vergisst die vielen kleinen Fehler. Das Journal ersetzt Gefühl durch Daten. Es beantwortet drei Fragen: <b>Funktioniert meine Strategie? Setze ich sie richtig um? Welche Fehler kosten mich am meisten?</b></p>
<p>Wichtig: Bewerte <b>Entscheidungen</b>, nicht nur Ergebnisse. Ein regelkonformer Verlust ist ein guter Trade, ein Regelbruch mit Gewinn ein schlechter.</p>`},
{h:'Was du erfasst',b:`${T(['Zeitpunkt','Inhalt'],[['Vor dem Trade','Plan-Vorlage (Tag 13), Setup-Typ, Konfluenz-Score, Screenshot des Charts mit Marken, geplantes Risiko (1 R), Emotion'],['Während','Abweichungen vom Plan mit Grund, Anpassungen (z. B. Teilverkauf), Zeitpunkt'],['Nach dem Trade','Ausstieg und Grund (Ziel, Stopp, Zeitstopp, Regelbruch), Ergebnis in CHF und R, Screenshot danach, MAE/MFE, Fehler-Tag, Lehre in einem Satz']],1)}
<p>Auch <b>«kein Trade»</b>-Entscheidungen gehören hinein: Sie zeigen, ob dein Filter funktioniert.</p>`},
{h:'Tags',b:`<ul><li><b>Setup-Tag</b>: Welches Setup aus deinem Playbook (z. B. «Ende Welle 2/4», «Ausbruch mit Retest», «Put nach CHoCH»)? So erkennst du, welche Setups tragen.</li><li><b>Fehler-Tag</b>: ohne Plan, FOMO, Stopp verschoben, zu früh raus, zu gross, Ereignis ignoriert, Revenge-Trade. So misst du die <b>Fehlerkosten</b>.</li><li><b>Emotion beim Einstieg</b>: ruhig, unsicher, ängstlich, gierig, frustriert. Muster zeigen sich oft erst nach 30 und mehr Trades.</li></ul>
<p>Das <a href="#journal">Journal</a> hat diese Felder und eine automatische Auswertung.</p>`},
{h:'MAE und MFE',b:`<p><b>MAE</b> (maximum adverse excursion): der grösste Buchverlust während des Trades. <b>MFE</b> (maximum favorable excursion): der grösste Buchgewinn. Beide in R notieren, am einfachsten über die Bewegung des Basiswerts.</p>
<ul><li>Laufen deine Gewinner fast nie mehr als 0.5 R gegen dich, kann eine engere Invalidation geprüft werden.</li><li>Erreichen viele Verlierer vorher +1 R MFE, fehlt eine Regel zur Gewinnsicherung (Teilverkauf, Stopp nachziehen).</li><li>Schlüsse erst nach 30 und mehr Trades ziehen.</li></ul>`},
{h:'Review-Rhythmus',b:`${T(['Rhythmus','Dauer','Inhalt'],[['Täglich','5 Min.','Offene Positionen gegen Plan; Journal nachführen'],['Wöchentlich','30 Min.','Alle Trades der Woche: Plan eingehalten? Fehler-Tags? Ein Lernpunkt für nächste Woche'],['Monatlich','1–2 Std.','Kennzahlen je Setup, Fehlerkosten, Kapitalkurve, Drawdown; Regeln nur hier ändern, eine Änderung auf einmal']],1)}
<div class="formula">Erwartungswert = Σ R ÷ Anzahl Trades · Fehlerkosten = Σ R der Fehler-Trades minus dem, was nach Plan zu erwarten war</div>`},
{h:'Wie belastbar sind die Zahlen?',b:`<div class="formula">Unsicherheit der Trefferquote (95 %) ≈ ± 1.96 × √(p × (1 − p) ÷ n)</div>
<p>Trefferquote 40 % aus 20 Trades: √(0.4 × 0.6 ÷ 20) = 0.110 → ± <b>21.5 Prozentpunkte</b>. Die wahre Trefferquote könnte also irgendwo zwischen etwa 18 % und 62 % liegen. Mit 100 Trades: ± 9.6 Punkte. Darum: Prozess (Planeinhaltung, Fehler) früh bewerten, Strategie-Qualität erst spät.</p>`}],
ex:[{h:'Review von 20 Trades (Beispieldaten)',b:`${T(['Setup','#Trades','#Treffer','#Summe R','#Ø R'],[['Ende Welle 2/4','8','4','+4.7','+0.59'],['Ausbruch mit Retest','7','2','−2.6','−0.37'],['Put nach CHoCH','5','2','+1.4','+0.28'],['Total','20','8 (40 %)','+3.5','+0.18']])}
<p>Erste Hypothese: Das Ausbruch-Setup kostet Geld. Aber: 7 Trades sind sehr wenig. Schau zuerst auf die Fehler.</p>`},
{h:'Fehlerkosten',b:`${T(['Fehler-Tag','#Trades','#Summe R','Kommentar'],[['FOMO / zu früh eingestiegen','2','−2.0','beide im Ausbruch-Setup'],['Stopp verschoben','2','−2.6','geplant wären max. −2.0 gewesen: 0.6 R zusätzlich verloren'],['zu früh ausgestiegen','2','+2.0','Ziel nicht abgewartet, MFE war höher']])}
<p>Ohne die 6 Fehler-Trades: 14 Trades mit +6.1 R = <b>+0.44 R je Trade</b> statt +0.18 R. Zwei der vier Ausbruch-Verluste waren FOMO, also kein Problem des Setups, sondern der Umsetzung. Massnahme für den nächsten Monat: Ausbruch nur mit Schlusskurs-Bestätigung und RVOL ≥ 1.5, sonst kein Trade. Eine Änderung, neue Stichprobe.</p>`},
{h:'MAE/MFE-Lesart',b:`<p>Von 8 Gewinnern liefen 7 nie mehr als 0.4 R gegen dich (MAE). 4 von 12 Verlierern hatten vorher +1 R oder mehr (MFE). Hypothese: Eine Regel «bei +1 R die Hälfte verkaufen» könnte Verlierer verkleinern. Prüfen im Backtest (Tag 25), nicht sofort umsetzen.</p>`}],
viz:'jrev',
mist:[`<b>Nur Gewinne oder nur Zahlen notieren.</b> Ohne Gründe und Tags lernst du nichts.`,`<b>Nach 5 Trades das Setup wechseln.</b>`,`<b>Mehrere Regeln gleichzeitig ändern.</b> Dann weisst du nicht, was gewirkt hat.`,`<b>Journal erst nachträglich aus der Erinnerung ausfüllen.</b>`],
ibkr:`<p>IBKR liefert Ausführungsdaten (Trades, Preise, Gebühren) in den Kontoauszügen und in «Trade Confirmations»; daraus kannst du Einstieg, Ausstieg und Gebühren übernehmen. Begründungen, Tags und Screenshots musst du selbst festhalten. Exportiere dein Kurs-Journal regelmässig («Als Text kopieren») und speichere es ausserhalb des Browsers.</p>`,
hkcm:`<p>Notiere zu jedem Trade das Datum der HKCM-Analyse und ob du dem Primär- oder dem Alternativszenario gefolgt bist. Nach 30 Trades kannst du auswerten, wie gut deine Umsetzung der Analysen funktioniert hat, getrennt von der Analysequalität selbst.</p>`,
ux:[{q:`Trefferquote 50 % aus 30 Trades. 95-%-Unsicherheit?`,a:`√(0.25 / 30) = 0.0913 → <b>± 17.9 Punkte</b>.`},{q:`3 Trades mit Fehler-Tag «zu gross», Summe −4.5 R. Nach Plan wären es je −1 R gewesen. Fehlerkosten?`,a:`−4.5 − (−3.0) = <b>−1.5 R</b>.`},{q:`Ein Trade: Plan eingehalten, Verlust −1 R. Ein anderer: Stopp verschoben, Gewinn +0.5 R. Welcher war besser?`,a:`Der erste: regelkonform. Der zweite belohnt einen Regelbruch und verstärkt eine schlechte Gewohnheit.`}],
qz:[{q:`Trefferquote 40 % aus 20 Trades. 95-%-Unsicherheit in Prozentpunkten (auf 0.1)?`,n:21.5,tol:.15,e:`1.96 × √(0.24 / 20).`},
{q:`20 Trades, Summe +3.5 R. Erwartungswert je Trade in R (auf 0.01)?`,n:.18,tol:.006,e:`3.5 / 20 = 0.175.`},
{q:`Was bewertest du im Journal zuerst?`,o:[`Planeinhaltung und Fehler`,`Den grössten Gewinn`,`Die Trefferquote nach 5 Trades`],a:0,e:`Prozess vor Ergebnis.`},
{q:`Was ist MAE?`,o:[`Grösster Buchverlust während des Trades`,`Grösster Buchgewinn`,`Durchschnittlicher Gewinn`],a:0,e:`Maximum adverse excursion.`},
{q:`Viele Verlierer hatten vorher +1 R Buchgewinn. Was fehlt vermutlich?`,o:[`Eine Regel zur Gewinnsicherung`,`Ein engerer Einstieg`,`Mehr Kontrakte`],a:0,e:`MFE-Auswertung.`},
{q:`Stopp verschoben: Summe −2.6 R statt geplanter −2.0 R. Fehlerkosten in R (auf 0.1)?`,n:-.6,tol:.06,e:`−2.6 − (−2.0).`},
{q:`Wie oft solltest du Regeln ändern?`,o:[`Im Monats-Review, eine Änderung auf einmal`,`Nach jedem Verlust`,`Nie`],a:0,e:`Sonst ist nichts messbar.`},
{q:`Gehören «kein Trade»-Entscheidungen ins Journal?`,o:[`Ja`,`Nein`],a:0,e:`Sie zeigen, ob dein Filter funktioniert.`},
{q:`7 Trades eines Setups mit −2.6 R. Richtige Schlussfolgerung?`,o:[`Zu wenig Daten; zuerst Fehler-Tags prüfen`,`Setup sofort streichen`,`Setup verdoppeln`],a:0,e:`Kleine Stichprobe.`},
{q:`Ohne Fehler-Trades: 14 Trades mit +6.1 R. Erwartungswert je Trade (auf 0.01)?`,n:.44,tol:.006,e:`6.1 / 14 = 0.436.`}],
gen:['sewin','erw'],
task:`<ol><li>Übertrage deine bisherigen Simulator-Runden ins Journal und ergänze Setup-, Fehler- und Emotions-Tag.</li><li>Lege einen festen Termin für das Wochen-Review (30 Min.) und das Monats-Review (1–2 Std.) in deinen Kalender.</li><li>Lege einen Ordner für Screenshots an (vorher/nachher, Dateiname = Datum + Basiswert).</li></ol>`,
fix:{t:`Kurz nachgeschult: Entscheidungen bewerten, nicht nur Ergebnisse. Tags für Setup, Fehler, Emotion. Unsicherheit ± 1.96 × √(p(1−p)/n). Regeln nur im Monats-Review ändern.`,q:`p = 0.5, n = 100. Unsicherheit?`,a:`1.96 × 0.05 = <b>± 9.8 Punkte</b>.`},
sum:[`Das Journal hält Entscheidungen, Gründe und Fehler fest, nicht nur G/V.`,`Setup-, Fehler- und Emotions-Tags machen Muster messbar.`,`Fehlerkosten zeigen, was schlechte Umsetzung kostet.`,`MAE/MFE helfen, Stopps und Gewinnsicherung zu kalibrieren.`,`Review täglich, wöchentlich, monatlich; Regeln nur monatlich, eine auf einmal.`,`Kleine Stichproben sind sehr unsicher.`],
cards:[['Fehlerkosten','Ergebnis der Fehler-Trades minus dem, was nach Plan zu erwarten war.'],['MAE','Grösster Buchverlust während eines Trades (in R).'],['MFE','Grösster Buchgewinn während eines Trades (in R).'],['Unsicherheit Trefferquote','± 1.96 × √(p(1 − p) ÷ n).'],['Review-Rhythmus','Täglich 5 Min., wöchentlich 30 Min., monatlich 1–2 Std.']]};

K.L[24]={t:'Strategie entwickeln I: vom Setup zum Playbook',ph:'System',dur:'3 Std.',
goal:`Du formulierst eine Strategie als vollständiges, messbares Regelwerk (Markt, Regime-Filter, Setup, Trigger, Kontraktwahl, Grösse, Ausstieg, Management), begründest ihren möglichen Vorteil (Edge-Hypothese) und hältst 1 bis 3 Setups in einem persönlichen Playbook fest.`,
plan:[['25 Min.','Bausteine einer Strategie'],['20 Min.','Edge-Hypothese'],['30 Min.','Regeln messbar formulieren'],['30 Min.','Durchgerechnetes Setup'],['40 Min.','Dein Playbook schreiben'],['15 Min.','Quiz']],
rev:[{q:`Fehlerkosten: Was ist das?`,a:`Ergebnis der Fehler-Trades minus dem, was nach Plan zu erwarten war.`},{q:`Wie oft ändert man Regeln?`,a:`Im Monats-Review, eine Änderung auf einmal.`}],
sec:[
{h:'Bausteine einer Strategie',b:`${T(['Baustein','Frage','Beispiel'],[['Markt','Welche Basiswerte, welcher Zeitrahmen?','QQQ und SPY, Tageschart, Haltedauer 1–4 Wochen'],['Regime-Filter','Wann handle ich überhaupt?','Wochenchart HH/HL und Kurs über 200-Tage-Linie, VIX unter 30'],['Setup','Welche Situation suche ich?','Korrektur von 38–62 % im Aufwärtstrend an Konfluenzzone'],['Trigger','Was löst den Einstieg aus?','CHoCH aufwärts im 4-Stunden-Chart oder Hammer mit Schluss über Hoch'],['Instrument','Welche Option genau?','Call, Δ 0.50–0.65, 60–90 Tage, Spread &lt; 5 %, keine Ereignisse in 3 Wochen'],['Grösse','Wie viel?','Verlust bis Invalidation ≤ 1.5 % des Kontos'],['Ausstieg','Wann raus?','Ziel 1 = Fibonacci 1.0, Stopp per Schlusskurs, Zeitstopp 15 Handelstage'],['Management','Was während des Trades?','bei Ziel 1 Hälfte verkaufen, Rest bis Ziel 2 mit Stopp auf Einstieg']],1)}`},
{h:'Edge-Hypothese',b:`<p>Warum sollte deine Strategie überhaupt funktionieren? Formuliere es in einem Satz, z. B.: «In intakten Aufwärtstrends setzen sich Korrekturen an Konfluenzzonen häufiger nach oben fort als nach unten; mit Long Calls und klarer Invalidation entsteht ein Chance/Risiko von mindestens 2.»</p>
<p>Eine Edge-Hypothese ist <b>prüfbar</b>: Sie sagt, unter welchen Bedingungen was häufiger passiert. «Ich folge HKCM» ist keine Edge-Hypothese, sondern eine Quelle. Deine Strategie legt fest, <b>welche</b> HKCM-Situationen du wie handelst.</p>`},
{h:'Regeln messbar formulieren',b:`${T(['Unscharf','Messbar'],[['«starker Trend»','Wochenchart: letzte zwei Hochs und Tiefs steigend, Schluss über SMA 200'],['«gutes Volumen»','RVOL am Trigger-Tag ≥ 1.5'],['«günstige Option»','IV Rank ≤ 50, Spread ≤ 5 % vom Mid'],['«wenn es dreht»','Schluss unter dem letzten HL im Tageschart'],['«nicht zu lange halten»','Zeitstopp nach 15 Handelstagen ohne neues Hoch']],1)}
<p>Test: Würden zwei Personen mit deinem Regelwerk am selben Chart dieselbe Entscheidung treffen? Wenn nicht, ist die Regel zu unscharf. Ein Rest Ermessen (z. B. Elliott-Zählung) ist erlaubt, muss aber benannt sein: «Primärszenario laut HKCM oder eigene Zählung mit Regel-Invalidation».</p>`},
{h:'Weniger ist mehr',b:`<ul><li>1 bis 3 Setups, die du wirklich beherrschst, schlagen 10 halbe.</li><li>Jede zusätzliche Regel verringert die Anzahl Trades und erhöht die Gefahr der Überanpassung (Tag 25).</li><li>Schreibe pro Setup eine Seite: Regeln, zwei Beispiel-Screenshots (ein guter, ein schlechter Fall), typische Fehler.</li></ul>`}],
ex:[{h:'Setup A: Trendfortsetzung nach Welle 2/4',b:`<ol><li><b>Regime</b>: Wochenchart HH/HL, Schluss über SMA 200, VIX &lt; 30.</li><li><b>Setup</b>: Korrektur 38.2–61.8 % (Welle 2) bzw. 23.6–38.2 % (Welle 4) an einer Zone mit mindestens zwei weiteren Faktoren (Unterstützung, POC, aVWAP). Konfluenz-Score ≥ 10.</li><li><b>Trigger</b>: CHoCH aufwärts im 4-Stunden-Chart oder Hammer/Engulfing mit Schluss über dem Musterhoch.</li><li><b>Option</b>: Call Δ 0.50–0.65, 60–90 Tage, Spread &lt; 5 %, keine Notenbank-/Index-Ereignisse in den nächsten 10 Handelstagen ohne Grössenreduktion.</li><li><b>Grösse</b>: geschätzter Verlust bis Invalidation ≤ 1.5 % des Kontos.</li><li><b>Ausstieg</b>: Ziel 1 = Welle 3 bei 1.0 × W1 bzw. Welle 5 = W1; Stopp per Schlusskurs unter Invalidation − 0.5 ATR; Zeitstopp 15 Handelstage.</li><li><b>Management</b>: Bei Ziel 1 die Hälfte verkaufen (bei 2 und mehr Kontrakten), Stopp für den Rest auf Einstiegsniveau des Basiswerts.</li></ol>`},
{h:'Ist das Setup handelbar? Eine Plausibilitätsrechnung',b:`<p>Annahme aus der Erfahrung im Simulator: Trefferquote 40 %, Ø Gewinn 2.2 R, Ø Verlust 0.9 R (Zeitstopps verkleinern Verluste). Erwartungswert = 0.4 × 2.2 − 0.6 × 0.9 = 0.88 − 0.54 = <b>+0.34 R</b>. Mit 2 Setups pro Monat sind das rund 24 Trades im Jahr. Bei 1.5 % Risiko: 24 × 0.34 × 1.5 % ≈ <b>+12 % pro Jahr</b>, vor Steuern und vor unvermeidbaren Schwankungen. Diese Zahl ist eine <b>Hypothese</b>, die Tag 25 prüft, kein Versprechen.</p>`},
{h:'Unscharf oder messbar? Übungsbeispiel',b:`<p>«Ich kaufe Calls, wenn der Markt überverkauft ist und HKCM bullish ist.» → Messbar: «Ich kaufe einen Call, wenn das HKCM-Primärszenario für den Index einen Anstieg erwartet, der Kurs in der genannten Zielzone der Korrektur eine Konfluenz-Zone erreicht, der RSI(14) im Tageschart eine bullishe oder versteckte Divergenz zeigt und ein CHoCH aufwärts im 4-Stunden-Chart erfolgt.»</p>`}],
viz:'pb',
mist:[`<b>Strategie = «ich folge der Analyse».</b> Ohne eigene Regeln für Auswahl, Option und Ausstieg ist das keine Strategie.`,`<b>Unscharfe Regeln</b>, die sich nachträglich passend auslegen lassen.`,`<b>Zu viele Setups</b> und zu viele Filter.`,`<b>Ausstiegsregeln vergessen.</b> Der Ausstieg bestimmt das Ergebnis mindestens so stark wie der Einstieg.`],
ibkr:`<p>Übersetze die Instrument-Regeln in feste Einstellungen: Optionskette mit gespeicherten Spalten (Delta, IV, Spread, OI), Order-Vorlagen (Limit, DAY), Kursalarme für Trigger-Marken und bedingte Orders für Stopps (Modul B). So wird die Umsetzung schneller und gleichförmiger.</p>`,
hkcm:`<p>Lege im Playbook fest, welche HKCM-Situationen zu welchem Setup gehören, z. B. «Ende Welle 2/4 im Primärszenario» → Setup A; «Bruch der Invalidation, Alternativszenario bearish» → Setup C (Put nach CHoCH) erst mit eigenem Trigger. Situationen ohne passendes Setup: kein Trade.</p>`,
ux:[{q:`Mache messbar: «Ich steige aus, wenn der Trade nicht läuft.»`,a:`z. B. «Zeitstopp: Verkauf, wenn der Basiswert nach 10 Handelstagen nicht mindestens 50 % des Weges zu Ziel 1 zurückgelegt hat.»`},{q:`p = 35 %, Ø Gewinn 2.5 R, Ø Verlust 1 R. Erwartungswert?`,a:`0.875 − 0.65 = <b>+0.225 R</b>.`},{q:`20 Trades im Jahr, +0.3 R je Trade, 1 % Risiko. Grobe Jahresrendite?`,a:`20 × 0.3 × 1 % = <b>≈ 6 %</b> (vereinfacht, ohne Zinseszins).`}],
qz:[{q:`Welcher Baustein legt fest, ob du überhaupt handelst?`,o:[`Regime-Filter`,`Trigger`,`Management`],a:0,e:`Marktumfeld.`},
{q:`Welche Regel ist messbar?`,o:[`RVOL am Trigger-Tag ≥ 1.5`,`Gutes Volumen`,`Starker Markt`],a:0,e:`Eindeutig prüfbar.`},
{q:`Was ist eine Edge-Hypothese?`,o:[`Prüfbare Begründung, warum das Setup einen Vorteil hat`,`Ein Gefühl`,`Ein HKCM-Abo`],a:0,e:`Muss prüfbar sein.`},
{q:`p = 40 %, Ø Gewinn 2.2 R, Ø Verlust 0.9 R. Erwartungswert in R (auf 0.01)?`,n:.34,tol:.006,e:`0.88 − 0.54.`},
{q:`24 Trades, +0.34 R, 1.5 % Risiko. Grobe Jahresrendite in % (auf 0.1)?`,n:12.2,tol:.15,e:`24 × 0.34 × 1.5.`},
{q:`Wie viele Setups für den Anfang?`,o:[`1 bis 3`,`10 oder mehr`,`So viele wie möglich`],a:0,e:`Beherrschen statt sammeln.`},
{q:`Test für eine gute Regel?`,o:[`Zwei Personen treffen am selben Chart dieselbe Entscheidung`,`Sie klingt professionell`,`Sie hat viele Bedingungen`],a:0,e:`Eindeutigkeit.`},
{q:`Was gehört zu den Instrument-Regeln?`,o:[`Delta-Bereich, Laufzeit, Spread, Ereignisse`,`Nur der Basiswert`,`Nur die Richtung`],a:0,e:`Optionswahl.`}],
gen:['erw','kelly'],
task:`<ol><li>Schreibe im Playbook (oben oder unter Werkzeuge) mindestens ein vollständiges Setup mit allen acht Bausteinen.</li><li>Formuliere deine Edge-Hypothese in einem Satz.</li><li>Prüfe jede Regel mit dem Zwei-Personen-Test und mache unscharfe Regeln messbar.</li><li>Optional: Schicke Claude dein Playbook im Chat zur Prüfung.</li></ol>`,
fix:{t:`Kurz nachgeschult: Markt, Regime, Setup, Trigger, Instrument, Grösse, Ausstieg, Management. Jede Regel messbar. Edge-Hypothese prüfbar.`,q:`Mache messbar: «Ich kaufe, wenn die Option nicht zu teuer ist.»`,a:`z. B. «IV Rank ≤ 50 und Spread ≤ 5 % vom Mid».`},
sum:[`Eine Strategie besteht aus acht Bausteinen, vom Markt bis zum Management.`,`Die Edge-Hypothese begründet, warum sie funktionieren sollte, und ist prüfbar.`,`Regeln müssen messbar sein: Zwei-Personen-Test.`,`1 bis 3 Setups in einem Playbook, je eine Seite mit Beispielen.`,`Ausstiegsregeln sind so wichtig wie Einstiegsregeln.`],
cards:[['Bausteine einer Strategie','Markt, Regime-Filter, Setup, Trigger, Instrument, Grösse, Ausstieg, Management.'],['Edge-Hypothese','Prüfbare Begründung, warum ein Setup einen Vorteil haben soll.'],['Zwei-Personen-Test','Treffen zwei Personen mit deinen Regeln dieselbe Entscheidung?'],['Playbook','Sammlung deiner 1–3 Setups mit Regeln und Beispielen.']]};

K.L[25]={t:'Strategie entwickeln II: testen, validieren, verbessern',ph:'System',dur:'3 Std.',
goal:`Du testest eine Strategie in Stufen (manueller Backtest, Simulator, Paper-Forward-Test, kleine Echtgeld-Phase), erkennst Überanpassung, Rückschau- und Auswahlfehler, schätzt mit Monte-Carlo realistische Drawdowns, legst Go/No-Go-Kriterien fest und verbesserst die Strategie kontrolliert.`,
plan:[['25 Min.','Vier Teststufen'],['30 Min.','Manueller Backtest mit Optionen'],['25 Min.','Fallen: Überanpassung und Co.'],['30 Min.','Monte-Carlo interaktiv'],['20 Min.','Go/No-Go und Verbesserung'],['20 Min.','Quiz'],['30 Min.','Praxisauftrag: 20 Fälle zurücktesten']],
rev:[{q:`Nenne die acht Bausteine einer Strategie.`,a:`Markt, Regime-Filter, Setup, Trigger, Instrument, Grösse, Ausstieg, Management.`},{q:`Erwartungswert bei p 40 %, +2.2 R, −0.9 R?`,a:`+0.34 R.`}],
sec:[
{h:'Vier Teststufen',b:`${T(['Stufe','Wie','Umfang','Ziel'],[['1. Manueller Backtest','Charts zurückscrollen oder Replay-Funktion, jeden Fall nach Regeln dokumentieren','30–50 Fälle','Hat das Setup überhaupt eine positive Erwartung?'],['2. Simulator','Kurs-Simulator dieses Kurses','10–20 Runden','Umsetzung der Regeln und Optionslogik üben'],['3. Paper-Forward-Test','IBKR-Paper-Konto in Echtzeit','20–30 Trades','Funktioniert es ohne Rückschau, mit echten Spreads?'],['4. Kleine Echtgeld-Phase','25–50 % der Paper-Grösse','20 Trades','Psychologie mit echtem Geld']],1)}`},
{h:'Manueller Backtest mit Optionen',b:`<p>Historische Optionsdaten sind teuer. Praktische Annäherung:</p><ol><li>Fälle am <b>Chart des Basiswerts</b> zurücktesten: Einstieg, Invalidation, Ziel, Zeitstopp, Ergebnis in R auf den Basiswert.</li><li>Für eine Stichprobe von 5–10 Fällen den Optionswert mit dem Greeks-Rechner (Werkzeuge) und einer IV in Anlehnung an den damaligen VIX modellieren: Wie gross waren Ziel- und Stopp-Ergebnis der Option?</li><li>Konservativ rechnen: Spread und Gebühren abziehen (z. B. 0.1 R je Trade), Zeitstopps als Verluste werten.</li><li>Fälle <b>nicht</b> auswählen, sondern alle nehmen, die die Regeln erfüllen (z. B. jede Korrektur in einem Zeitraum).</li></ol>`},
{h:'Die grossen Fallen',b:`${T(['Falle','Was passiert','Gegenmittel'],[['Überanpassung (Overfitting)','Regeln werden so lange verfeinert, bis sie die Vergangenheit perfekt erklären, aber nicht die Zukunft','wenige, einfache Regeln; Test auf neuem Zeitraum'],['Rückschaufehler / Look-ahead','im Backtest Informationen nutzen, die damals noch nicht da waren (z. B. spätere Wellenzählung)','Chart nur bis zum Entscheidungstag zeigen (Replay)'],['Auswahlfehler','nur «schöne» Beispiele testen','alle Fälle eines Zeitraums nehmen'],['Kleine Stichprobe','zufällige Serien wirken wie Erfolg oder Misserfolg','mind. 30 Fälle, Unsicherheit rechnen (Tag 23)'],['Regimewechsel','Strategie funktioniert nur in einem Marktumfeld (z. B. Hausse)','verschiedene Phasen testen, z. B. 2020, 2022, 2024, 2025']],1)}`},
{h:'Monte-Carlo',b:`<p>Die Reihenfolge deiner Trades ist Zufall. Monte-Carlo mischt die Ergebnisse tausendfach und zeigt, welche Drawdowns und Verlustserien bei <b>derselben</b> Strategie realistisch sind. Nutze das, um den Drawdown-Stufenplan (Tag 22) und deine Erwartungen festzulegen: Wenn 5 % der Pfade 30 % Drawdown zeigen, musst du das aushalten können oder kleiner handeln.</p>`},
{h:'Go/No-Go-Kriterien',b:`<ul><li><b>Weiter zur nächsten Stufe</b>, wenn: mindestens 30 Fälle bzw. 20 Forward-Trades, Erwartungswert nach Kosten &gt; 0.15 R, Planeinhaltung ≥ 90 %, maximaler Drawdown innerhalb des Plans.</li><li><b>Stopp und überarbeiten</b>, wenn: Erwartungswert ≤ 0 nach 30 Fällen, Planeinhaltung &lt; 80 %, Drawdown über Stufe 3.</li><li><b>Vor Echtgeld zusätzlich</b>: Steuerfrage geklärt (Modul H), Notfallregeln (Internet, Ferien), Risiko-Regeln schriftlich.</li></ul>`},
{h:'Kontrolliert verbessern',b:`<ol><li>Hypothese aus dem Review (z. B. «Teilverkauf bei +1 R verkleinert Verluste»).</li><li><b>Eine</b> Regel ändern.</li><li>Auf <b>neuen</b> Fällen testen, nicht auf denen, aus denen die Idee stammt.</li><li>Übernehmen nur, wenn die Verbesserung deutlich ist und die Regel einfach bleibt.</li></ol>
<p>Und: Eine Strategie kann aufhören zu funktionieren. Wenn der Erwartungswert über 30 und mehr Trades deutlich unter dem Backtest liegt, ohne dass Fehler-Tags das erklären, zurück auf Stufe 1.</p>`}],
ex:[{h:'Backtest von 40 Fällen',b:`<p>Setup A, 40 Fälle über drei Jahre (Basiswert-Ergebnisse in R): 17 Gewinner mit Ø +2.1 R, 23 Verlierer mit Ø −0.9 R.</p>
<p>Erwartungswert = (17 × 2.1 − 23 × 0.9) ÷ 40 = (35.7 − 20.7) ÷ 40 = <b>+0.375 R</b>. Nach Kosten (−0.1 R je Trade): <b>+0.275 R</b>. Trefferquote 42.5 %, Unsicherheit ± 1.96 × √(0.425 × 0.575 ÷ 40) = <b>± 15.3 Punkte</b>.</p>`},
{h:'Forward-Test enttäuscht',b:`<p>20 Paper-Trades: 7 Gewinner Ø +1.9 R, 13 Verlierer Ø −1.0 R. Erwartungswert = (13.3 − 13.0) ÷ 20 = <b>+0.015 R</b>.</p>
<p>Analyse in dieser Reihenfolge: 1. Planeinhaltung? (hier 75 %: zuerst Umsetzung verbessern). 2. Fehler-Tags? (4 × «ohne vollständigen Plan»). 3. Erst danach: Ist der Backtest zu optimistisch (Rückschau bei der Wellenzählung)? Nicht sofort die Regeln ändern.</p>`},
{h:'Monte-Carlo für den Backtest',b:`<p>Gib im Simulator unten ein: Trefferquote 42.5 %, Gewinn 2.1 R, Verlust 0.9 R (nach Kosten Gewinn 2.0 R, Verlust 1.0 R) und 1.5 % Risiko. Lies den Median- und den 95-%-Drawdown ab und vergleiche mit deinem Stufenplan.</p>`}],
viz:'mc',
mist:[`<b>Nur die besten Beispiele zurücktesten.</b>`,`<b>Im Backtest die spätere Wellenzählung benutzen.</b>`,`<b>Nach einem schlechten Forward-Test sofort die Regeln ändern</b>, statt zuerst die Umsetzung zu prüfen.`,`<b>Eine Regel so lange anpassen, bis die Vergangenheit perfekt aussieht.</b>`,`<b>Den Sprung von Paper zu voller Echtgeld-Grösse</b> ohne Zwischenstufe.`],
ibkr:`<p>Das IBKR-Paper-Konto ist Stufe 3. Beachte: Paper-Ausführungen sind oft optimistischer als echte (Füllungen am Mid). Rechne im Forward-Test zusätzlich konservativ mit Kauf am Ask und Verkauf am Bid. Für Stufe 1 eignen sich Chart-Replay-Funktionen (z. B. in TradingView).</p>`,
hkcm:`<p>Für einen fairen Backtest brauchst du die HKCM-Analyse <b>vom damaligen Tag</b>, nicht die heutige Rückschau. Nutze das Archiv deiner Analysen (falls vorhanden) und teste, wie dein Setup auf Basis der damaligen Primär- und Alternativszenarien abgeschnitten hätte (siehe Praxisauftrag Modul I).</p>`,
ux:[{q:`Backtest: 18 Gewinner Ø +1.8 R, 22 Verlierer Ø −1.0 R. Erwartungswert? Weiter?`,a:`(32.4 − 22) ÷ 40 = <b>+0.26 R</b>; nach −0.1 R Kosten +0.16 R → knapp über 0.15 R: weiter zum Forward-Test, vorsichtig.`},{q:`Du hast eine Regel nach den letzten 15 Trades angepasst und testest sie auf denselben 15 Trades: alles positiv. Problem?`,a:`<b>Überanpassung</b>: Test auf denselben Daten, aus denen die Idee stammt. Auf neuen Fällen testen.`},{q:`Paper-Grösse 2 Kontrakte. Start-Grösse der Echtgeld-Phase?`,a:`25–50 % → <b>1 Kontrakt</b> (oder ein kleineres Produkt wie XSP/Micro).`}],
qz:[{q:`17 Gewinner Ø +2.1 R, 23 Verlierer Ø −0.9 R. Erwartungswert in R (auf 0.001)?`,n:.375,tol:.0011,e:`15 / 40.`},
{q:`Gleiche Werte, Kosten −0.1 R je Trade. Erwartungswert nach Kosten?`,n:.275,tol:.0011,e:`0.375 − 0.1.`},
{q:`Was ist Überanpassung?`,o:[`Regeln passen perfekt zur Vergangenheit, aber nicht zur Zukunft`,`Zu wenige Regeln`,`Zu kleine Positionen`],a:0,e:`Overfitting.`},
{q:`Im Backtest die heutige Wellenzählung für 2022 verwenden. Welcher Fehler?`,o:[`Rückschaufehler / Look-ahead`,`Auswahlfehler`,`Kein Fehler`],a:0,e:`Damals unbekannt.`},
{q:`Forward-Test schwach, Planeinhaltung 75 %. Erster Schritt?`,o:[`Umsetzung verbessern`,`Regeln sofort ändern`,`Strategie verwerfen`],a:0,e:`Prozess vor Strategie.`},
{q:`Mindestanzahl Fälle im manuellen Backtest laut Kurs?`,n:30,tol:.01,e:`30–50.`},
{q:`Worauf testest du eine neue Regel?`,o:[`Auf neuen Fällen`,`Auf den Fällen, aus denen die Idee stammt`,`Gar nicht`],a:0,e:`Sonst Überanpassung.`},
{q:`Wozu dient Monte-Carlo?`,o:[`Realistische Drawdowns und Verlustserien bei derselben Strategie abschätzen`,`Die Trefferquote erhöhen`,`Die Zukunft vorhersagen`],a:0,e:`Reihenfolge ist Zufall.`},
{q:`7 Gewinner Ø +1.9 R, 13 Verlierer Ø −1.0 R. Erwartungswert (auf 0.001)?`,n:.015,tol:.0011,e:`(13.3 − 13) / 20.`},
{q:`Mit welcher Grösse beginnt die Echtgeld-Phase?`,o:[`25–50 % der Paper-Grösse`,`Doppelte Paper-Grösse`,`Volle Grösse`],a:0,e:`Psychologie testen.`}],
gen:['sewin','erw'],
task:`<ol><li>Teste Setup A (oder dein eigenes Setup) an 20 Fällen der letzten zwei Jahre im Tageschart eines Index: alle Fälle, die die Regeln erfüllen, nicht nur schöne.</li><li>Erfasse Einstieg, Invalidation, Ziel, Zeitstopp und Ergebnis in R in einer Tabelle.</li><li>Rechne Erwartungswert, Trefferquote mit Unsicherheit und gib die Werte in den Monte-Carlo-Simulator ein.</li><li>Lege deine Go/No-Go-Kriterien schriftlich fest.</li></ol>`,
fix:{t:`Kurz nachgeschult: Stufen Backtest → Simulator → Paper → kleines Echtgeld. Fallen: Überanpassung, Rückschau, Auswahl, kleine Stichprobe, Regimewechsel. Eine Änderung auf einmal, auf neuen Daten testen.`,q:`10 Gewinner Ø +2 R, 20 Verlierer Ø −1 R. Erwartungswert?`,a:`(20 − 20) / 30 = <b>0 R</b>: No-Go.`},
sum:[`Vier Teststufen, jede mit klarem Umfang und Ziel.`,`Backtest am Basiswert, Optionen an Stichproben modellieren, Kosten konservativ.`,`Überanpassung, Rückschau, Auswahl, kleine Stichprobe und Regimewechsel vermeiden.`,`Monte-Carlo zeigt realistische Drawdowns.`,`Go/No-Go-Kriterien vorher festlegen.`,`Verbesserungen: eine Regel, neue Daten.`],
cards:[['Teststufen','Backtest (30–50) → Simulator → Paper (20–30) → kleines Echtgeld (20).'],['Überanpassung','Regeln erklären die Vergangenheit perfekt, die Zukunft nicht.'],['Look-ahead-Fehler','Im Test Information nutzen, die damals unbekannt war.'],['Go-Kriterien','n ≥ 30, Erwartungswert nach Kosten > 0.15 R, Planeinhaltung ≥ 90 %, Drawdown im Plan.'],['Monte-Carlo','Tausendfache Neuordnung der Trades für realistische Drawdowns.']]};

K.L[26]={t:'Dein Trading-Plan und Abschlussprüfung Kernkurs',ph:'Prüfung',dur:'3.5 Std.',exam:1,examName:'Abschlussprüfung Kernkurs',
goal:`Du fasst alles in einem persönlichen Trading-Plan zusammen (Ziele, Zeitbudget, Märkte, Playbook, Risiko-Regeln, Routine, Review, Go-live- und Skalierungsregeln) und bestehst die Abschlussprüfung über den ganzen Kurs.`,
plan:[['60 Min.','Trading-Plan schreiben'],['75 Min.','Abschlussprüfung'],['30 Min.','Auswertung'],['15 Min.','Fahrplan für die nächsten 3 Monate']],
rev:[{q:`Go-Kriterien für die nächste Teststufe?`,a:`n ≥ 30 bzw. 20 Forward-Trades, Erwartungswert nach Kosten > 0.15 R, Planeinhaltung ≥ 90 %, Drawdown im Plan.`},{q:`Drawdown-Stufenplan?`,a:`−5 % Risiko halbieren, −10 % Pause + Review, −15 % zurück ins Paper-Trading.`}],
sec:[
{h:'Inhalt eines Trading-Plans',b:`${T(['Teil','Inhalt'],[['Ziele','Prozessziele (Planeinhaltung ≥ 90 %, Journal vollständig), nicht Renditeziele'],['Zeitbudget','z. B. Wochenende 1 Std. Analyse, werktags 20 Min. nach US-Schluss'],['Märkte und Produkte','z. B. QQQ, SPY, XSP; Optionen Δ 0.50–0.65, 60–90 Tage'],['Playbook','1–3 Setups mit allen Bausteinen (Tag 24)'],['Risiko-Regeln','alle vier Ebenen und Drawdown-Stufenplan (Tag 22)'],['Routine','Wochen- und Tagesroutine (Modul G), Checkliste vor jedem Trade'],['Review','täglich, wöchentlich, monatlich (Tag 23)'],['Teststufen und Go-live','Kriterien je Stufe (Tag 25)'],['Skalierung','Grösse erst nach weiteren 20 Trades mit Erwartungswert &gt; 0 und Planeinhaltung ≥ 90 % schrittweise erhöhen'],['Administration','Steuerabklärung, Währung, Notfallregeln, Datensicherung des Journals']],1)}`},
{h:'Fahrplan für die nächsten 3 Monate',b:`${T(['Zeitraum','Fokus','Messgrösse'],[['Woche 5','Fundamentalanalyse (Tag 27–31), Makro-Ampel einrichten','Prüfung Fundamentalanalyse ≥ 80 %'],['Woche 6','Module A–K, 10 Simulator-Runden, Playbook fertig','alle Module ≥ 80 %'],['Woche 7–8','manueller Backtest Setup A (30–50 Fälle)','Erwartungswert nach Kosten, Unsicherheit'],['Woche 9–16','Paper-Forward-Test bei IBKR (20–30 Trades)','Planeinhaltung, Erwartungswert, Drawdown'],['danach','Go/No-Go-Entscheid; ggf. kleine Echtgeld-Phase','Kriterien aus Tag 25']],1)}`},
{h:'Vorlage',b:`<p>Die Plan-Vorlage für einzelne Trades findest du unter <a href="#werkzeuge">Werkzeuge</a>, dein Playbook ebenfalls. Schreibe den Trading-Plan als eigenes Dokument und lies ihn vor jeder Handelswoche.</p>`}],
ex:[],ux:[],viz:'mc',gen:['netdelta','kelly','sewin','erw','crv','fibext','vega','be'],
qz:[{d:22,q:`Netto-Delta 60 Anteile, Kurs 520, USD/CHF 0.80. CHF je 1 % (auf 1)?`,n:249.6,tol:.6,e:`60 × 520 × 1 % × 0.80.`},
{d:22,q:`p 45 %, b 1.5. Kelly in % (auf 0.1)?`,n:8.3,tol:.06,e:`0.45 − 0.55 / 1.5.`},
{d:22,q:`Kontohoch CHF 30’000, aktuell CHF 27’000. Massnahme?`,o:[`−10 %: Pause und Review`,`−5 %: nichts`,`Risiko erhöhen`],a:0,e:`Stufe 2.`},
{d:22,q:`Stresstest-Grenze für die Lernphase (schlechtester Fall in % des Kontos)?`,n:5,tol:.01,e:`≤ 5 %.`},
{d:23,q:`Trefferquote 50 % aus 30 Trades. 95-%-Unsicherheit (auf 0.1)?`,n:17.9,tol:.15,e:`1.96 × √(0.25 / 30).`},
{d:23,q:`Ein regelkonformer Verlust von −1 R ist …`,o:[`ein guter Trade`,`ein schlechter Trade`,`ein Fehler`],a:0,e:`Entscheidung zählt.`},
{d:23,q:`3 Fehler-Trades «zu gross» mit −4.5 R statt je −1 R. Fehlerkosten (auf 0.1)?`,n:-1.5,tol:.06,e:`−4.5 − (−3).`},
{d:24,q:`Welcher Baustein gehört NICHT zu einer vollständigen Strategie?`,o:[`Ein Kursversprechen`,`Regime-Filter`,`Ausstiegsregeln`],a:0,e:`Keine Renditeversprechen.`},
{d:24,q:`p 40 %, Ø Gewinn 2.2 R, Ø Verlust 0.9 R. Erwartungswert (auf 0.01)?`,n:.34,tol:.006,e:`0.88 − 0.54.`},
{d:24,q:`Welche Regel besteht den Zwei-Personen-Test?`,o:[`Schluss unter dem letzten HL im Tageschart`,`Wenn der Markt schwach wirkt`,`Wenn es sich richtig anfühlt`],a:0,e:`Eindeutig.`},
{d:25,q:`18 Gewinner Ø +1.8 R, 22 Verlierer Ø −1.0 R. Erwartungswert (auf 0.01)?`,n:.26,tol:.006,e:`(32.4 − 22) / 40.`},
{d:25,q:`Neue Regel auf denselben Daten getestet, aus denen sie stammt. Fehler?`,o:[`Überanpassung`,`Auswahlfehler`,`Keiner`],a:0,e:`Neue Daten nötig.`},
{d:25,q:`Startgrösse Echtgeld bei Paper-Grösse 4 Kontrakte (Obergrenze)?`,n:2,tol:.01,e:`50 % von 4.`},
{d:25,q:`Was zeigt der 95-%-Drawdown im Monte-Carlo?`,o:[`Einen Drawdown, der in 5 % der Pfade übertroffen wird`,`Den sicheren Höchstverlust`,`Den Durchschnittsgewinn`],a:0,e:`Kein Maximum.`},
{d:1,q:`Long Call Strike 100, Prämie 4, Kurs am Verfall 109. G/V je Kontrakt?`,n:500,tol:.5,e:`(9 − 4) × 100.`},
{d:5,q:`Kurs 410, Call 400 kostet 17.30. Zeitwert?`,n:7.3,tol:.01,e:`17.30 − 10.`},
{d:8,q:`Call Δ 0.55, Kurs +4. Preisänderung?`,n:2.2,tol:.01,e:`0.55 × 4.`},
{d:10,q:`Theta −0.12, 10 Tage seitwärts, 2 Kontrakte. Verlust (positiv)?`,n:240,tol:.5,e:`0.12 × 10 × 200.`},
{d:11,q:`Vega 0.20, IV −10 Punkte. Preiswirkung?`,n:-2,tol:.01,e:`0.20 × −10.`},
{d:12,q:`Bid 4.80, Ask 5.00. Spread % (auf 0.1)?`,n:4.1,tol:.06,e:`0.20 / 4.90.`},
{d:13,q:`Index 21’000, Marke 21’840, ETF 500. Marke im ETF?`,n:520,tol:.05,e:`500 × 1.04.`},
{d:15,q:`Erster Schluss unter dem letzten HL im Aufwärtstrend heisst …`,o:[`CHoCH`,`BOS`,`Retest`],a:0,e:`Change of Character.`},
{d:17,q:`Volumen 30 Mio., Ø 20 Mio. RVOL?`,n:1.5,tol:.01,e:`30 / 20.`},
{d:18,q:`W1 80 → 92, W2 85. Ziel W3 bei 1.618 (auf 0.01)?`,n:104.42,tol:.011,e:`85 + 19.416.`},
{d:20,q:`Tiefs bei 0, 30, 58, 90. Nächstes Tief?`,n:120,tol:.01,e:`90 + 30.`},
{d:21,q:`Konfluenz-Score 11, aber Quartalszahlen morgen (Options-Umfeld 0). Trade?`,o:[`Nein`,`Ja`],a:0,e:`0 bei Options-Umfeld.`},
{d:'ma',q:`Budget CHF 500, Verlust je Kontrakt CHF 180. Kontrakte?`,n:2,tol:.01,e:`abrunden 2.78.`},
{d:'md',q:`ITM-ETF-Call am Verfall gehalten. Folge?`,o:[`Automatische Ausübung: Kauf von 100 Anteilen je Kontrakt`,`Nichts`,`Barausgleich`],a:0,e:`Physische Lieferung.`},
{d:'mh',q:`Kapitalgewinne im Privatvermögen (CH) sind grundsätzlich …`,o:[`steuerfrei, ausser bei Gewerbsmässigkeit`,`immer steuerbar`,`verboten`],a:0,e:`KS 36.`},
{d:'mi',q:`Wann lag 2020 der VIX-Schlussrekord im Vergleich zum Kurstief?`,o:[`Etwa eine Woche vorher`,`Am selben Tag`,`Einen Monat später`],a:0,e:`16.03. vs. 23.03.`}],
fix:{t:`Wiederhole die markierten Einheiten. Vervollständige danach deinen Trading-Plan und setze den 3-Monats-Fahrplan auf.`,q:`Schreibe die zehn Teile deines Trading-Plans je in einem Satz.`,a:`Ziele, Zeitbudget, Märkte/Produkte, Playbook, Risiko-Regeln, Routine, Review, Teststufen/Go-live, Skalierung, Administration.`},
task:`<ol><li>Schreibe deinen Trading-Plan mit allen zehn Teilen (eigenes Dokument, z. B. als PDF ausdrucken).</li><li>Trage den 3-Monats-Fahrplan in deinen Kalender ein.</li><li>Optional: Schicke Claude Trading-Plan und Playbook im Chat zur Prüfung.</li></ol>`,
sum:[`Der Trading-Plan bündelt Strategie, Risiko, Routine, Review und Go-live-Regeln.`,`Ziele sind Prozessziele, nicht Renditeziele.`,`Erst Backtest, dann Paper, dann klein mit Echtgeld; skalieren nur nach Kriterien.`,`Risikomanagement und Journal entscheiden über das Überleben, die Strategie über den Ertrag.`,`Du hast jetzt das Werkzeug; die Erfahrung entsteht mit jedem dokumentierten Trade.`]};

/* ---------- Playbook-Vorlage ---------- */
K.playbook=`MEIN PLAYBOOK (Stand: ........)

EDGE-HYPOTHESE (1 Satz)
........................................................

MÄRKTE UND ZEITRAHMEN
Basiswerte: ........  Analyse: Woche/Tag  Timing: 4 Std.
Haltedauer: ........ Wochen

RISIKO-REGELN
Trade: max. .... % des Kontos bis Invalidation, Prämie max. .... %
Woche: max. −.... %   Monat: max. −.... %
Portfolio: max. .... Positionen, Stresstest ≤ 5 %
Drawdown: −5 % → Risiko halbieren | −10 % → Pause + Review | −15 % → zurück ins Paper-Trading
Makro-Ampel (Tag 31): Grün 100 % | Gelb 50–75 % | Rot: Calls nur A-Setups, halbe Grösse

SETUP A: ................................................
1 Regime-Filter: .......................................
2 Setup/Zone:   .......................................
3 Trigger:      .......................................
4 Option:       Call/Put, Delta ....–...., .... bis .... Tage, Spread < .... %, IV Rank < ....
5 Grösse:       .......................................
6 Ausstieg:     Ziel ........  Stopp ........  Zeitstopp ........
7 Management:   .......................................
8 Kein Trade wenn: .....................................
Beispiele (Screenshots): gut ........  schlecht ........

SETUP B: ................................................
(gleiche 8 Punkte)

ROUTINE
Wochenende: ............................................
Täglich:    ............................................

REVIEW
Wöchentlich: ........  Monatlich: ........  Regeländerungen nur monatlich, eine auf einmal

GO/NO-GO
Backtest: n ≥ 30, Erwartungswert nach Kosten > 0.15 R
Paper:    n ≥ 20, Planeinhaltung ≥ 90 %, Drawdown im Plan
Echtgeld: Start mit 25–50 % der Paper-Grösse; Steuern geklärt`;

/* ---------- Glossar, Formeln, Checkliste, Phasen ---------- */
K.G.push(...[['Netto-Delta','Summe der Deltas aller Positionen in Anteilen.'],['Stresstest','Bewertung aller Positionen bei Kurs- und IV-Schocks.'],['Kelly-Kriterium','f = p − (1 − p) ÷ b; theoretisch optimaler Einsatzanteil.'],['Drawdown-Stufenplan','Vorab festgelegte Massnahmen bei bestimmten Kontoverlusten.'],['Risk Navigator','IBKR-Werkzeug für Portfolio-Risiko und Szenarien.'],['Fehlerkosten','Was Regelbrüche gegenüber dem Plan gekostet haben.'],['MAE / MFE','Grösster Buchverlust bzw. -gewinn während eines Trades.'],['Setup-Tag','Kennzeichnung des Playbook-Setups im Journal.'],['Edge','Statistischer Vorteil einer Strategie.'],['Playbook','Sammlung der eigenen Setups mit Regeln und Beispielen.'],['Regime-Filter','Regel, in welchem Marktumfeld eine Strategie gehandelt wird.'],['Backtest','Test einer Strategie an historischen Daten.'],['Forward-Test','Test in Echtzeit, z. B. im Paper-Konto.'],['Überanpassung','Overfitting: Regeln zu stark an vergangene Daten angepasst.'],['Monte-Carlo-Simulation','Zufällige Neuordnung von Ergebnissen, um Streuung und Drawdowns abzuschätzen.'],['Go/No-Go-Kriterien','Vorab festgelegte Bedingungen für den Übergang zur nächsten Teststufe.'],['Trading-Plan','Schriftliches Gesamtdokument: Ziele, Strategie, Risiko, Routine, Review, Skalierung.']]);
K.G.sort((a,b)=>a[0].localeCompare(b[0],'de'));
K.formeln+=`<h3>Trading-System</h3>${T(['Grösse','Formel','Beispiel'],[['Netto-Delta','Σ Δ × M × n','(0.55 + 0.25) × 100 = 80'],['CHF je 1 %','Netto-Delta × Kurs × 1 % × FX','80 × 500 × 1 % × 0.80 = 320'],['Theta-Kosten','Σ Θ × M × n × FX × Tage','0.299 × 80 × 20 = 478'],['Kelly','p − (1 − p) ÷ b','0.40 − 0.60 ÷ 2 = 10 %'],['Unsicherheit Trefferquote','± 1.96 × √(p(1 − p) ÷ n)','p 0.4, n 20 → ± 21.5 Pkt.'],['Erwartungswert (Backtest)','(Σ Gewinne − Σ Verluste) ÷ n','(35.7 − 20.7) ÷ 40 = 0.375 R'],['Fehlerkosten','Σ R Fehler-Trades − geplante R','−2.6 − (−2.0) = −0.6 R'],['Grobe Jahresrendite','Trades × Erwartungswert × Risiko %','24 × 0.34 × 1.5 % ≈ 12 %']],1)}`;
K.check.push(`Stresstest aller offenen Positionen inkl. neuem Trade: schlechtester Fall ≤ 5 % des Kontos`,`Setup gehört zum Playbook; Setup-Tag im Journal vorbereitet`,`Drawdown-Stufe geprüft (Risiko je Trade entsprechend angepasst)`);
K.phases=[{w:'Woche 1',t:'Tag 1–7: Grundlagen',d:'Call und Put, Long und Short, Kontrakt, Moneyness, innerer Wert und Zeitwert, Break-even und G/V, Zwischenprüfung.',c:''},
{w:'Woche 2',t:'Tag 8–14: Greeks und Praxis',d:'Delta, Gamma, Theta, Vega und IV, Optionsketten, HKCM-Analyse in ein Setup übersetzen, Prüfung Optionswissen.',c:'g'},
{w:'Woche 3',t:'Tag 15–21: Chartanalyse',d:'Marktstruktur, Price Action, Volumen, Elliott-Wellen, Zyklen, Konfluenz, Prüfung Chartanalyse.',c:'g'},
{w:'Woche 4',t:'Tag 22–26: Trading-System',d:'Risikomanagement auf Portfolioebene, Journaling und Review, Strategie entwickeln und testen, Trading-Plan, Abschlussprüfung.',c:'m'},
{w:'Woche 5',t:'Module A–J und Simulator',d:'Risiko-Grundlagen, Orders, Produkte, Verfall, Spreads, Journal-Grundlagen, Psychologie, Steuern, historische Fallstudien, Indikatoren. Dazu 10 Simulator-Runden.',c:'m'},
{w:'ab Woche 6',t:'Backtest und Paper-Trading',d:'Backtest deines Setups (30–50 Fälle), dann 20–30 Paper-Trades bei IBKR. Echtgeld erst nach den Go-Kriterien und der Steuerabklärung.',c:'x'}];
}
