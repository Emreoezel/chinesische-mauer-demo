/* Speisekarte, abgeschrieben von der bisherigen Website (Stand: Dezember 2026).
   Preis ändern: einfach die Zahl zwischen den Strichen anpassen.
   Aufbau je Zeile: Nummer | Name | Beschreibung | Preis | Kennzeichnung
   beilage:true = Reis ist dabei und kann gegen Aufpreis getauscht werden. */
const KARTE = [
{id:'suppen',name:'Suppen',g:`
21|Peking-Suppe|sauer-scharf|4,00|2,3,4,C
22|Garnelen-Suppe|mit Champignons|5,90|4,A,B,D
23|Wan-Tan-Suppe|Fleischbällchen in Teigtasche|4,50|3,4,A,F
24|Gemüse-Suppe||3,20|F
25|Krabben-Suppe|mit Spargel|4,00|4,A,B,D
26|Sam-Sien-Suppe|Huhn, Schinken, Krabben|4,00|4,A,B,D
27|Kung-Fu-Suppe Hühnerfleisch|mit Gemüse|4,00|3,4,A,F
28|Chinesische Pilze-Suppe|mit Hühnerfleisch|4,00|A
29|Eierblumen-Suppe|mit Hühnerfleisch|4,00|A,C,F
30|China-Suppe für 2 Personen|Hummer, Hühnerfleisch, Schweinefleisch, Rindfleisch, Glasnudeln und Gemüse|8,90|A,B,F`},
{id:'vorspeisen',name:'Vorspeisen',g:`
31|Frühlingsrolle (Loempia)||4,00|A,F
32|Kaiserrolle|vegetarisch|3,50|4,A,F
33|Kroepoek|Krabbenchips|3,50|A,B
34|Gebackene Wan-Tan (6 Stück)|mit süß-sauer Sauce|4,90|3,4,A,F
34A|Knusprig gebackene Hummerkrabben|mit süß-sauer Sauce|7,50|A,B
35|Maissalat||3,50|C,G
36|Krabben-Salat||5,90|B,C,G
37|Hühner-Salat||5,90|C,G
38|Gemischter Salat||4,00|C,G
39|Hummer-(Garnelen-)Salat||8,00|B,C,G
40|Sojasprossen-Salat||4,00|C,G
40A|Tomaten-Salat||4,00|C,G`},
{id:'reis',name:'Reis und Nudeln',g:`
41|Nasi Goreng „Java“|mit Curry, Hühnerfleisch, Schinken und Krabben|12,50|2,3,B,C,F
42|Gebratener Eierreis|mit Hühnerfleisch|11,50|A,C,F
42A|Gebratener Reis|mit Gemüse|10,00|A,C,F
42B|Gebratener Reis|mit Rindfleisch|12,50|A,C,F
42C|Gebratener Reis|mit Schweinefleisch|11,90|A,C,F
43|Gebratener Eierreis Spezial|mit Garnelen, Hühner-, Schweine- und Rindfleisch|13,50|A,B,C,F
43A|Gebratener Eierreis Spezial|mit Garnelen|14,50|A,B,C,F
44|Bami Goreng „Java“|Gebratene Nudeln mit Curry, Hühnerfleisch, Schinken und Krabben|12,50|2,3,A,B,C,F
45|Gebratene Nudeln|mit Hühnerfleisch|11,50|A,C,F
45A|Gebratene Nudeln|mit Gemüse|10,00|A,C,F
46|Gebratene Nudeln|mit Rindfleisch|12,50|A,C,F
46A|Gebratene Nudeln|mit Schweinefleisch|11,90|A,C,F
47|Gebratene Nudeln|mit Garnelen|14,50|A,B,C,F
48|Gebratene Nudeln Spezial|mit Garnelen, Hühner-, Schweine- und Rindfleisch|13,50|A,B,C,F
49|Gebratene Reisnudeln Spezial|mit Curry, Hühnerfleisch, Schinken und Krabben|13,90|2,3,B,C,F
50|Gebratene Reisnudeln Spezial|mit Garnelen, Hühner-, Schweine- und Rindfleisch|13,90|A,B,C,F`},
{id:'huhn',name:'Hühnerfleisch',beilage:true,g:`
51|Hühnerfleisch|mit 8 Kostbarkeiten, scharf|13,50|1,2,3,F
52|Curry-Hühnerfleisch|mit verschiedenem Gemüse|13,50|2,3,A
53|Hühnerfleisch|mit Paprika, Bambus und Morcheln|13,50|1,3,F
54|Hühnerfleisch|mit Champignons und Spargel|14,50|1,3
55|Hühnerfleisch|mit chinesischen Pilzen und Bambus|13,50|1,3,A,F
56|Hühnerfleisch|mit Spezial-Knoblauch-Sauce|13,50|1,3,F
57|Kung-Pao-Hühnerfleisch|mit extra pikanter Sauce, verschiedenem Gemüse und Erdnüssen|13,50|1,2,3,E,F
58|In Teighülle frittiertes Hühnerfleisch|in scharfer, leicht pikanter Sauce, Sesam|14,50|1,3,F,K
59|In Teighülle frittiertes Hühnerfleisch|mit Ananas in süß-sauer Sauce, mit Sesam|14,50|1,3,F,K
60|Hühnerfleisch knusprig|mit süß-sauer Sauce|13,50|A
61|Gebratene Hühnerbrust|mit Ananas und süß-sauer Sauce|13,50|A
61A|Hühnerfleisch|mit Gemüse und süß-sauer Sauce|13,50|A
62|Gebratene Hühnerbrust|mit 8 Kostbarkeiten, scharf|13,50|1,2,3,F
63|Gebratene Hühnerbrust|Malaysia-Art, Curry|13,50|2,3,G
64|Gebratene Hühnerbrust|Szechuan-Art, scharf|13,50|1,3,A
65|Hühnerfleisch|mit Broccoli|13,50|1,3,F
66|Hühnerfleisch|mit Chop Suey|13,50|1,3,F
67|8 Kostbarkeiten|mit Hühnerbrust und Ente|15,00|1,2,3,A,F
68|Hühnerfleisch|mit chinesischen Schwarz-Bohnen, sehr scharf|13,50|1,2,3,F
69|Hühnerfleisch|mit Zwiebeln|13,50|1,3,F
70|Hühnerfleisch|mit Sojasprossen|13,50|1,3,F
70A|Hühnerfleisch|Szechuan-Art|13,50|1,3,A
70B|Satee-Babi Hühnerfleisch-Spieß|mit Erdnuss-Sauce|13,50|1,3,A,E
70C|Gebratene Hühnerleber|mit Zwiebeln|13,50|1,3,F`},
{id:'rind',name:'Rindfleisch',beilage:true,g:`
71|Rindfleisch|mit 8 Kostbarkeiten, scharf|15,00|1,2,3,F
72|Curry-Rindfleisch|mit verschiedenem Gemüse|15,00|2,3,G
73|Rindfleisch|mit Paprika, Bambus und Morcheln|15,00|1,2,A,F
74|Rindfleisch|mit Champignons und Spargel|15,50|1,2,A,F
75|Rindfleisch|mit chinesischen Pilzen und Bambus|15,00|1,3,A,F
76|Rindfleisch|mit Spezial-Knoblauch-Sauce|15,00|1,3,F
77|Rindfleisch nach Kung-Pao-Art|mit Erdnüssen, scharf|15,00|1,2,3,E,F
78|Rindfleisch|Szechuan-Art, scharf|15,00|1,2,3,A
79|Rindfleisch|mit Zwiebeln|15,00|1,A
80|Rindfleisch|mit Sojasprossen|15,00|1,3,F
81|Rindfleisch|mit Gemüse und Barbecue-Sauce|15,00|1,2,3,F
82|Rindfleisch|mit Paprika, Bambus und Morcheln, leicht pikante Sauce|15,00|1,2,3,F
83|Rindfleisch|mit chinesischen Schwarz-Pilzen und Champignons|15,00|1,3,F
85|Rindfleisch|mit süß-saurem Gemüse|15,00|A
86|Rindfleisch|mit Broccoli|15,00|1,3,F
87|Rindfleisch|mit Chop Suey|15,00|1,3,F
88|Chew-Sam-Sein|Rindfleisch, Schweinefleisch und Hühnerfleisch|15,00|1,3,F`},
{id:'thai',name:'Curry Thai-Art',beilage:true,g:`
166|Hühnerfleisch|mit Gemüse, Curry, Thai-Art|14,90|2,3,4,G
167|Rindfleisch|mit Gemüse, Curry, Thai-Art|16,50|2,3,4,G
168|Garnelen|mit Gemüse, Curry, Thai-Art|18,50|2,3,4,B,G
169|Knusprige Ente|mit Gemüse, Curry, Thai-Art|17,50|2,3,4,G
170|Tofu|mit Gemüse, Curry, Thai-Art|13,50|2,3,4,F,G`},
{id:'ente',name:'Ente',info:'Jede Ente kross gebraten.',beilage:true,g:`
90|Gebratene Ente|mit chinesischen Schwarz-Bohnen, sehr scharf|16,50|1,A,F
91|Gebratene Ente|mit 8 Kostbarkeiten, scharf|16,50|1,3,F
92|Gebratene Ente|nach Malaysia-Art, mit Curry|16,50|1,3,A,G
93|Gebratene Ente|mit Erdnüssen, Bambus und Champignons|16,50|1,A,E
94|Gebratene Ente|mit Champignons und Spargel|16,50|1,3,A
95|Gebratene Ente|mit chinesischen Pilzen und Sojasprossen|16,50|1,A
96|Gebratene Ente nach Szechuan-Art|mit Knoblauch und pikanter Sauce, sehr scharf|16,50|1,2,A,F
97|Gebratene Ente Kung-Pao-Art|scharf, mit Erdnüssen|16,50|1,2,A,F
98|Peking-Ente|mit chinesischem Gemüse|16,50|1,A,F
99|Gebratene Ente|mit Ananas, süß-sauer|16,50|1,A
100|Gebratene Ente|mit Chop Suey|16,50|1,A,F
100A|Kanton-Ente|mit Sojasprossen und Erdnuss-Sauce|16,50|1,A,E
100B|Gebratene Ente|mit China-Nudeln|16,50|1,A,C|ohne
100C|Gebratene Ente|mit Eierreis|16,50|1,A,C|ohne`},
{id:'schwein',name:'Schweinefleisch',beilage:true,g:`
101|Kung-Pao-Schweinefleisch|mit verschiedenem Gemüse und extra pikanter Sauce, scharf|13,50|1,2,3,F
102|Curry-Schweinefleisch|mit Gemüse, scharf|13,50|2,3,4
103|Schweinefleisch|mit Spezial-Knoblauch-Sauce, scharf|13,50|1,3,F
105|Zweimal gebratenes Schweinefleisch|mit Gemüse, scharf|13,50|1,3,F
106|Schweinefleisch knusprig|mit süß-sauer Sauce|13,50|A
108|Schweinefleisch|mit Chop Suey|13,50|1,3,F
109|Schweinefleisch|mit Sojasprossen|13,50|1,3,F
110|Schweinefleisch|mit Zwiebeln|13,50|1,A
110B|Schweinefleisch|nach Szechuan-Art|13,50|1,2,3,A
110C|Schweinefleisch|mit chinesischen Schwarz-Bohnen, scharf|13,50|1,2,3,F
110D|Schweinefleisch|mit chinesischen Pilzen und Bambus|13,50|1,3,A,F`},
{id:'fisch',name:'Garnelen und Fisch',beilage:true,g:`
111|Chinesische Garnelen|nach Kung-Pao-Art|17,50|3,A,B,E
112|Chinesische Garnelen|mit Curry und Gemüse|17,50|3,A,B,G
113|Chinesische Garnelen|mit Chop Suey|17,50|A,B,F
114|Gebratene Garnelen|mit süß-sauer Sauce|17,50|A,B
115|Chinesische Garnelen|mit chinesischen Pilzen und Bambus|17,50|1,A,B,F
116|Chinesische Garnelen|mit Spezial-Knoblauch-Sauce|17,50|1,A,B,F
116A|Chinesische Garnelen|mit chinesischen Schwarz-Bohnen, scharf|17,50|1,A,B,F
117|Knuspriges Rotbarschfilet|mit Champignons und Spargel|13,90|1,A,F,D
118|Knuspriges Rotbarschfilet|mit Curry, scharf|13,90|A,D
119|Rotbarschfilet|mit süß-sauer Sauce|13,90|A,D
120|Rotbarschfilet|mit Wiesenchampignons, chinesischen Pilzen und Champignons|13,90|A,D
120C|Tintenfisch|mit chinesischen Schwarz-Bohnen, scharf|14,50|3,A,R,F
120D|Gebackene Tintenfischringe|mit süß-sauer oder Curry-Sauce|14,50|A,R`},
{id:'tiban',name:'Ti-Ban-Schau',info:'Im Restaurant auf heißer Grillplatte serviert.',beilage:true,g:`
121|Ti-Ban-Schau|mit Garnelen, Rind-, Hühner- und Schweinefleisch (4 Stück)|17,50|1,A
122|Ti-Ban-Schau à la Chinesische Mauer|Garnelen, Ente, Rind-, Schweine- und Hühnerfleisch mit verschiedenem Gemüse|17,50|1,A,B
123|Gebratene Ente|mit 8 Kostbarkeiten, scharf|17,50|1,2,A,F
124|Gebratene Ente|mit verschiedenem Gemüse in scharfer Knoblauch-Sauce|17,50|1,3
125|8 Schätze|verschiedenes Fleisch und Gemüse, scharf|17,50|1,3,A
126|Rindfleisch|mit Garnelen und Gemüse in Spezial-Knoblauch-Sauce|17,90|1,A,B`},
{id:'vogelnest',name:'Vogelnest',beilage:true,g:`
131|Chow-Sam-Sien|Chinesischer Hummer, Ente, Hühner-, Rindfleisch und Gemüse|16,00|1,A,B
132|Curry-Fleisch|mit Gemüse|16,50|3,A,G
133|Gebratene Ente|mit Gemüse|17,50|1,A,F
134|Verschiedenes Fleisch|mit Spezial-Knoblauch-Sauce und Gemüse, scharf|16,00|1,3,A`},
{id:'topf',name:'Im Topf',beilage:true,g:`
135|Fastenspeise der Buddhisten|im dampfenden Tontopf, mit Glasnudeln, verschiedenem Gemüse und Tofu|12,90|1,2,F
136|Kung-Pao-Tofu|mit verschiedenem Gemüse und pikanter Sauce|12,90|1,3,F
137|Curry-Kokosnuss-Topf|mit Tofu|13,50|3,F,G
138|Curry-Kokosnuss-Topf|verschiedenes Fleisch mit Gemüse und Kokosnuss|14,90|3,G
139|Sam-Sein-Topf|chinesische Garnelen, Rind-, Hühner- und Schweinefleisch mit Gemüse|15,90|1,B
140|Gebratene Ente|mit 8 Kostbarkeiten|17,50|1,3,A
141|Curry Indonesische Art|spezielle Sauce mit Rindfleisch|16,50|3,G`},
{id:'vegetarisch',name:'Vegetarisch',beilage:true,g:`
154|Chop Suey|Gemüse, Tofu, Glasnudeln|11,50|1,F
155|Drei verschiedene Pilzsorten|Tung-Ku-Pilz, Champignons, Wiesenchampignons und Eierblumen|12,00|1
156|Gebratene Sojasprossen||9,50|1
157|Gebratene Champignons|mit Austernsauce|11,50|1,2
158|Gebratenes Gemüse|verschiedene Sorten|10,50|1
159|Gebratenes Gemüse|Szechuan-Art, scharf|11,50|1,3,F
160|Gebratener Broccoli|mit Knoblauchsoße|11,50|1
161|Gebratenes Gemüse|mit Kung-Pao-Soße|11,50|1,3
162|Gebratenes Gemüse|mit Curry-Soße|11,50|1,3,G`},
{id:'menue',name:'Menüs',info:'Für zwei oder drei Personen, mit Vorspeise und Dessert.',menue:true,g:`
A1|China-Mauer-Menü für 2 Personen|Gebratene Ente mit China-Nudeln, Rindfleisch Szechuan-Art (scharf)|38,50|1,3,A,F|Mini-Frühlingsrolle/Peking-Suppe
A2|China-Mauer-Spezial-Menü für 3 Personen|Gebratene Ente süß-sauer, Rindfleisch mit Zwiebeln, Hühnerfleisch knusprig mit süß-sauer Sauce|52,50|1,A|Mini-Frühlingsrolle/Peking-Suppe
172|Familienglück für 2 Personen|Garnelen, Enten-, Rind-, Hühner- und Schweinefleisch, Glasnudeln und verschiedenes Gemüse|40,00|1,3,A,B|Peking-Suppe/Frühlingsrolle
173|Honey-Moon für 2 Personen|Rindfleisch mit Zwiebeln, Rotbarschfilet mit Ananas süß-sauer, Garnelen Kung-Pao-Art, 8 Kostbarkeiten mit Ente und Hähnchenbrust|40,00|1,3,A,B,D|Wan-Tan-Suppe/Frühlingsrolle
174|Spezial-Teller für 2 Personen|Gebratene Garnelen, Schweinefleisch, Ente, Hähnchenbrust und Gemüse mit süß-sauer-scharfer Sauce|40,00|1,3,A,B|Gemüse-Suppe/Frühlingsrolle
175|Chinesische Reistafel für 2 Personen|Peking-Ente mit chinesischem Gemüse, Rindfleisch mit Szechuan-Sauce (scharf), knusprig gebratene Garnelen mit süß-saurer Sauce, Hühnerfleisch mit Broccoli|40,00|1,3,A,B,F|Peking-Suppe/Frühlingsrolle
176|Love Boats für 2 Personen|Hühnerfleisch Chop Suey, Garnelen nach Kung-Pao-Art, gebratene Ente mit Ananas süß-sauer, Curry mit Schweine-, Rind- und Hühnerfleisch|40,00|1,3,A,B,G|Peking-Suppe/Frühlingsrolle
181|Chinesisches Happy-Dinner für 3 Personen|Rindfleisch mit Zwiebeln, Ente mit Ananas süß-sauer, Garnelen Kung-Pao-Art, Hühnerfleisch-Spieß mit Erdnusssoße|62,00|1,3,A,B,E|Peking-Suppe/Mini-Frühlingsrolle`},
{id:'kinder',name:'Für Kinder',g:`
143|Chicken Nuggets|mit Pommes frites|6,50|A
145|Pommes frites|mit Sauce|4,50|A
146|Gebratenes 1/4 Hähnchen|mit Pommes frites|6,50|A`},
{id:'nachtisch',name:'Nachtisch und Eis',g:`
200|Gebackene Ananas|mit Honig|3,50|7,A
201|Gebackene Ananas|flambiert|4,90|7,A
202|Gebackene Ananas|mit Vanilleeis|4,90|7,A,G
203|Gebackene Banane|mit Honig|3,50|7,A
204|Gebackene Banane|flambiert|4,90|7,A
205|Gebackene Banane|mit Vanilleeis|4,90|7,A,G
209|Chinesische Lychee|Obst|4,50|
219|Eis|mit heißen Kirschen|5,50|G
220|Eis|mit Banane und Sahne|5,50|G`},
{id:'extra',name:'Beilagen und Soßen',g:`
152|Gebratene Reisnudeln||5,00|1,A,C
153|Gekochter Reis||2,00|
163|Extra süß-sauer Soße||1,50|A
164|Extra Erdnuss-Soße||1,50|E
165|Extra pikante Soße||1,50|13`}
];
/* Nr. 148 bis 151: Tausch der Reisbeilage */
const BEILAGEN = [['Reis',0],['Pommes frites',350],['Gebratener Reis',350],['Gebratene Nudeln',350],['Glasnudeln',500]];
const DESSERT = ['Gebackene Banane','Eis'];
const KENNUNG = {A:'glutenhaltiges Getreide',B:'Krebstiere',C:'Eier',D:'Fisch',E:'Erdnuss',F:'Soja',G:'Milch',H:'Schalenfrüchte',I:'Sellerie',J:'Senf',K:'Sesam',L:'Schwefeldioxid und Sulfite',M:'Lupine',R:'Weichtiere',
1:'mit Farbstoff',2:'mit Konservierungsstoffen (nur im Sambal Oelek)',3:'mit Antioxidationsmittel',4:'mit Geschmacksverstärker',5:'geschwefelt',6:'geschwärzt',7:'gewachst',8:'mit Süßungsmittel',9:'enthält eine Phenylalaninquelle',10:'mit Phosphat',11:'chininhaltig',12:'koffeinhaltig',13:'Nr. 13 (bitte im Restaurant nachfragen)'};
/* Öffnungszeiten in Minuten ab Mitternacht, Index 0 = Sonntag */
const ZEITEN = [[690,1380],[690,1320],[690,1380],[690,1380],[690,1380],[690,1380],[690,1380]];
