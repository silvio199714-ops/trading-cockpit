/* Vertiefung: Optionen (Tag 1–14), Elliott-Wellen (Tag 18–19), Zyklen (Tag 20).
   Ergänzt die bestehenden Lektionen. Alle Zahlen hypothetisch, Black-Scholes mit r = 4 %. */
{
const T=K.T,V=h=>'Vertiefung: '+h;
const add=(d,o)=>{const l=K.L[d];for(const k of ['sec','ex','ux','qz','mist','sum','cards','plan','gen']){if(!o[k])continue;l[k]=(l[k]||[]).concat(o[k])}
  if(o.dur)l.dur=o.dur;if(o.viz)l.viz=o.viz;if(o.goal)l.goal+=' '+o.goal};

/* ================= OPTIONEN ================= */
add(1,{dur:'2.5 Std.',plan:[['25 Min.','Vertiefung: Richtung, Ausmass, Zeit']],
sec:[{h:V('Richtung, Ausmass und Zeit'),b:`<p>Mit einer Aktie musst du nur bei der <b>Richtung</b> recht haben: Steigt sie irgendwann, liegst du irgendwann im Gewinn. Mit einer gekauften Option musst du bei <b>drei</b> Dingen gleichzeitig recht haben:</p>
${T(['Dimension','Frage','Was passiert, wenn du falsch liegst?'],[
['<b>Richtung</b>','Steigt (Call) oder fällt (Put) der Basiswert?','Option verliert schnell an Wert, im Extremfall 100 %.'],
['<b>Ausmass</b>','Bewegt er sich weit genug, um Prämie und Zeitwert zu verdienen?','Richtung stimmt, aber die Bewegung ist zu klein: trotzdem Verlust.'],
['<b>Zeit</b>','Passiert die Bewegung vor dem Verfall, idealerweise bald?','Die Bewegung kommt zu spät: Theta hat den Gewinn aufgefressen.']],1)}
<p>Darum gehören in diesem Kurs Elliott-Wellen (Richtung und Ausmass über Zielzonen) und Zyklen (Zeitfenster) zusammen: Erst wenn alle drei Fragen eine plausible Antwort haben, lohnt sich eine Long-Option.</p>
<div class="box warn">Faustregel zum Üben: Wenn du für einen Trade nur die Richtung begründen kannst, aber kein Kursziel und kein Zeitfenster, ist die Aktie oder ein ETF meist das passendere Instrument.</div>`},
{h:V('Amerikanisch, europäisch, bar oder physisch'),b:`${T(['Merkmal','Typisch bei','Bedeutung für dich'],[
['Amerikanischer Stil (jederzeit ausübbar)','US-Aktien und ETFs (z. B. SPY, QQQ)','Ausüben lohnt sich für Käufer fast nie, verkaufen bringt den Zeitwert mit.'],
['Europäischer Stil (nur am Verfall)','Indexoptionen (SPX, NDX, ODAX)','Du schliesst über den Markt; vorzeitige Zuteilung gibt es nicht.'],
['Physische Lieferung','Aktien- und ETF-Optionen','Bei ITM am Verfall bekommst du 100 Aktien ins Depot (Kapital!).'],
['Barausgleich','Indexoptionen','Nur die Differenz wird in Geld verrechnet.']],1)}
<p>Für Swing-Trades mit kleinem Konto heisst das: <b>immer vor dem Verfall verkaufen</b>, nie in den Verfall laufen lassen. Details folgen an Tag 3.</p>`}],
ex:[{h:'Richtung richtig, trotzdem Verlust',b:`<p>Index-ETF bei 500, Call 500 mit 60 Tagen Laufzeit, IV 18 %: Prämie <b>16.20</b>. Drei Wochen später (40 Tage Rest) steht der ETF bei 505, die IV ist unverändert.</p><p>Der Call ist dann etwa <b>15.85</b> wert (−2 %): Die Richtung stimmte (+1 %), das Ausmass reichte nicht, um 20 Tage Zeitwertverlust auszugleichen. Mit der Aktie wärst du 1 % im Plus.</p>`}],
ux:[{q:`Nenne die drei Dinge, bei denen ein Optionskäufer recht haben muss.`,a:`<b>Richtung, Ausmass und Zeit</b> (die Bewegung muss rechtzeitig kommen).`},{q:`Du hast ein klares Kursziel, aber keine Ahnung, wann es erreicht wird. Welche Konsequenz für die Laufzeit?`,a:`Lange Laufzeit wählen (z. B. 90+ Tage) oder auf die Option verzichten. Kurze Optionen bestrafen fehlendes Timing.`}],
qz:[{q:`Ein Optionskäufer liegt bei der Richtung richtig. Ist ein Gewinn damit sicher?`,o:[`Ja, immer`,`Nein, Ausmass und Zeit müssen auch stimmen`,`Nur bei Puts`],a:1,e:`Ist die Bewegung zu klein oder kommt sie zu spät, frisst der Zeitwertverlust den Gewinn.`},
{q:`Welche Optionen werden typischerweise bar abgerechnet?`,o:[`US-Aktienoptionen`,`Indexoptionen wie SPX`,`ETF-Optionen`],a:1,e:`Indexoptionen: Barausgleich, meist europäischer Stil.`}],
cards:[['Drei Dimensionen','Richtung, Ausmass, Zeit: Alle drei müssen für Long-Optionen stimmen.'],['Barausgleich','Abrechnung nur der Differenz in Geld, typisch bei Indexoptionen.']]});

add(2,{dur:'2.5 Std.',plan:[['25 Min.','Vertiefung: Market Maker und Delta-Hedging']],
sec:[{h:V('Wer steht auf der anderen Seite?'),b:`<p>Wenn du einen Call kaufst, verkauft ihn dir fast immer ein <b>Market Maker</b>. Er wettet nicht gegen dich, sondern verdient am <b>Bid-Ask-Spread</b> und sichert sein Richtungsrisiko sofort ab: Für einen verkauften Call mit Delta 0.40 kauft er etwa 40 Aktien pro Kontrakt (<b>Delta-Hedging</b>).</p>
<p>Folgen für dich:</p><ul><li>Du zahlst bei jedem Ein- und Ausstieg einen Teil des Spreads. Bei illiquiden Optionen kann das 5–10 % der Prämie kosten.</li><li>Der Market Maker ist neutral. Ob du gewinnst, hängt nur von Kurs, Zeit und IV ab, nicht von «der Gegenseite».</li><li>Grosse Absicherungsströme rund um viel gehandelte Strikes können den Kurs kurz vor dem Verfall in deren Nähe «festhalten» (Pinning). Das ist ein Effekt, kein verlässliches Signal.</li></ul>`},
{h:V('Short-Risiken in Zahlen'),b:`${T(['Position','Max. Gewinn','Max. Verlust','Kapitalbedarf'],[
['Long Call','unbegrenzt','Prämie','Prämie'],['Long Put','Strike − Prämie','Prämie','Prämie'],['Short Call (ungedeckt)','Prämie','<b>unbegrenzt</b>','Margin, kann stark steigen'],['Short Put','Prämie','Strike − Prämie','Margin bzw. Strike × 100']],1)}
<p>Ein Short Put auf eine Aktie bei 100 mit Strike 95 bringt z. B. 1.50 Prämie (CHF 150 je Kontrakt), riskiert aber bis zu 93.50 × 100 = <b>CHF 9’350</b>. Das asymmetrische Risiko ist der Grund, warum dieser Kurs nur Long-Optionen verwendet.</p>`}],
qz:[{q:`Wie verdient ein Market Maker hauptsächlich?`,o:[`Er wettet gegen Privatanleger`,`Am Bid-Ask-Spread, mit abgesichertem Delta`,`Mit Ausübungsgebühren`],a:1,e:`Er sichert das Richtungsrisiko ab und verdient am Spread.`},
{q:`Short Put Strike 95, Prämie 1.50, Multiplikator 100. Maximaler Verlust in CHF?`,n:9350,tol:1,e:`(95 − 1.50) × 100.`}],
cards:[['Market Maker','Stellt Kurse, verdient am Spread, sichert Delta ab.'],['Delta-Hedging','Absicherung einer Optionsposition mit Delta × 100 Aktien.']]});

add(4,{dur:'2.5 Std.',plan:[['30 Min.','Vertiefung: Strike nach Szenario wählen']],
sec:[{h:V('Strikewahl mit drei Szenarien'),b:`<p>Welcher Strike «der beste» ist, hängt davon ab, was danach passiert. Darum rechnest du jeden Kandidaten in mindestens drei Szenarien durch. Beispiel: Index-ETF bei 500, Laufzeit 60 Tage, IV 18 %. Nach 20 Tagen (40 Tage Rest):</p>
${T(['Strike','Prämie','Delta','A: Kurs 525, IV 17 %','B: Kurs 500, IV 18 %','C: Kurs 485, IV 20 %'],[
['480 (ITM)','28.69','0.75','47.65 (<b>+66 %</b>)','25.86 (−10 %)','16.58 (−42 %)'],
['500 (ATM)','16.20','0.55','29.85 (<b>+84 %</b>)','12.98 (−20 %)','7.56 (−53 %)'],
['520 (OTM)','7.95','0.34','15.70 (<b>+97 %</b>)','5.24 (−34 %)','2.84 (−64 %)'],
['540 (weit OTM)','3.37','0.18','6.66 (<b>+98 %</b>)','1.67 (−50 %)','0.87 (−74 %)']])}
${K.HYP}
<p>Ablesen:</p><ul><li>Im Gewinnszenario A liegen die OTM-Strikes prozentual nur knapp vor dem ATM-Call, im Seitwärts- und Verlustszenario verlieren sie aber deutlich mehr.</li><li>Der ITM-Call verhält sich am ähnlichsten wie der Basiswert: kleinster Hebel, kleinster Zeitwertverlust.</li><li>Ein weit OTM-Call lohnt sich nur, wenn du eine <b>grosse und schnelle</b> Bewegung erwartest. Sonst ist er ein Lotterielos.</li></ul>
<div class="box ok">Praxisregel für Swing-Trades zum Üben: Strike zwischen ATM und leicht ITM (Delta 0.50–0.70), wenn Ziel und Zeitfenster aus der Analyse kommen. Weiter OTM nur, wenn das Kursziel deutlich über dem Strike + Prämie liegt.</div>`}],
ux:[{q:`Warum verliert der 540er-Call im Seitwärtsszenario prozentual mehr als der 480er?`,a:`Er besteht <b>nur aus Zeitwert</b>; der 480er hat 20 Punkte inneren Wert, der nicht verfällt.`},{q:`Im Szenario A bringt der 520er +97 %, der 500er +84 %. Warum ist der 520er trotzdem nicht automatisch die bessere Wahl?`,a:`Weil er in B und C deutlich mehr verliert. Ohne sicheres Szenario A ist der Erwartungswert oft schlechter.`}],
qz:[{q:`Index-ETF bleibt 20 Tage seitwärts. Welcher Call verliert prozentual am meisten?`,o:[`ITM 480`,`ATM 500`,`Weit OTM 540`],a:2,e:`Reiner Zeitwert verfällt prozentual am stärksten.`},
{q:`Welcher Strike-Bereich (Delta) ist für Swing-Trades mit klarem Ziel und Zeitfenster eine solide Ausgangswahl?`,o:[`0.10–0.20`,`0.50–0.70`,`0.95–1.00`],a:1,e:`ATM bis leicht ITM.`}],
cards:[['Strike-Szenarien','Jeden Strike in Gewinn-, Seitwärts- und Verlustszenario rechnen.']]});

add(5,{dur:'2.5 Std.',plan:[['25 Min.','Vertiefung: Put-Call-Parität']],
sec:[{h:V('Put-Call-Parität'),b:`<p>Call und Put mit gleichem Strike und gleicher Laufzeit hängen über eine einfache Beziehung zusammen (europäischer Stil, ohne Dividenden):</p>
<div class="box"><b>C − P = S − K × e<sup>−r×T</sup></b><br><span class="small">C Call, P Put, S Kurs, K Strike, r Zins, T Laufzeit in Jahren</span></div>
<p>Beispiel: Kurs 500, Strike 500, 60 Tage, r 4 %, IV 18 %. Der Call kostet 16.20, der Put 12.93. Rechte Seite: 500 − 500 × e<sup>−0.04 × 60/365</sup> = 500 − 496.72 = <b>3.28</b>. Linke Seite: 16.20 − 12.93 = <b>3.27</b> (Rundung).</p>
<p>Was du daraus lernst:</p><ul><li>Der <b>Zeitwert</b> von ATM-Call und ATM-Put ist ähnlich gross. Der Call ist nur um die Finanzierungskosten (Zins) teurer, bei Dividendenaktien wird der Abstand kleiner.</li><li>Eine <b>hohe IV</b> verteuert Calls <i>und</i> Puts. Es gibt keinen «billigen Put», wenn die Calls teuer sind.</li><li>Weicht ein Kurs in der Optionskette stark von der Parität ab, ist meistens der Bid-Ask-Spread schuld, nicht eine Gratis-Chance.</li></ul>`}],
ex:[{h:'Put aus dem Call herleiten',b:`<p>Aktie 120, Strike 115, 30 Tage, r 4 %. Der Call kostet 7.10. Wie viel sollte der Put kosten?</p><p>S − K × e<sup>−rT</sup> = 120 − 115 × e<sup>−0.04×30/365</sup> = 120 − 114.62 = 5.38. P = C − 5.38 = 7.10 − 5.38 = <b>1.72</b>.</p>`}],
ux:[{q:`Kurs 200, Strike 200, Laufzeit 90 Tage, r 4 %. Call 9.40. Put gemäss Parität?`,a:`200 × e<sup>−0.04×90/365</sup> = 198.04; S − Ke<sup>−rT</sup> = 1.96; P = 9.40 − 1.96 = <b>7.44</b>.`}],
qz:[{q:`Die IV steigt stark. Was passiert mit ATM-Call und ATM-Put?`,o:[`Call steigt, Put fällt`,`Beide werden teurer`,`Beide werden billiger`],a:1,e:`IV verteuert beide Seiten (Parität).`},
{q:`Kurs 500, Strike 500, 60 Tage, r 4 %. Um wie viel ist der Call teurer als der Put (auf 0.01)?`,n:3.28,tol:.03,e:`500 − 500 × e^(−0.04×60/365) = 3.28.`}],
gen:['parity'],
cards:[['Put-Call-Parität','C − P = S − K × e^(−rT); verbindet Call- und Putpreis.']]});

add(6,{dur:'2.5 Std.',plan:[['25 Min.','Vertiefung: Gewinne sichern und rollen']],
sec:[{h:V('Gewinne mitnehmen, Teilverkauf und Rollen'),b:`<p>Ein Long Call, der schnell im Gewinn ist, wirft drei Fragen auf: alles verkaufen, einen Teil verkaufen oder <b>rollen</b>? Rollen heisst: die Gewinnposition verkaufen und gleichzeitig eine neue, meist höhere oder spätere Option kaufen.</p>
${T(['Variante','Vorgehen','Vorteil','Nachteil'],[
['Ganz schliessen','alles verkaufen','Gewinn ist gesichert, Kopf frei','keine Teilnahme an weiterem Anstieg'],
['Teilverkauf','z. B. die Hälfte bei Ziel 1, Rest mit Stopp','Teil gesichert, Rest läuft','Gebühren, Disziplin nötig'],
['Roll-up','Gewinncall verkaufen, höheren Strike kaufen','Einsatz zurück, Restposition mit kleinerem Risiko','höherer Break-even, wieder voller Zeitwert'],
['Roll-out','auf spätere Laufzeit wechseln','mehr Zeit','kostet zusätzliche Prämie']],1)}
<p>Beispiel Roll-up: Call 500 für 16.20 gekauft. 20 Tage später steht der ETF bei 525, der Call ist 29.85 wert. Du verkaufst ihn und kaufst den Call 525 (40 Tage, Delta 0.54) für 12.94. Netto hast du 29.85 − 12.94 = <b>16.91 herausgenommen</b>, mehr als den ursprünglichen Einsatz. Die neue Position riskiert nur noch Gewinn, nicht mehr dein Startkapital.</p>${K.HYP}
<div class="box warn">Rollen ist kein Mittel, um Verlustpositionen «zu retten». Wer einen Verlust in eine spätere Laufzeit rollt, erhöht nur den Einsatz in einer Idee, die bisher nicht funktioniert hat.</div>`}],
ux:[{q:`Call für 6.00 gekauft, jetzt 14.00 wert. Du verkaufst und kaufst einen höheren Strike für 5.50. Wie viel ist pro Aktie herausgenommen?`,a:`14.00 − 5.50 = <b>8.50</b>, mehr als der Einsatz 6.00.`}],
qz:[{q:`Was ist ein Roll-up bei einem Long Call?`,o:[`Gleicher Strike, spätere Laufzeit`,`Gewinncall verkaufen, höheren Strike kaufen`,`Verlustcall nachkaufen`],a:1,e:`Gewinn teilweise sichern, Position mit höherem Strike weiterführen.`},
{q:`Ist das Rollen einer Verlustposition auf eine spätere Laufzeit eine sinnvolle Rettung?`,o:[`Ja, immer`,`Nein, es erhöht den Einsatz in einer bisher falschen Idee`],a:1,e:`Neuer Trade braucht neue Begründung.`}],
cards:[['Roll-up','Gewinncall verkaufen, höheren Strike kaufen: Einsatz herausnehmen.'],['Teilverkauf','Teil bei Ziel 1 schliessen, Rest mit Stopp laufen lassen.']]});

add(8,{dur:'2.5 Std.',plan:[['25 Min.','Vertiefung: Delta und Wahrscheinlichkeit']],
sec:[{h:V('Delta ist nur eine grobe Wahrscheinlichkeit'),b:`<p>Oft liest man: «Delta 0.30 = 30 % Wahrscheinlichkeit, im Geld zu verfallen.» Das ist eine brauchbare Näherung, aber nicht exakt. Die Black-Scholes-Wahrscheinlichkeit, über dem Strike zu verfallen, ist N(d2), und sie liegt für Calls etwas unter dem Delta. Beispiel: Kurs 500, 60 Tage, IV 18 %:</p>
${T(['Strike','#Delta','#N(d2): ITM am Verfall','#Strike irgendwann berührt (≈ 2 × N(d2))'],[
['480','0.75','0.73','–'],['500','0.55','0.52','–'],['520','0.34','0.31','≈ 0.63'],['540','0.18','0.16','≈ 0.32']])}
${K.HYP}
<ul><li>Die Werte sind <b>risikoneutral</b>, also aus Optionspreisen abgeleitet und keine Prognose. Eine IV von 18 % sagt nur, was der Markt für Schwankung bezahlt.</li><li>Die Chance, dass ein OTM-Strike <b>während</b> der Laufzeit einmal berührt wird, ist etwa doppelt so hoch wie die Chance, dort zu verfallen. Für Swing-Trades zählt oft dieser Wert, weil du vor dem Verfall verkaufst.</li><li>«Im Geld verfallen» heisst noch nicht Gewinn: Der Kurs muss über Strike + Prämie stehen.</li></ul>`},
{h:V('Positionsdelta und Aktienäquivalent'),b:`<p>Für die Risikokontrolle rechnest du das <b>Positionsdelta</b>: Delta × Multiplikator × Anzahl Kontrakte. Drei Calls mit Delta 0.55 auf einen ETF bei 500 entsprechen 0.55 × 100 × 3 = <b>165 Anteilen</b> oder einem Exposure von 165 × 500 = <b>82’500</b>. Dieses Aktienäquivalent solltest du kennen, bevor du einen Trade eröffnest: Ein Kursrückgang von 2 % kostet dich dann rund 1’650, solange Delta etwa gleich bleibt.</p>`}],
ux:[{q:`2 Calls, Delta 0.40, ETF bei 300. Positionsdelta und Exposure?`,a:`0.40 × 100 × 2 = <b>80 Anteile</b>; 80 × 300 = <b>24’000</b>.`},{q:`Call Strike 520, N(d2) = 0.31. Wie gross ist ungefähr die Chance, dass 520 während der Laufzeit einmal erreicht wird?`,a:`≈ 2 × 0.31 = <b>≈ 62 %</b> (Faustregel).`}],
qz:[{q:`Ist Delta 0.34 exakt die Wahrscheinlichkeit, im Geld zu verfallen?`,o:[`Ja`,`Nein, nur eine Näherung (N(d2) ist etwas tiefer)`],a:1,e:`Delta = N(d1), die ITM-Wahrscheinlichkeit ist N(d2).`},
{q:`3 Calls, Delta 0.55, Multiplikator 100. Positionsdelta (Anteile)?`,n:165,tol:.5,e:`0.55 × 100 × 3.`}],
cards:[['N(d2)','Risikoneutrale Wahrscheinlichkeit, über dem Strike zu verfallen (Call).'],['Berührungswahrscheinlichkeit','≈ 2 × Wahrscheinlichkeit, ITM zu verfallen.']]});

add(9,{dur:'2.5 Std.',plan:[['20 Min.','Vertiefung: Gamma über die Laufzeit']],
sec:[{h:V('Gamma über die Laufzeit (ATM-Call)'),b:`<p>Kurs 500, Strike 500, IV 18 %. Wie sich Gamma, Theta und Vega eines ATM-Calls entwickeln, wenn der Verfall näher rückt:</p>
${T(['#Tage','#Prämie','#Gamma','#Theta/Tag','#Vega'],[
['120','23.88','0.0076','−0.11','1.13'],['60','16.20','0.0108','−0.15','0.80'],['30','11.12','0.0154','−0.20','0.57'],['14','7.42','0.0226','−0.28','0.39'],['7','5.16','0.0320','−0.38','0.28'],['1','1.91','0.0847','−0.97','0.10']])}
${K.HYP}
<p>Gamma verzehnfacht sich von 120 auf 1 Tag, Theta wächst im gleichen Mass. Kurze Optionen reagieren also extrem auf Kursbewegungen (Gamma), kosten aber täglich sehr viel Zeitwert (Theta). Vega nimmt dagegen ab: Kurze Optionen reagieren kaum auf IV-Änderungen.</p>
<div class="box">Merksatz: <b>Kurze Laufzeit = Gamma und Theta, lange Laufzeit = Vega.</b> Für Swing-Trades über Tage bis Wochen liegt der vernünftige Kompromiss meist bei 45–90 Tagen.</div>`}],
qz:[{q:`Was passiert mit Gamma eines ATM-Calls, wenn der Verfall näher rückt?`,o:[`sinkt`,`steigt stark`,`bleibt gleich`],a:1,e:`Gamma ist am Strike kurz vor Verfall am höchsten.`},
{q:`Welche Greek wird bei kurzen Laufzeiten am kleinsten?`,o:[`Gamma`,`Theta`,`Vega`],a:2,e:`Vega nimmt mit der Restlaufzeit ab.`}],
cards:[['Laufzeit-Merksatz','Kurz = Gamma und Theta, lang = Vega.']]});

add(10,{dur:'3 Std.',plan:[['25 Min.','Vertiefung: Theta in Prozent und Zeitstopp']],
sec:[{h:V('Theta in Prozent der Prämie'),b:`<p>Theta in Punkten sagt wenig, wichtig ist der <b>Anteil der Prämie</b>, den du pro Tag verlierst. ATM-Call, Kurs 500, IV 18 %:</p>
${T(['#Restlaufzeit','#Prämie','#Theta/Tag','#Verlust in % pro Tag'],[['120 Tage','23.88','−0.11','0.47 %'],['90 Tage','20.30','−0.13','0.62 %'],['60 Tage','16.20','−0.15','0.92 %'],['30 Tage','11.12','−0.20','1.79 %'],['14 Tage','7.42','−0.28','3.76 %'],['7 Tage','5.16','−0.38','7.41 %']])}
${K.HYP}
<p>Ab etwa 30 Tagen Restlaufzeit verdoppelt sich der prozentuale Zeitwertverlust laufend. Darum der <b>Zeitstopp</b>: Ein Swing-Trade wird spätestens geschlossen, wenn noch rund 21–30 Tage Restlaufzeit übrig sind, egal ob im Gewinn oder Verlust, ausser es gibt eine neue, begründete Entscheidung.</p>`},
{h:V('Zeitstopp aus der Analyse ableiten'),b:`<p>Ein guter Zeitstopp kommt nicht aus dem Bauch, sondern aus dem Setup:</p><ol><li><b>Erwartete Dauer</b> der Bewegung (aus Zyklus-Zeitfenster oder Dauer der Welle 1, Tag 18–20), z. B. 15 Handelstage.</li><li><b>Zeitstopp</b> = erwartete Dauer × 1.5, hier 23 Handelstage. Passiert bis dahin nichts, stimmt die Idee nicht.</li><li><b>Laufzeit</b> = Zeitstopp in Kalendertagen + mindestens 21–30 Tage Reserve: 23 × 7/5 ≈ 32 KT + 30 = <b>≥ 62 Tage</b>, also den nächsten Monatsverfall nach 60 Tagen.</li></ol>`}],
ux:[{q:`Option kostet 4.00, Theta −0.12. Verlust in % pro Tag?`,a:`0.12 ÷ 4.00 = <b>3 %</b> pro Tag.`},{q:`Erwartete Dauer 10 Handelstage. Zeitstopp (× 1.5) und Mindestlaufzeit (+ 30 KT Reserve)?`,a:`15 Handelstage ≈ 21 KT; + 30 = <b>≥ 51 Kalendertage</b>.`}],
qz:[{q:`ATM-Call 60 Tage kostet 16.20, Theta −0.149. Verlust in % pro Tag (auf 0.01)?`,n:.92,tol:.02,e:`0.149 ÷ 16.20 × 100.`},
{q:`Wie leitest du einen Zeitstopp sinnvoll ab?`,o:[`Immer 5 Tage`,`Aus der erwarteten Dauer der Bewegung × Sicherheitsfaktor`,`Gar nicht, Optionen laufen bis Verfall`],a:1,e:`Erwartete Dauer aus Zyklus/Welle, × 1.5.`}],
gen:['laufzeit'],
cards:[['Theta in %','Theta ÷ Prämie: Ab 30 Tagen Restlaufzeit steigt der Anteil stark.'],['Zeitstopp','Erwartete Dauer × 1.5; dann schliessen, wenn die Bewegung ausbleibt.']]});

add(11,{dur:'3.5 Std.',plan:[['30 Min.','Vertiefung: Skew, Laufzeitstruktur, IV-Falle']],
sec:[{h:V('Volatilitäts-Skew'),b:`<p>Die IV ist nicht für alle Strikes gleich. Bei Aktienindizes sind <b>Puts mit tiefem Strike teurer</b> (höhere IV) als Calls mit hohem Strike, weil Absicherer Crash-Schutz kaufen. Das nennt man <b>Skew</b>. Hypothetisches Beispiel, Index-ETF bei 500, 60 Tage:</p>
${T(['Strike','#IV','Bemerkung'],[['450 Put','24 %','10 % OTM, gesucht als Absicherung'],['475 Put','21 %',''],['500 ATM','18 %','Referenz'],['525 Call','16 %',''],['550 Call','15 %','10 % OTM, wenig Nachfrage']])}
<p>Mit der Skew-IV kostet der 450er-Put <b>2.85</b>, mit der ATM-IV wären es nur 0.94. Der 550er-Call kostet mit 15 % <b>1.02</b> statt 2.07. Für dich heisst das:</p><ul><li><b>OTM-Puts auf Indizes sind relativ teuer.</b> Für Index-Puts eher ATM oder leicht ITM wählen.</li><li><b>OTM-Calls auf Indizes sind relativ günstig</b>, aber die Märkte steigen meist langsam. Der günstige Preis spiegelt das.</li><li>Bei Einzelaktien, Rohstoffen und manchmal Gold kann der Skew flacher oder sogar umgekehrt sein (Calls teurer).</li></ul>${K.HYP}`},
{h:V('Laufzeitstruktur der IV'),b:`<p>Auch über die Laufzeiten ist die IV verschieden:</p>${T(['Lage','30 Tage','60 Tage','120 Tage','Bedeutung'],[
['Normal (Contango)','16 %','17 %','19 %','ruhiger Markt, lange Optionen leicht teurer'],
['Stress (invertiert)','32 %','29 %','26 %','Panik: kurze Optionen sehr teuer']],1)}
<p>In einer invertierten Struktur kaufst du kurze Puts zur Spitzen-IV. Beruhigt sich der Markt, fällt die kurze IV am schnellsten. Das führt zur häufigsten Falle bei Puts:</p>`},
{h:V('Die Spät-Put-Falle'),b:`<p>Ein Index fällt bereits deutlich, du kaufst «endlich» Puts. Rechenbeispiel (hypothetisch): Index 4’800, IV schon auf 26 % gestiegen, Put 4’700 mit 45 Tagen für <b>117.89</b>. 20 Tage später fällt der Index weiter auf 4’750, aber die Panik legt sich, IV 22 %. Der Put ist nur noch <b>79.83</b> wert: <b>−32 %</b>, obwohl du bei der Richtung recht hattest.</p>
<p>Vergleich: Wer den Put 4’900 vor dem Rückgang bei Index 5’000 und IV 20 % für <b>85.02</b> gekauft hatte, hält bei 4’750 und IV 26 % nach 20 Tagen einen Wert von <b>210.25</b>. Timing und IV-Niveau entscheiden bei Puts oft mehr als die Richtung.</p>
<div class="box warn">Regel zum Üben: Puts möglichst am <b>Beginn</b> einer Abwärtswelle kaufen (nach bestätigtem Wellenende, Tag 19), nicht nach einem starken Einbruch mit stark erhöhter IV.</div>`}],
ux:[{q:`Warum ist ein 10 % OTM-Indexput oft «teurer» als ein gleich weit entfernter OTM-Call?`,a:`Wegen des <b>Skews</b>: Absicherer kaufen Puts, deren IV liegt höher.`},{q:`Laufzeitstruktur 30 T 32 %, 120 T 26 %. Normal oder invertiert? Was bedeutet das?`,a:`<b>Invertiert</b>: Stress, kurze Optionen sind sehr teuer.`}],
qz:[{q:`Was beschreibt der Skew?`,o:[`Unterschiedliche IV je Strike`,`Unterschiedliche Kontraktgrössen`,`Bid-Ask-Spread`],a:0,e:`IV je Strike; bei Indizes sind tiefe Strikes teurer.`},
{q:`Index stürzt bereits, IV stark erhöht. Wichtigstes Risiko beim Kauf eines Puts jetzt?`,o:[`IV-Rückgang trotz weiter fallendem Kurs`,`Zu viel Gamma`,`Dividenden`],a:0,e:`Spät-Put-Falle: Vega-Verlust.`},
{q:`Normale Laufzeitstruktur (Contango) heisst …`,o:[`kurze IV höher als lange`,`lange IV höher als kurze`,`alle gleich`],a:1,e:`Ruhiger Markt.`}],
cards:[['Skew','Unterschiedliche IV je Strike; Index-Puts mit tiefem Strike teurer.'],['Laufzeitstruktur','IV je Laufzeit; Contango normal, invertiert = Stress.'],['Spät-Put-Falle','Put nach Einbruch mit hoher IV kaufen: IV-Rückgang kostet trotz richtiger Richtung.']]});

add(12,{dur:'3 Std.',plan:[['20 Min.','Vertiefung: Open Interest und Ausführung']],
sec:[{h:V('Volumen, Open Interest und Ausführung'),b:`${T(['Kennzahl','Bedeutung','Richtwert zum Üben'],[
['Volumen','Heute gehandelte Kontrakte','möglichst > 100 bei Aktienoptionen'],
['Open Interest (OI)','Offene Kontrakte insgesamt','> 500, bei ETFs/Indizes meist viel mehr'],
['Spread in % der Mitte','(Ask − Bid) ÷ Mitte','< 5 %, besser < 2 %']],1)}
<p><b>Ausführung in drei Schritten:</b> 1. Limit auf die Mitte (Mid) setzen. 2. Nach 1–2 Minuten ohne Ausführung um 1–2 Ticks Richtung Ask verschieben. 3. Nie Market-Orders bei Optionen, besonders nicht in den ersten 15 Minuten nach Handelseröffnung, wenn die Spreads am breitesten sind.</p>
<p>Beispiel: Bid 4.80, Ask 5.20, Mitte 5.00, Spread 8 %. Wer mit Market kauft und später mit Market verkauft, zahlt pro Runde 0.40 = 8 % der Prämie. Bei 20 Trades im Jahr wird daraus ein grosser Kostenblock.</p>`}],
qz:[{q:`Bid 4.80, Ask 5.20. Spread in % der Mitte (auf 0.1)?`,n:8,tol:.1,e:`0.40 ÷ 5.00 = 8 %.`},{q:`Wann sind Options-Spreads typischerweise am breitesten?`,o:[`Kurz nach Handelseröffnung`,`Mitten im Handelstag`,`Immer gleich`],a:0,e:`Market Maker stellen erst engere Kurse, wenn sich der Basiswert beruhigt hat.`}],
cards:[['Open Interest','Anzahl offener Kontrakte; Mass für Liquidität.']]});

add(13,{dur:'3.5 Std.',plan:[['30 Min.','Vertiefung: Strike-Laufzeit-Matrix']],
sec:[{h:V('Strike-Laufzeit-Matrix aus Zielzone und Zeitfenster'),b:`<p>Aus der Elliott-Analyse kommt ein <b>Kursziel</b> (z. B. 525–535), aus der Zyklusanalyse ein <b>Zeitfenster</b> (z. B. in 4–6 Wochen). Damit kannst du Kandidaten vor dem Trade vergleichen. Index-ETF bei 500, IV 17 %. Annahme Gewinnszenario: 530 nach 35 Kalendertagen, IV 16 %. Annahme Seitwärtsszenario: 500 nach 35 Tagen.</p>
${T(['Laufzeit','Strike','#Prämie','#Delta','#Ziel 530 erreicht','#Seitwärts'],[
['45 T','500','13.15','0.54','30.61 (+133 %)','5.89 (−55 %)'],['45 T','520','5.34','0.29','12.36 (+131 %)','0.58 (−89 %)'],
['60 T','500','15.40','0.55','32.06 (+108 %)','9.56 (−38 %)'],['60 T','510','10.76','0.44','23.26 (+116 %)','5.30 (−51 %)'],
['90 T','500','19.32','0.56','35.49 (+84 %)','14.68 (−24 %)'],['90 T','520','10.66','0.38','20.57 (+93 %)','6.60 (−38 %)']])}
${K.HYP}
<p>Ablesen: Die 45-Tage-Optionen bringen im Gewinnfall am meisten, verlieren aber seitwärts über die Hälfte, weil 35 Tage fast die ganze Laufzeit sind. Die 90-Tage-Optionen verdienen weniger, verzeihen aber ein späteres Eintreffen. Wenn das Zeitfenster unsicher ist (und das ist es fast immer), ist <b>60–90 Tage, ATM</b> die robustere Wahl.</p>
<div class="box ok">Regel zum Üben: <b>Verfall ≥ Ende des Zeitfensters + 30 Kalendertage.</b> Ein Zeitfenster bis in 6 Wochen (42 KT) heisst also mindestens 72 Tage Laufzeit.</div>`}],
ux:[{q:`Zeitfenster für das Ziel: in 20–35 Handelstagen. Welche Laufzeit mindestens?`,a:`35 × 7/5 = 49 KT; + 30 = <b>≥ 79 Kalendertage</b>, also den nächsten Monatsverfall danach (z. B. 90 Tage).`}],
qz:[{q:`Warum verliert der 45-Tage-ATM-Call im Seitwärtsszenario nach 35 Tagen 55 %?`,o:[`Wegen Gamma`,`Weil fast die ganze Laufzeit verbraucht ist (Theta)`,`Wegen des Skews`],a:1,e:`Nur noch 10 Tage Rest, Zeitwert grösstenteils verfallen.`},
{q:`Zeitfenster endet in 42 Kalendertagen. Mindestlaufzeit nach der Kursregel?`,n:72,tol:.5,e:`42 + 30.`}],
cards:[['Laufzeitregel','Verfall ≥ Ende des Zeitfensters + 30 Kalendertage.'],['Strike-Laufzeit-Matrix','Kandidaten im Gewinn- und Seitwärtsszenario vergleichen, bevor du kaufst.']]});

add(14,{qz:[{q:`Index-ETF 500, Call 520 kostet 7.95 (60 T). Nach 20 Tagen 500, IV gleich: Wert 5.24. Verlust in %?`,n:-34,tol:1,d:4,e:`5.24 ÷ 7.95 − 1 ≈ −34 %.`},
{q:`Was verteuert Call und Put mit gleichem Strike gleichzeitig?`,o:[`Höhere IV`,`Steigender Kurs`,`Sinkender Zins`],a:0,d:5,e:`Put-Call-Parität: IV wirkt auf beide.`},
{q:`Option kostet 5.16, Theta −0.38. Täglicher Verlust in % (auf 0.1)?`,n:7.4,tol:.1,d:10,e:`0.38 ÷ 5.16.`},
{q:`Welche Put-Situation ist die typische Falle?`,o:[`Put vor dem Rückgang mit normaler IV`,`Put nach einem Einbruch mit stark erhöhter IV`,`Put mit 90 Tagen Laufzeit`],a:1,d:11,e:`Spät-Put-Falle: IV-Rückgang.`}]});

/* ================= ELLIOTT I ================= */
add(18,{dur:'4 Std.',plan:[['30 Min.','Vertiefung: Wellencharakter, Extension, Diagonalen'],['20 Min.','Vertiefung: Kanäle und Fibonacci-Zeit'],['20 Min.','Vertiefung: vollständige Zählung']],
sec:[{h:V('Der Charakter jeder Welle'),b:`<p>Neben Regeln und Fibonacci hilft der <b>Charakter</b> einer Welle, sie zu erkennen. Typische Merkmale in einem Aufwärtsimpuls (Richtwerte, nicht Regeln):</p>
${T(['Welle','Stimmung','Volumen und Momentum','Was das für Long-Optionen heisst'],[
['1','Skepsis, «nur eine Erholung»','Volumen steigt leicht, viele halten es für eine Korrektur','schwer zu erkennen; hohes Risiko, kleine Position oder warten'],
['2','Angst kehrt zurück, oft tiefes Retracement (50–78.6 %)','Volumen tiefer als in Welle 1','<b>bestes Chance-Risiko</b> nach Bestätigung, Invalidation am Start von Welle 1'],
['3','Breite Teilnahme, gute Nachrichten folgen','höchstes Volumen und stärkstes Momentum (RSI-Hochs)','Call halten, Gewinne laufen lassen; Nachkauf nur mit klarer Regel'],
['4','Langeweile, seitwärts, Frust','Volumen nimmt ab, Momentum kühlt ab','Theta-Falle; erst nach Abschluss neu einsteigen'],
['5','Euphorie, «diesmal ist alles anders»','<b>Momentum-Divergenz</b>: neuer Kurshochpunkt, aber tieferes RSI-Hoch','keine neuen Calls spät in Welle 5; Gewinne sichern'],
['A','«nur ein Rücksetzer»','Volumen steigt bei fallenden Kursen','Puts erst nach bestätigter Welle 5'],
['B','Hoffnung auf neue Hochs','schwaches Volumen, oft trügerisch','Fallenwelle; keine Calls auf B-Ausbrüche'],
['C','Kapitulation, schlechte Nachrichten','hohes Volumen, IV steigt','Put am Beginn von C, nicht am Ende (Tag 11)']],1)}`},
{h:V('Extensionen und verkürzte fünfte Welle'),b:`<p>Meist ist <b>eine</b> der drei Antriebswellen deutlich länger als die anderen (<b>Extension</b>). In Aktienindizes ist das am häufigsten die Welle 3, bei Rohstoffen wie Gold oder Silber oft die Welle 5.</p>
<ul><li>Ist Welle 3 extendiert (z. B. 2.618 × Welle 1), sind Welle 1 und 5 oft etwa gleich lang.</li><li>Ist Welle 1 extendiert, wird Welle 5 oft kurz.</li><li>Ist Welle 5 extendiert, wird sie häufig vollständig und schnell wieder korrigiert (bis zum Bereich von Welle 2 der Extension).</li></ul>
<p><b>Verkürzte fünfte Welle (Truncation):</b> Welle 5 erreicht das Ende von Welle 3 nicht. Das kommt nach einer sehr starken Welle 3 vor und ist ein Zeichen von Schwäche. Für dich als Käufer heisst das: Kursziele für Welle 5 sind <b>Maximalziele</b>; Gewinne lieber an der unteren Zone sichern.</p>`},
{h:V('Diagonalen als Ausnahme von Regel 3'),b:`${T(['Muster','Wo?','Struktur','Kennzeichen'],[
['<b>Leading Diagonal</b> (Anfangsdiagonale)','Welle 1 oder A','meist 5-3-5-3-5','keilförmig, Welle 4 überlappt Welle 1'],
['<b>Ending Diagonal</b> (Enddiagonale)','Welle 5 oder C','3-3-3-3-3','zusammenlaufender Keil, Überlappung, nachlassendes Momentum']],1)}
<p>Nach einer <b>Enddiagonale</b> folgt oft eine schnelle, scharfe Gegenbewegung, häufig zurück bis zum Startpunkt der Diagonale. Für Long Calls ist eine Enddiagonale ein Warnsignal (Gewinne sichern), für einen Put nach Bruch der unteren Keillinie kann sie ein Setup sein, mit Invalidation über dem Diagonalenhoch.</p>
<div class="box warn">Achtung: «Es ist eine Diagonale» ist die bequemste Ausrede, um eine Überlappung zu ignorieren. Akzeptiere eine Diagonale nur, wenn sie sauber keilförmig ist, an der richtigen Stelle steht (Welle 1, 5, A oder C) und die Unterwellen passen.</div>`},
{h:V('Kanäle und Fibonacci-Zeit'),b:`<p><b>Kanaltechnik:</b> Verbinde den Start von Welle 1 (0) mit dem Ende von Welle 2 und ziehe eine Parallele durch das Ende von Welle 1. Diese Linie ist ein Mindestziel für Welle 3. Danach verbindest du die Enden der Wellen 2 und 4 und ziehst eine Parallele durch das Ende von Welle 3: Dort endet Welle 5 häufig.</p>
<p><b>Fibonacci-Zeit:</b> Auch die Dauer einer Welle steht oft im Verhältnis zu früheren Wellen. Häufige Richtwerte: Welle 5 dauert etwa so lange wie Welle 1 oder 0.618 × (Dauer von Welle 1 bis Ende Welle 3). Korrekturen dauern oft 1 bis 1.618 × so lange wie die Welle, die sie korrigieren. Zeit-Fibonacci ist unpräziser als Preis-Fibonacci; nutze es als Zeitfenster und kombiniere es mit Zyklen (Tag 20).</p>`}],
ex:[{h:'Eine vollständige Zählung mit Zielen, Zeit und Option',b:`<p>Index-Beispiel in Punkten, Zeit in Handelstagen (hypothetisch).</p>
${T(['Schritt','Rechnung','Ergebnis'],[
['Welle 1','100 → 120 in 10 Tagen','Länge 20'],
['Welle 2','Ende 108 an Tag 16','(120 − 108) ÷ 20 = <b>60 %</b> Retracement ✓'],
['Ziel Welle 3','108 + 1.618 × 20','<b>140.36</b>; Kanal-Mindestziel an Tag 34: 120 + 0.5 × 24 = 132'],
['Welle 3 tatsächlich','Ende 141 an Tag 34','Länge 33 &gt; 20 ✓ (nicht die kürzeste)'],
['Zone Welle 4','141 − 0.236 × 33 bis 141 − 0.382 × 33','<b>133.21 bis 128.39</b>; Regel: über 120'],
['Welle 4 tatsächlich','Ende 131 an Tag 42','Überlappung? 131 &gt; 120 ✓'],
['Ziel Welle 5','131 + 20 (= W1) bzw. 131 + 0.618 × 41','<b>151</b> bzw. <b>156.34</b>'],
['Zeit Welle 5','≈ Dauer W1 (10 T) bzw. 0.618 × 34 T','Fenster etwa Tag 52 bis 63']])}
<p><b>Optionsentscheid am Ende von Welle 4:</b> Einstieg nach Bestätigung (z. B. Bruch der B-Welle der Korrektur) bei etwa 133. Invalidation 120 (Ende Welle 1), praktischer Stopp unter 129 (Welle-4-Tief mit Puffer). Ziel 151–156, Zeitfenster bis Tag 63, also rund 21 Handelstage ≈ 30 KT. Laufzeit nach Tag 13: ≥ 30 + 30 = <b>60 Tage</b>. Strike ATM (133–135). Gewinne an der unteren Zielzone 151 teilweise sichern, weil Welle 5 verkürzt sein kann.</p>`}],
mist:[`<b>Diagonale als Ausrede</b> für eine Regelverletzung benutzen.`,`<b>Welle-5-Ziele als sicher ansehen.</b> Welle 5 kann verkürzt sein.`,`<b>Momentum-Divergenz ignorieren</b>, wenn eine Welle 5 neue Hochs macht.`],
ux:[{q:`Welle 1: 2’000 → 2’200, Welle 2 endet bei 2’080, Welle 3 bei 2’520. Zone für Welle 4 (23.6–38.2 %) und harte Invalidation?`,a:`Länge W3 = 440. 2’520 − 103.84 = <b>2’416.16</b> bis 2’520 − 168.08 = <b>2’351.92</b>. Invalidation unter <b>2’200</b> (Ende W1).`},{q:`Neues Kurshoch in vermuteter Welle 5, aber der RSI macht ein tieferes Hoch. Wie heisst das und was tust du mit einem Long Call?`,a:`<b>Momentum-Divergenz</b>; Gewinne sichern bzw. Stopp eng nachziehen, keine neuen Calls.`},{q:`Welle 1 dauerte 12 Tage, Welle 1 bis Ende Welle 3 dauerte 40 Tage. Zeit-Richtwerte für Welle 5?`,a:`≈ <b>12 Tage</b> (= W1) oder 0.618 × 40 ≈ <b>25 Tage</b>.`}],
qz:[{q:`Welche Welle hat in Aktienindizes am häufigsten eine Extension?`,o:[`Welle 1`,`Welle 3`,`Welle 5`],a:1,e:`Bei Rohstoffen oft Welle 5.`},
{q:`Was ist eine verkürzte fünfte Welle?`,o:[`Welle 5 erreicht das Ende von Welle 3 nicht`,`Welle 5 ist kürzer als Welle 1`,`Welle 5 überlappt Welle 1`],a:0,e:`Truncation: Zeichen von Schwäche.`},
{q:`Struktur einer Enddiagonale?`,o:[`5-3-5-3-5`,`3-3-3-3-3`,`5-3-5`],a:1,e:`Ending Diagonal: 3-3-3-3-3, keilförmig.`},
{q:`Wo tritt eine Enddiagonale auf?`,o:[`Welle 2 oder 4`,`Welle 5 oder C`,`Welle B`],a:1,e:`Am Ende einer Bewegung.`},
{q:`Was folgt typischerweise auf eine Enddiagonale?`,o:[`langsame Seitwärtsphase`,`scharfe Gegenbewegung, oft bis zum Start der Diagonale`,`sofortige Fortsetzung`],a:1,e:`Darum Warnsignal für Calls.`},
{q:`Welle 1 100 → 120, Welle 2 Ende 108, Welle 3 Ende 141, Welle 4 Ende 131. Ziel W5 = W1?`,n:151,tol:.1,e:`131 + 20.`},
{q:`Welches Merkmal ist typisch für eine Welle 5?`,o:[`höchstes Momentum`,`Momentum-Divergenz`,`tiefes Retracement`],a:1,e:`Neues Hoch bei schwächerem Momentum.`}],
cards:[['Extension','Eine Antriebswelle ist deutlich länger; in Indizes meist Welle 3.'],['Truncation','Welle 5 erreicht das Ende von Welle 3 nicht.'],['Enddiagonale','3-3-3-3-3-Keil in Welle 5 oder C, Überlappung erlaubt; danach scharfe Umkehr.'],['Leading Diagonal','Keil in Welle 1 oder A, meist 5-3-5-3-5.'],['Kanaltechnik','Linie 2–4, Parallele durch Ende Welle 3: häufiges Ziel für Welle 5.'],['Momentum-Divergenz','Neues Kurshoch, tieferes RSI-Hoch; typisch für Welle 5.']]});

/* ================= ELLIOTT II ================= */
add(19,{dur:'4 Std.',viz:'ewk',plan:[['25 Min.','Vertiefung: Musterregeln im Detail'],['25 Min.','Interaktiv: Mustertafel'],['25 Min.','Vertiefung: Wo Korrekturen enden, Szenario-Baum']],
sec:[{h:V('Die Korrekturmuster im Detail'),b:`${T(['Muster','Struktur','Regeln und Richtwerte','Typische Lage'],[
['<b>Zickzack</b>','5-3-5','B fällt nicht unter den Start von A (bei Abwärtskorrektur: steigt nicht darüber), meist 38.2–78.6 % von A; C = A, 0.618 × A oder 1.618 × A','Welle 2, A, X'],
['<b>Doppelzickzack</b>','5-3-5 – X – 5-3-5','zwei Zickzacks, verbunden durch eine Welle X; kommt vor, wenn das erste Zickzack «zu kurz» war','Welle 2, B'],
['<b>Regular Flat</b>','3-3-5','B ≈ 90–105 % von A; C ≈ A, endet knapp hinter dem Ende von A','Welle 4, B'],
['<b>Expanded Flat</b>','3-3-5','B &gt; 100 % von A (oft 123.6–138.2 %), C ≈ 1.618 × A, endet deutlich hinter A','Welle 4, B; sehr häufig'],
['<b>Running Flat</b>','3-3-5','B über dem Start von A, C endet vor dem Ende von A','in starken Trends, selten'],
['<b>Kontrahierendes Dreieck</b>','3-3-3-3-3','A–E, jede Welle kleiner; E bleibt innerhalb der Linie A–C','Welle 4, B, X; <b>nie Welle 2</b>'],
['<b>Kombination W-X-Y(-X-Z)</b>','Korrektur – X – Korrektur','zwei oder drei Seitwärtsmuster; ein Dreieck höchstens als letztes Glied','Welle 4, B']],1)}
<p>Merke: Ein <b>Zickzack</b> korrigiert scharf und tief, Flats und Dreiecke korrigieren seitwärts. Seitwärtskorrekturen sind für Long-Optionen gefährlich, weil sie viel Zeit kosten.</p>`},
{h:V('Alternation und wo Korrekturen enden'),b:`<ul><li><b>Alternation:</b> War Welle 2 ein scharfes Zickzack, wird Welle 4 oft ein seitwärts laufendes Flat, Dreieck oder eine Kombination und umgekehrt. Plane für Welle 4 nach scharfer Welle 2 also mehr <b>Zeit</b> ein (längere Laufzeit oder späterer Einstieg).</li>
<li><b>Zielgebiet:</b> Korrekturen enden häufig im Bereich der <b>vorangegangenen Welle 4 eines kleineren Grades</b>, also dort, wo innerhalb der letzten Antriebswelle die kleine vierte Welle lag. Fällt dieser Bereich mit einem Fibonacci-Retracement (38.2–61.8 %) zusammen, entsteht eine starke Zielzone.</li>
<li><b>Expanded Flats</b> sind besonders tückisch: Die B-Welle macht ein neues Hoch (bei Aufwärtstrend) und lockt Käufer in Calls. Danach fällt Welle C deutlich unter das Ende von A.</li></ul>`},
{h:V('Szenario-Baum mit Wahrscheinlichkeiten'),b:`<p>HKCM und andere Analysten geben oft Wahrscheinlichkeiten für Primär- und Alternativszenario an. Diese sind <b>subjektive Einschätzungen</b>, keine Statistik. Trotzdem kannst du sie nutzen, um einen Trade strukturiert zu bewerten.</p>
<p>Beispiel (hypothetisch): Index bei 5’000, Welle B scheint beendet. Primär (65 %): Welle C fällt in die Zone 4’750–4’650. Alternativ (35 %): Expanded Flat, neues Hoch über 5’100 vor dem Rückgang.</p>
${T(['Szenario','Wahrsch.','Put 4’900 (45 T, 85.02)','G/V pro Anteil'],[
['Primär: 4’750 nach 20 Tagen, IV 26 %','65 %','Wert 210.25','+125.23'],
['Alternativ: Stopp bei 5’080 nach 10 Tagen, IV 17 %','35 %','Wert 33.89','−51.13']])}
<p>Erwartungswert: 0.65 × 125.23 + 0.35 × (−51.13) = 81.40 − 17.90 = <b>+63.50</b> pro Anteil. Der Trade ist nur dann sinnvoll, wenn der Erwartungswert auch mit vorsichtigeren Annahmen positiv bleibt. Rechne immer auch die Variante «Primär 50 %».</p>${K.HYP}`},
{h:V('Top-down zählen'),b:`<ol><li><b>Wochenchart:</b> Welcher grosse Grad? Impuls oder Korrektur? Wo liegt die Invalidation des grossen Bildes?</li><li><b>Tageschart:</b> Welche Welle des mittleren Grades läuft? Zielzonen (Fibonacci + Welle 4 kleineren Grades).</li><li><b>4-Stunden-Chart:</b> Ist die aktuelle Bewegung 5-teilig (Impuls, Trendrichtung) oder 3-teilig (Korrektur)? Hier findest du Einstieg und Bestätigung.</li><li>Erst handeln, wenn alle drei Ebenen dasselbe sagen. Widerspricht eine Ebene, gilt: <b>kein Trade</b>.</li></ol>`}],
ex:[{h:'Expanded Flat als Call-Falle',b:`<p>Aufwärtstrend, Welle 4 beginnt bei 250. A fällt auf 240 (Länge 10). B steigt auf 253 (130 % von A) und macht ein neues Hoch. Wer hier einen Call kauft, erlebt C ≈ 1.618 × 10 = 16.18 Punkte unter 253: Ziel <b>236.82</b>, also unter dem Ende von A.</p><p>Erst dort, im Bereich der vorherigen kleinen Welle 4 und eines Fibonacci-Retracements der Welle 3, beginnt die Suche nach dem nächsten Call-Einstieg (Welle 5).</p>`},
{h:'Wahrscheinlichkeit 50 %: bleibt der Put-Trade sinnvoll?',b:`<p>Mit denselben Werten: 0.50 × 125.23 + 0.50 × (−51.13) = 62.62 − 25.57 = <b>+37.05</b>. Der Erwartungswert ist positiv, weil der Gewinn im Primärszenario rund 2.4-mal so gross ist wie der Verlust im Alternativszenario. Dieses Verhältnis erreichst du nur mit einem <b>frühen</b> Put und einem klaren Stopp.</p>`}],
mist:[`<b>Auf den Ausbruch einer B-Welle Calls kaufen.</b> Bei Expanded Flats eine klassische Falle.`,`<b>Ein Dreieck in Welle 2 zählen.</b> Nicht erlaubt.`,`<b>Analysten-Wahrscheinlichkeiten als Statistik lesen.</b>`],
ux:[{q:`Welle 2 war ein scharfes Zickzack über 6 Tage. Was erwartest du für Welle 4 und was folgt für die Laufzeit?`,a:`Alternation: eher <b>seitwärts</b> (Flat, Dreieck), länger. Längere Laufzeit wählen oder erst nach Abschluss einsteigen.`},{q:`A: 400 → 380, B steigt auf 405. Welches Muster ist wahrscheinlich, wo liegt das Ziel C = 1.618 × A?`,a:`Expanded Flat. 405 − 32.36 = <b>372.64</b>.`},{q:`Primär 60 %: +90; alternativ 40 %: −40. Erwartungswert?`,a:`0.6 × 90 − 0.4 × 40 = 54 − 16 = <b>+38</b>.`}],
qz:[{q:`In welcher Welle darf ein Dreieck nicht auftreten?`,o:[`Welle 4`,`Welle B`,`Welle 2`],a:2,e:`Dreiecke: Welle 4, B, X, nie Welle 2.`},
{q:`Expanded Flat: Wo liegt B?`,o:[`unter 61.8 % von A`,`über dem Start von A`,`genau bei 50 %`],a:1,e:`B &gt; 100 % von A.`},
{q:`Was besagt Alternation?`,o:[`Welle 2 und 4 unterscheiden sich meist in Form und Tiefe`,`Welle 3 ist immer die längste`,`Korrekturen wechseln jeden Tag die Richtung`],a:0,e:`Scharf gegen seitwärts.`},
{q:`Wo enden Korrekturen häufig?`,o:[`beim Allzeithoch`,`im Bereich der vorherigen Welle 4 eines kleineren Grades`,`immer genau bei 50 %`],a:1,e:`Kombiniert mit Fibonacci eine starke Zone.`},
{q:`Primär 65 %: +125, alternativ 35 %: −51. Erwartungswert (auf 1)?`,n:63.4,tol:.6,e:`81.25 − 17.85.`},
{q:`A fällt von 250 auf 240, B steigt auf 253. Ziel C = 1.618 × A?`,n:236.82,tol:.02,e:`253 − 16.18.`}],
gen:['cziel'],
cards:[['Doppelzickzack','Zwei Zickzacks, verbunden durch X; tiefe, scharfe Korrektur.'],['Running Flat','B über Start A, C endet vor Ende A; Zeichen eines starken Trends.'],['Korrekturziel','Bereich der vorherigen Welle 4 kleineren Grades + Fibonacci.'],['Erwartungswert','Summe aus Wahrscheinlichkeit × G/V je Szenario.'],['Top-down','Woche → Tag → 4 Stunden; handeln nur, wenn alle Ebenen übereinstimmen.']]});

/* ================= ZYKLEN ================= */
add(20,{dur:'3.5 Std.',plan:[['30 Min.','Vertiefung: Hurst-Prinzipien und nominelles Modell'],['25 Min.','Interaktiv: Zyklen addieren'],['20 Min.','Vertiefung: Phasing, gescheiterte Zyklen, Konfluenz']],
sec:[{h:V('Die Prinzipien nach J. M. Hurst'),b:`<p>J. M. Hurst beschrieb in den 1970er-Jahren, wie sich Kursbewegungen als Summe mehrerer Zyklen verstehen lassen. Seine Prinzipien sind bis heute die Grundlage der Zyklusanalyse:</p>
${T(['Prinzip','Bedeutung'],[
['<b>Summation</b>','Der Kurs ist die Summe mehrerer Zyklen unterschiedlicher Länge plus Trend und Zufall.'],
['<b>Harmonie</b>','Benachbarte Zyklen stehen meist im Verhältnis 2:1 (manchmal 3:1).'],
['<b>Synchronität</b>','Zyklen bilden ihre Tiefs möglichst gleichzeitig. Ein grosses Tief ist zugleich ein Tief aller kleineren Zyklen.'],
['<b>Proportionalität</b>','Längere Zyklen haben grössere Ausschläge (Amplitude).'],
['<b>Variation</b>','Die tatsächlichen Längen schwanken um den Nominalwert, oft ±10–20 %.'],
['<b>Nominalität</b>','Über viele Märkte zeigt sich ein ähnliches Raster von Zykluslängen.']],1)}
<p>Daraus folgt der wichtigste praktische Satz: <b>Zyklen werden von Tief zu Tief gemessen</b>, weil die Tiefs durch die Synchronität sauberer sind. Hochs werden von Trend und Translation verschoben.</p>`},
{h:V('Das nominelle Zyklusmodell'),b:`${T(['Nominaler Zyklus','≈ Länge','Bedeutung für Swing-Trades mit Optionen'],[
['4 Jahre (54 Monate)','≈ 3.5–4.5 Jahre','grosser Rahmen, Bärenmarkttiefs'],
['18 Monate','≈ 1.5 Jahre','mittelfristige Korrekturtiefs'],
['40 Wochen','≈ 9 Monate','wichtiges Tief, oft deutliche Korrektur'],
['20 Wochen','≈ 4.5 Monate','gut für Swing-Trades: Einstiegstiefs'],
['80 Tage','≈ 11–12 Wochen','Haupt-Timing für Trades von 3–8 Wochen'],
['40 Tage','≈ 6 Wochen','Feinabstimmung des Einstiegs'],
['20 Tage','≈ 3 Wochen','Einstieg im 4-Stunden-Chart']],1)}
<p class="small">Werte nach dem Hurst-Modell, gerundet; reale Märkte weichen ab (Variation). Die Tage sind Kalendertage. Prüfe am eigenen Chart, welche Längen tatsächlich wiederkehren.</p>
<p>Weil ein 80-Tage-Tief gleichzeitig ein 40- und 20-Tage-Tief ist, bietet es für einen Call die stärkste Kombination: Mehrere Zyklen drehen gleichzeitig nach oben.</p>`},
{h:V('Phasing – welches Tief ist welches?'),b:`<p><b>Phasing</b> heisst, jedem markanten Tief seinen Zyklusgrad zuzuordnen. Vorgehen:</p><ol><li>Beginne mit dem auffälligsten Tief der letzten 1–2 Jahre (meist ein 40-Wochen- oder 18-Monats-Tief).</li><li>Suche dazwischen die etwa halb so langen Zyklen (Harmonie 2:1).</li><li>Prüfe die Synchronität: Grosse Tiefs müssen auch Tiefs der kleinen Zyklen sein.</li><li>Projiziere das nächste Tief jedes Grades mit Zeitfenster (±15 %).</li><li>Wo sich die Fenster mehrerer Grade überlappen, liegt das wahrscheinlichste wichtige Tief.</li></ol>`},
{h:V('Translation, gescheiterte Zyklen und Trend'),b:`${T(['Beobachtung','Bedeutung','Folge für Optionen'],[
['Rechtstranslation (Hoch nach der Mitte)','übergeordneter Aufwärtstrend','Calls nach Zyklustiefs bevorzugen'],
['Linkstranslation (Hoch vor der Mitte)','Schwäche, Abwärtstrend','keine neuen Calls; Puts nach Zyklushoch prüfen'],
['<b>Gescheiterter Zyklus</b> (Tief unter dem vorherigen Zyklustief)','Trendwechsel nach unten im grösseren Grad','Call-Szenario verworfen, Fokus auf Puts im nächsten Zyklus'],
['Tief deutlich höher als das vorherige','starker Trend','Calls bevorzugt, Rücksetzer kaufen']],1)}`},
{h:V('Konfluenz von Preis und Zeit'),b:`<p>Die stärksten Setups entstehen, wenn ein <b>Preisziel</b> und ein <b>Zeitfenster</b> zusammenfallen:</p><ul><li>Elliott: Welle-2- oder Welle-4-Zielzone (Fibonacci + Welle 4 kleineren Grades).</li><li>Zyklus: Zeitfenster eines 20-Wochen- oder 80-Tage-Tiefs.</li><li>Bestätigung: Bruch einer kurzfristigen Abwärtstrendlinie, Tageskerze über dem Vortageshoch oder Schliessen über dem 10-Tage-Durchschnitt.</li></ul>
<p>Erst bei Bestätigung kaufst du. Die Laufzeit ergibt sich aus der erwarteten Dauer der Aufwärtsphase: In einem rechtstranslatierten 80-Tage-Zyklus steigt der Kurs oft 45–55 Tage. Zeitstopp bei der Hälfte, Verfall ≥ erwartetes Zyklushoch + 30 Tage.</p>`}],
ex:[{h:'Phasing mit Zahlen',b:`<p>Tiefs (Kalendertage seit Start): 0, 41, 79, 122, 158. Abstände: 41, 38, 43, 36. Durchschnitt 158 ÷ 4 = <b>39.5</b> Tage: 40-Tage-Zyklus. Die Tiefs bei 0 und 79 sind die tiefsten, Abstand 79 und 79 (bis 158): <b>80-Tage-Zyklus</b>, das nächste grosse Tief bei 158 + 79 = <b>237</b>, Fenster ±15 %: Tag 225 bis 249.</p><p>Das nächste 40-Tage-Tief liegt bei 158 + 39.5 ≈ 198 (Fenster 192–203). Weil das 80-Tage-Tief bei 237 auch ein 40-Tage-Tief ist, wäre ein Tief um Tag 198 nur ein kleineres Tief.</p>`},
{h:'Vom 80-Tage-Tief zum Call',b:`<p>Das 80-Tage-Tief wird an Tag 233 bestätigt. Erwartetes Zyklushoch bei Rechtstranslation: 55–60 % von 80 Tagen nach dem Tief, also um Tag 233 + 46 = <b>279</b>. Zeitstopp: Hälfte, Tag 256. Verfall ≥ 46 + 30 = <b>76 Tage</b> ab Einstieg, praktisch den Monatsverfall nach 80–90 Tagen.</p>`}],
mist:[`<b>Zyklen von Hoch zu Hoch messen.</b> Hochs werden von der Translation verschoben.`,`<b>Einen gescheiterten Zyklus ignorieren.</b> Ein Tief unter dem vorherigen Tief ist eine Trendwarnung.`,`<b>Nominale Längen erzwingen.</b> Variation ist normal.`],
ux:[{q:`Tiefs bei Tag 0, 19, 42, 60, 81. Welcher Zyklus? Nächstes Tief und Fenster?`,a:`Abstände 19, 23, 18, 21; Ø 81 ÷ 4 = <b>20.25</b> (20-Tage-Zyklus). Nächstes Tief ≈ <b>101</b>, Fenster ≈ 98 bis 104.`},{q:`Das neue Zyklustief liegt unter dem vorherigen Zyklustief. Was bedeutet das?`,a:`<b>Gescheiterter Zyklus</b>: Trendwechsel im grösseren Grad, kein neuer Call.`},{q:`Bestätigtes 80-Tage-Tief, Rechtstranslation erwartet (Hoch nach ≈ 46 Tagen). Mindestlaufzeit?`,a:`46 + 30 = <b>≥ 76 Kalendertage</b>.`}],
qz:[{q:`Was besagt das Prinzip der Synchronität?`,o:[`Zyklen bilden ihre Tiefs möglichst gleichzeitig`,`Alle Märkte haben gleiche Kurse`,`Zyklen haben gleiche Amplitude`],a:0,e:`Grosse Tiefs sind auch Tiefs der kleineren Zyklen.`},
{q:`Welches Verhältnis haben benachbarte Zyklen meist?`,o:[`1:1`,`2:1`,`10:1`],a:1,e:`Harmonie, manchmal 3:1.`},
{q:`Warum misst man Zyklen von Tief zu Tief?`,o:[`Tiefs sind durch Synchronität sauberer; Hochs werden durch Translation verschoben`,`Weil Hochs nie vorkommen`,`Aus Tradition`],a:0,e:`Tiefs sind zuverlässiger.`},
{q:`Was ist ein gescheiterter Zyklus?`,o:[`Ein Zyklus ohne Hoch`,`Ein Zyklustief unter dem vorherigen Zyklustief`,`Ein zu kurzer Zyklus`],a:1,e:`Bearishes Zeichen im grösseren Grad.`},
{q:`Längere Zyklen haben …`,o:[`kleinere Ausschläge`,`grössere Ausschläge`,`gleiche Ausschläge`],a:1,e:`Proportionalität.`},
{q:`Tiefs bei 0, 41, 79, 122, 158. Ø Länge (auf 0.1)?`,n:39.5,tol:.06,e:`158 ÷ 4.`}],
gen:['laufzeit'],
cards:[['Summation','Kurs = Summe mehrerer Zyklen + Trend + Zufall.'],['Harmonie','Benachbarte Zyklen ≈ 2:1.'],['Synchronität','Zyklen bilden Tiefs gleichzeitig; grosse Tiefs = Tiefs aller kleineren.'],['Proportionalität','Längere Zyklen, grössere Amplitude.'],['Nominelles Modell','… 40 W, 20 W, 80 T, 40 T, 20 T: Raster typischer Zykluslängen.'],['Gescheiterter Zyklus','Neues Tief unter dem vorherigen Zyklustief: Trendwarnung.'],['Phasing','Jedem Tief seinen Zyklusgrad zuordnen.']]});
K.L[20].viz2='hurst';

/* Glossar und Formeln */
const G=[['Put-Call-Parität','C − P = S − K × e^(−rT).'],['Skew','Unterschiedliche IV je Strike.'],['Laufzeitstruktur','IV je Laufzeit (Contango oder invertiert).'],['Roll-up','Gewinncall verkaufen, höheren Strike kaufen.'],['Enddiagonale','Keil 3-3-3-3-3 in Welle 5 oder C.'],['Truncation','Verkürzte fünfte Welle.'],['Extension','Deutlich verlängerte Antriebswelle.'],['Running Flat','Flat, dessen C vor dem Ende von A endet.'],['Phasing','Zuordnung von Tiefs zu Zyklusgraden.'],['Synchronität','Zyklen bilden Tiefs gleichzeitig (Hurst).'],['Gescheiterter Zyklus','Zyklustief unter dem vorherigen Tief.'],['Open Interest','Anzahl offener Kontrakte.'],['Market Maker','Stellt Kurse und sichert sein Delta ab.']];
const have=new Set(K.G.map(g=>g[0]));for(const g of G)if(!have.has(g[0]))K.G.push(g);K.G.sort((a,b)=>a[0].localeCompare(b[0],'de'));
K.formeln+=`<h3>Vertiefung Optionen, Elliott, Zyklen</h3>${T(['Grösse','Formel','Beispiel'],[['Put-Call-Parität','C − P = S − K × e^(−r×T)','16.20 − 12.93 ≈ 500 − 496.72'],['Theta in %','|Theta| ÷ Prämie × 100','0.149 ÷ 16.20 = 0.92 %'],['Laufzeitregel','Verfall ≥ Ende Zeitfenster (KT) + 30','42 + 30 = 72 Tage'],['Handelstage → KT','× 7 ÷ 5','23 × 1.4 ≈ 32'],['Ziel Welle C','Ende B ∓ A × 1 / 0.618 / 1.618','253 − 16.18 = 236.82'],['Erwartungswert','Σ Wahrscheinlichkeit × G/V','0.65 × 125 − 0.35 × 51 ≈ 63']])}`;
}
