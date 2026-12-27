/* Third source-ordered A1 batch: productive verbs, directions and everyday tasks.
 * Prior registries are read-only; exact original scene anchors and audio stay intact. */
(function(root,factory){const api=factory(root?.ItalianoA1B2,root?.ItalianoA0);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.ItalianoA1B3=api;})(typeof window==='object'?window:null,function(A1,A0){
'use strict';
const order=[9205,9206,9207,9208,9209,9210,9211,9212,9213];
const norm=t=>String(t||'').normalize('NFC').replace(/[’‘ʼ]/g,"'").trim().replace(/\s+/gu,' ').toLocaleLowerCase('it');
const tokens=t=>norm(t).match(/[\p{L}\p{M}]+(?:'[\p{L}\p{M}]+)*|[0-9]+/gu)||[];
const concepts=Object.assign(Object.create(null),A1?.concepts||{}),lex=Object.create(null),grammar=Object.create(null),fresh=[];
for(const c of Object.values(concepts)){if(c.kind==='lexical'){if(!['a1b.l.sei-num','a1b.l.porta-verb','a1b.l.cucina-verb','a1b.l.loro-poss','a1b.l.biglietto-card','a1b.l.va-qui'].includes(c.id))lex[norm(c.it)]=c.id;}else if(c.kind==='grammar')grammar[c.id.split('.').slice(2).join('.')]=c.id;}
function add(id,it,ru,explain,requires=[],kind='lexical',courses=[]){if(concepts[id])throw Error('duplicate '+id);concepts[id]={id,it,ru,explain,requires,kind,courses};fresh.push(id);return id;}
function G(key,it,ru,explain,deps=[]){return grammar[key]=add('a1c.g.'+key,it,ru,explain,deps.map(d=>grammar[d]||'missing:'+d),'grammar');}
G("fare","faccio, fai, fa, facciamo, fate, fanno","делать","Fare неправильный: io faccio, tu fai, lui fa, noi facciamo, voi fate, loro fanno. Fare colazione — завтракать; fare una domanda — задать вопрос; fare la spesa — покупать продукты; fare foto — фотографировать.",[]);
G("andare","vado, vai, va, andiamo, andate, vanno","идти / ехать","Andare: io vado, tu vai, lui va, noi andiamo, voi andate, loro vanno. Место после a, al, alla; a piedi — пешком.",["loc"]);
G("ere","leggo, leggi, legge, leggiamo; prendo, prendi, prende","настоящее -ere","У регулярных глаголов на -ere окончания -o, -i, -e, -iamo, -ete, -ono. Leggere сохраняет удвоенное gg, prendo/prendiamo — беру/берём.",[]);
G("ire","dormo, dormi, dorme, dormiamo","настоящее -ire","Dormire: dormo, dormi, dorme, dormiamo, dormite, dormono. У обычных -ire нет вставки -isc-.",[]);
G("isc","capisco/capisci/capisce/capiamo; preferisco","глаголы с -isc-","Capire и preferire: capisco, capisci, capisce, capiamo, capite, capiscono; -isc- только в io, tu, lui/lei и loro.",["ire"]);
G("infinitive","fare / leggere / studiare","инфинитив","Словарная форма на -are, -ere, -ire. После модальных выражений не спрягается.",[]);
G("sapere","so, sai, sa, sappiamo, sapete, sanno","знать / уметь","Sapere + предмет или вопрос означает знать; sapere + инфинитив — уметь. So leggere — умею читать. Неправильные формы.",["infinitive"]);
G("piacere","mi piace / mi piacciono","нравиться","Подлежащее — то, что нравится: один предмет или действие → piace; несколько → piacciono. Mi — мне, ti — тебе, le — ей. Не переводить как я люблю.",["object-other"]);
G("clitic-inf","spiegarmela; chiamarla","местоимение при инфинитиве","При инфинитиве местоимение присоединяется к концу, финальное -e отпадает: spiegare + mi + la → spiegarmela (объяснить мне её, слово).",["object"]);
G("object-la","la chiamo","её / это (ж.)","La перед глаголом — прямое дополнение женского рода: la chiamo — зову её. Не артикль.",[]);
G("clitic-modal","la devo portare / devo portarla","местоимение при модальном","Краткое местоимение обычно до спрягаемого модального либо слитно после инфинитива; la devo portare — я должен её принести.",["object-la"]);
G("future-present","lo legge domani","будущее через настоящее","Настоящее + конкретное время может обозначать запланированное будущее: lo legge domani.",[]);
G("written","c’è scritto","написано","C’è scritto + текст — написано, букв. там имеется написанное. Устойчивое выражение.",["existential"]);
G("qual","qual è / quali","который / какой","Qual è пишется без апострофа; quali — форма множественного числа.",[]);
G("sequence","prima / poi / così","последовательность","Prima — сначала, poi — затем, così — так / таким образом.",[]);
G("inf-command","aprire la scatola","инструкция инфинитивом","В письменной инструкции инфинитив aprire означает открыть; обращаясь к одному человеку можно сказать apri.",["infinitive"]);
G("si-place","si trova","находиться","Trovarsi: здесь si trova = находится, не букв. ищет себя.",["reflexive"]);
G("embedded","non sappiamo quando apre","косвенный вопрос","После sapere вопросительное слово вводит придаточное: sappiamo quando apre — знаем, когда открывается.",["sapere"]);
G("indirect-le","le piacciono","ей нравятся","Le перед глаголом — краткое косвенное местоимение «ей», форма женского рода. Не множественный артикль.",["piacere"]);
G("material","di carta","из бумаги","Di + материал: libri di carta — бумажные книги.",["di-contract"]);
G("contract-sp","nello / allo / all’ / dalla","предлог с артиклем","In + lo = nello, a + lo = allo, a + l’ = all’, da + la = dalla. Используются перед соответствующим существительным.",["contract-prep"]);
G("fixed-motion","a piedi","пешком","Andare a piedi — идти пешком. Устойчивое выражение.",["andare"]);
G("dovere","devo, devi, deve, dobbiamo, dovete, devono","должен / нужно","Dovere + инфинитив: devo studiare, devi scendere, dobbiamo portare. Спрягается только dovere.",["infinitive"]);
G("per-head","a testa","на каждого","Un quaderno a testa — одна тетрадь на человека, не буквально «на голову».",["number-count"]);
G("fixed-location","in fondo","в конце / внизу","In fondo — в конце пространства/страницы, в бланке — внизу.",["loc"]);
G("before-inf","prima di partire","перед тем как","Prima di + инфинитив для действия того же субъекта: prima di partire — перед отъездом.",["infinitive"]);
G("imperative-tu","parla, ascolta, leggi, aspetta","повелительное для tu","У -are форма tu заканчивается на -a; у -ere/-ire часто -i. Parla — говори, leggi — читай. Leggi также означает «ты читаешь», здесь приказ.",[]);
G("negative-command","non parlare / non toccare","не делай","Отрицательное повелительное tu: non + инфинитив, не non + утвердительный приказ.",["imperative-tu", "infinitive"]);
G("imperative-clitic","lasciala","оставь её","Lasciala = lascia + la; в утвердительном приказе краткое местоимение присоединяется к концу.",["imperative-tu", "object-la"]);
G("pure","parla pure","говори, можно","Pure после приказа смягчает, разрешает действие: parla pure — говори спокойно.",["imperative-tu"]);
G("manner","piano / forte","тихо / громко","В сочетании с голосом piano — тихо или медленно, forte — громко. Здесь наречия.",[]);
G("reflexive-forms","mi sveglio / ti prepari / si lava / ci vestiamo","возвратность","Возвратный глагол имеет mi, ti, si, ci, vi, si + форму глагола. Mi sveglio — просыпаюсь; ci vestiamo — одеваемся; ci troviamo — встречаемся.",["reflexive"]);
G("body","ci laviamo le mani","части тела","При возвратном действии с частью тела обычно ставят определённый артикль, не притяжательное: ci laviamo le mani.",["reflexive-forms"]);
G("uscire","esco / esci / esce / usciamo","выходить","Uscire: esco, esci, esce, usciamo, uscite, escono. Корень чередуется, не регулярное -ire.",["ire"]);
G("home-location","a casa / a scuola","дома / в школе","A casa — дома, a scuola — в школе; после andare направляемся туда же, в зависимости от контекста.",["loc"]);
const lexRows=`una domanda|вопрос
mi piace|мне нравится
mi piacciono|мне нравятся
ti piace|тебе нравится
la pizza|пицца
i libri|книги
la musica|музыка
al bar|в бар / в баре
alla stazione|на вокзал / на вокзале
della casa|дома (родительный падеж)
mi sveglio|я просыпаюсь
mi alzo|я встаю
ti alzi|ты встаёшь
mi lavo|я умываюсь
ci prepariamo|мы готовимся
un bar|бар
una stazione|вокзал
accendi|включи
all'ingresso|у входа
allo|к / на (a+lo)
alzo|встаю (с mi)
andiamo|мы идём
aperto|открыт
apre|открывается
aprire|открыть
arriva|прибывает
arrivo|прибытие
asciughiamo|вытираем (с ci — вытираемся)
ascolta|слушай
aspetta|подожди
banca|банк
bancomat|банкомат
bar|бар
bassa|низкая / тихая
bianche|белые (ж. мн.)
biglietteria|билетная касса
capiamo|мы понимаем
capisco|я понимаю
carta|бумага / карта
cartello|указатель
centro|центр
chiamare|звонить / звать
chiamo|я зову
chiedere|спросить
cifra|цифра
codice|код
cognome|фамилия
colazione|завтрак
come|как
compilare|заполнить
compra|покупает
così|так
cucinare|готовить
dalla|из / от (da+la)
dentro|внутри
deve|он/она должен
devi|ты должен
devo|я должен
disegno|рисунок
dobbiamo|мы должны
documento|документ
domanda|вопрос
dorme|он спит
dove|где / куда
esco|я выхожу
esercizi|упражнения
facciamo|мы делаем
faccio|я делаю
fanno|они делают
firmare|подписать
fondo|конец / дно
forte|громко
foto|фотографии
fumetti|комиксы
giardino|сад
guarda|посмотри
indica|указывает
inizia|начинается
l'albergo|гостиница
l'indirizzo|адрес
l'orario|расписание
orario|расписание
lampada|лампа
lasciala|оставь её
laviamo|моем
lavo|мою / умываюсь (mi)
legge|он/она читает
leggere|читать
leggi|ты читаешь
leggiamo|мы читаем
leggo|я читаю
luce|свет
mani|руки
mario|Марио
metro|метро
mi|мне / меня
minuto|минута
modulo|бланк
momento|момент
monumento|памятник
nello|в (in+lo)
nord|север
numero|номер
otto|8
pacco|посылка
pagina|страница
pago|я плачу
palestra|спортзал
partire|отправляться
partita|матч
passa|проходи
passiamo|мы проходим
pausa|перерыв
persona|человек
pezzo|деталь / кусок
piacciono|нравятся
piace|нравится
piano|тихо
piazza|площадь
piscina|бассейн
poi|затем
portare|принести / нести
posta|почта
preferisco|я предпочитаю
prendiamo|мы берём
prepara|готовит
prepari|ты готовишь
preparo|я готовлю
presa|розетка
pronunciare|произносить
proprietario|владелец
puoi|ты можешь
pure|спокойно / можно
quaderno|тетрадь
qual|какой
quali|какие
quando|когда
riga|строка
ripeti|повтори
ritirare|забрать / получить
rose|розы
sa|он/она знает
sai|ты знаешь
sappiamo|мы знаем
sara|Сара
scatola|коробка
scendere|сойти
scritta|надпись
scritto|написано
scuola|школа
scuro|тёмный
seconda|вторая
secondo|второй
segnale|сигнал
si|возвратное местоимение
so|я знаю
spazio|место / пространство
spesa|покупки
spiegarmela|объяснить мне её
sportello|окно обслуживания
stadio|стадион
stanza|комната
stare|быть / оставаться
stazione|вокзал
studiare|учиться
subito|сразу
sveglia|будильник / будит (с si — просыпается)
sveglio|просыпаюсь (с mi)
tasca|карман
test|тест
testa|голова / человек (a testa)
toccare|трогать
trova|находит (с si — находится)
troviamo|находим (с ci — встречаемся)
usa|используй
usciamo|мы выходим
uscire|выходить
vado|я иду
verso|в сторону
vestiamo|одеваем (с ci — одеваемся)
via|улица
verdi|зелёные
chiusa|закрыта
destra|правая сторона
treno|поезд`;
const reviewed={"9205": "Faccio colazione a casa.|Я завтракаю дома.|fare home-location\nVado a scuola.|Я иду в школу.|andare loc\nSì, al bar vicino alla scuola.|Да, в баре рядом со школой.|contract-prep loc-phrase\nFacciamo una domanda.|Мы задаём вопрос.|fare\nSì, sulla prima pagina.|Да, на первой странице.|contract-prep ordinal\nQual è la casa di Anna?|Какой дом Анны?|qual possessive\nFaccio gli esercizi.|Я делаю упражнения.|fare def-plural\nNo, con un amico.|Нет, с другом.|with\nNo, oggi facciamo solo gli esercizi.|Нет, сегодня мы только делаем упражнения.|fare adverb\nFacciamo una pausa.|Делаем перерыв.|fare\nDieci minuti.|Десять минут.|number-count\nSì, due caffè, grazie.|Да, два кофе, спасибо.|number-count\nAnna fa la spesa.|Анна покупает продукты.|fare\nCompra pane e formaggio.|Она покупает хлеб и сыр.|present-are conjunction\nFaccio la lista per domani.|Я составляю список на завтра.|fare purpose\nFanno foto.|Они фотографируют.|fare\nIl monumento in piazza.|Памятник на площади.|loc\nSì, davanti al monumento.|Да, перед памятником.|loc-phrase contract-prep", "9206": "Leggo un libro.|Я читаю книгу.|ere\nSì, leggo in italiano.|Да, я читаю по-итальянски.|ere language\nNo, puoi spiegarmela?|Нет, можешь мне это объяснить?|clitic-inf modal\nNon capisco.|Я не понимаю.|isc neg\nNon capisco il binario.|Я не понимаю, с какого пути отправляется поезд.|isc neg\nLeggo tre.|Я читаю «три».|ere number-count\nMario dorme già.|Марио уже спит.|ire adverb\nNo, dorme nella stanza piccola.|Нет, он спит в маленькой комнате.|ire contract-prep\nSì, lo legge domani.|Да, он прочитает его завтра.|ere object future-present\nLeggo l’orario.|Я читаю расписание.|ere elision\nParte alle nove.|Отправляется в девять.|train clock\nSì, arriva alle dieci.|Да, прибывает в десять.|present-are clock\nCapiamo il cartello.|Мы понимаем указатель.|isc\nIndica l’uscita.|Он указывает на выход.|present-are elision\nA sinistra, verso l’uscita.|Налево, к выходу.|direction\nAdesso capisco.|Теперь я понимаю.|isc adverb\nPrendo il pezzo verde.|Беру зелёную деталь.|ere gender\nSì, lo leggo adesso.|Да, я сейчас это прочитаю.|ere object", "9207": "Sì, so leggere in italiano.|Да, я умею читать по-итальянски.|sapere language\nSì, c’è scritto Anna.|Да, написано «Анна».|written\nNo, il cognome non lo so pronunciare.|Нет, фамилию я не умею произносить.|sapere clitic-inf neg\nAnna sa parlare russo.|Анна умеет говорить по-русски.|sapere language\nSì, è vicino alla porta.|Да, она рядом с дверью.|loc-phrase contract-prep\nSì, la chiamo subito.|Да, я сразу её позову.|object-la present-are\nSo il codice.|Я знаю код.|sapere\nLa prima cifra è tre.|Первая цифра — три.|ordinal ess number-count\nDue, poi quattro.|Два, потом четыре.|number-count sequence\nSappiamo leggere in italiano.|Мы умеем читать по-итальянски.|sapere language\nSì: aprire la scatola.|Да: открыть коробку.|inf-command\nLeggiamo la seconda riga.|Читаем вторую строку.|ere ordinal\nSai parlare russo?|Ты умеешь говорить по-русски?|sapere question language\nDove si trova la palestra?|Где находится спортзал?|si-place question\nSì, a che ora inizia la partita?|Да, во сколько начинается матч?|question present-are clock\nNon sappiamo quando apre la banca.|Мы не знаем, когда открывается банк.|sapere embedded neg\nÈ sulla porta.|Он на двери.|contract-prep loc\nAlle nove, non alle otto.|В девять, не в восемь.|clock neg-ellipsis", "9208": "Mi piace la pizza.|Мне нравится пицца.|piacere\nSì, mi piace il formaggio.|Да, мне нравится сыр.|piacere\nSì, una pizza per due.|Да, одна пицца на двоих.|order\nMi piacciono i libri.|Мне нравятся книги.|piacere plural\nMi piacciono i fumetti.|Мне нравятся комиксы.|piacere plural\nIn italiano, così leggo un po’.|По-итальянски, так я немного читаю.|language ere sequence\nMi piace la musica.|Мне нравится музыка.|piacere\nSì, mi piace cucinare con la musica.|Да, мне нравится готовить под музыку.|piacere infinitive with\nNo, un po’ più bassa.|Нет, немного тише.|comparative intensity\nMi piace leggere.|Мне нравится читать.|piacere infinitive\nNo, preferisco i libri di carta.|Нет, я предпочитаю бумажные книги.|isc material\nSì, è nello zaino.|Да, она в рюкзаке.|contract-sp loc\nNon mi piace il blu.|Мне не нравится синий.|piacere neg\nMi piace il verde.|Мне нравится зелёный.|piacere\nNo, preferisco il verde scuro.|Нет, предпочитаю тёмно-зелёный.|isc gender\nTi piacciono i fiori?|Тебе нравятся цветы?|piacere question\nQuali fiori le piacciono?|Какие цветы нравятся ей?|piacere indirect-le question\nPrendiamo le rose bianche.|Берём белые розы.|ere agree-pl", "9209": "Vado al bar.|Я иду в бар.|andare contract-prep\nNo, al bar della piazza.|Нет, в бар на площади.|contract-prep di-contract\nDentro, vicino alla finestra.|Внутри, рядом с окном.|loc-phrase\nAndiamo alla stazione.|Мы идём на вокзал.|andare contract-prep\nNo, passiamo dal parco.|Нет, мы проходим через парк.|present-are-pl contract-prep\nSì, verso la stazione.|Да, в сторону вокзала.|direction loc\nVado alla posta.|Я иду на почту.|andare contract-prep\nSì, per un pacco.|Да, за посылкой.|purpose\nNo, è nella borsa.|Нет, он в сумке.|contract-prep loc\nIl biglietto è nello zaino.|Билет в рюкзаке.|contract-sp loc\nNo, nella tasca piccola.|Нет, в маленьком кармане.|contract-prep gender\nNo, viene lui da noi.|Нет, он сам к нам подойдёт.|present-irregular emphasis\nDella porta della casa.|О двери дома.|di-contract\nSì, la porta del giardino.|Да, дверь сада.|di-contract\nVicino al disegno della porta.|Рядом с рисунком двери.|loc-phrase di-contract\nAndiamo allo stadio.|Мы идём на стадион.|andare contract-sp\nNo, andiamo a piedi.|Нет, идём пешком.|andare fixed-motion\nSì, davanti all’ingresso nord.|Да, перед северным входом.|contract-sp loc-phrase", "9210": "Devo studiare italiano.|Мне нужно учить итальянский.|dovere infinitive\nSì, domani ho un test.|Да, завтра у меня тест.|avere time-word\nSì, domani al parco.|Да, завтра в парке.|time-word contract-prep\nDobbiamo portare il libro.|Нам нужно принести книгу.|dovere infinitive\nSì, un quaderno a testa.|Да, по одной тетради на каждого.|per-head number-count\nLa devo portare io.|Я должен её принести.|dovere clitic-modal emphasis\nDevo ritirare il pacco oggi.|Мне нужно забрать посылку сегодня.|dovere infinitive\nSì, lo sportello chiude alle sei.|Да, окно закрывается в шесть.|clock present-irregular\nDevo portare il documento.|Мне нужно принести документ.|dovere infinitive\nDeve compilare il modulo.|Он должен заполнить бланк.|dovere infinitive\nSì, sotto il nome.|Да, под именем.|loc\nDeve firmare in fondo.|Он должен подписать внизу.|dovere infinitive fixed-location\nDevi scendere qui.|Тебе нужно сойти здесь.|dovere infinitive\nNo, devi uscire dalla stazione.|Нет, тебе нужно выйти с вокзала.|dovere contract-sp\nL’uscita per il centro.|Выход в сторону центра.|purpose elision\nDobbiamo chiamare il proprietario.|Нам нужно позвонить владельцу.|dovere infinitive\nSì, prima di partire.|Да, перед отъездом.|before-inf\nDobbiamo chiedere l’indirizzo.|Нам нужно спросить адрес.|dovere infinitive", "9211": "Aspetta un minuto, per favore.|Подожди минуту, пожалуйста.|imperative-tu courtesy-chunk\nAspetta, cerco la chiave.|Подожди, я ищу ключ.|imperative-tu present-are\nSì, guarda sotto il tavolo.|Да, посмотри под столом.|imperative-tu loc\nNon parlare, per favore.|Не говори, пожалуйста.|negative-command courtesy-chunk\nSì, aspetta un momento.|Да, подожди немного.|imperative-tu\nSì, ora parla pure.|Да, теперь говори свободно.|imperative-tu pure\nLeggi la scritta, per favore.|Прочитай надпись, пожалуйста.|imperative-tu\nNo, leggi la prima riga.|Нет, прочитай первую строку.|imperative-tu ordinal\nSì, grazie. Accendi la luce.|Да, спасибо. Включи свет.|imperative-tu\nParla più forte, per favore.|Говори громче, пожалуйста.|imperative-tu comparative\nSì, ripeti il nome.|Да, повтори имя.|imperative-tu\nSì, leggi il numero piano.|Да, прочитай номер тихо.|imperative-tu manner\nAscolta il segnale.|Послушай сигнал.|imperative-tu\nNo, aspetta qui.|Нет, подожди здесь.|imperative-tu\nSì, passa adesso.|Да, проходи сейчас.|imperative-tu\nNon toccare la presa.|Не трогай розетку.|negative-command\nSì, usa quella.|Да, используй ту.|imperative-tu demonstrative\nLasciala stare, per favore.|Оставь её в покое, пожалуйста.|imperative-clitic courtesy-chunk", "9212": "Mi sveglio alle otto.|Я просыпаюсь в восемь.|reflexive-forms clock\nSì, mi alzo subito.|Да, я сразу встаю.|reflexive-forms\nNo, alle otto e mezza.|Нет, в половине девятого.|clock-half\nCi prepariamo a casa.|Мы готовимся дома.|reflexive-forms home-location\nPrima facciamo colazione.|Сначала завтракаем.|fare sequence\nCi vestiamo e usciamo.|Мы одеваемся и выходим.|reflexive-forms uscire conjunction\nMi alzo alle sei.|Я встаю в шесть.|reflexive-forms clock\nSì, prima mi lavo.|Да, сначала я умываюсь.|reflexive-forms sequence\nEsco alle sette.|Я выхожу в семь.|uscire clock\nCi laviamo le mani.|Мы моем руки.|reflexive-forms body\nNo, solo le mani.|Нет, только руки.|body\nSì, ci asciughiamo qui.|Да, вытираемся здесь.|reflexive-forms\nSara si sveglia alle sette.|Сара просыпается в семь.|reflexive-forms clock\nNo, si prepara con me.|Нет, она готовится со мной.|reflexive-forms with\nUsciamo alle sette e mezza.|Выходим в половине восьмого.|uscire clock-half\nDove ti prepari?|Где ты готовишься?|reflexive-forms question\nMi preparo in piscina.|Я готовлюсь в бассейне.|reflexive-forms loc\nCi troviamo davanti alla piscina.|Встречаемся перед бассейном.|reflexive-forms loc-phrase", "9213": "C’è un bar qui vicino?|Есть ли поблизости бар?|existential loc-phrase question\nÈ aperto adesso?|Он сейчас открыт?|ess-third gender question\nCome arrivo in piazza?|Как мне попасть на площадь?|question present-are loc\nCi sono due libri.|Здесь есть две книги.|existential number-count plural\nNo, sul tavolo ci sono solo i libri.|Нет, на столе только книги.|existential contract-prep\nC’è uno zaino sotto la sedia.|Под стулом есть рюкзак.|existential loc-phrase uno\nC’è una farmacia qui vicino.|Поблизости есть аптека.|existential loc-phrase\nNo, nella via dietro l’albergo.|Нет, на улице за гостиницей.|contract-prep loc-phrase\nSì, vicino alla porta.|Да, рядом с дверью.|loc-phrase\nCi sono due bancomat qui vicino.|Поблизости есть два банкомата.|existential number-count\nQuello vicino alla metro.|Тот, что возле метро.|demonstrative loc-phrase\nNo, c’è solo una persona.|Нет, там только один человек.|existential adverb\nCi sono un tavolo e una lampada.|Есть стол и лампа.|existential conjunction\nSì, sotto la finestra.|Да, под окном.|loc\nSì, sul tavolo c’è spazio.|Да, на столе есть место.|existential contract-prep\nC’è una biglietteria qui vicino?|Есть ли поблизости билетная касса?|existential loc-phrase question\nDov’è la macchina?|Где находится автомат?|where question\nSì, pago con la carta.|Да, плачу картой.|present-are with"};
const anchors={"9205":[[["Dove fai colazione?","Faccio colazione a casa.",["A casa faccio colazione.","Io faccio colazione a casa."]],["Che cosa fai dopo colazione?","Vado a scuola.",[]],["E domani facciamo colazione insieme?","Sì, al bar vicino alla scuola.",["Al bar vicino alla scuola."]]],[["Che cosa fate?","Facciamo una domanda.",["Noi facciamo una domanda."]],["È una domanda sul libro?","Sì, sulla prima pagina.",["Sulla prima pagina."]],["Che cosa non è chiaro?","Qual è la casa di Anna?",[]]],[["Che cosa fai la mattina al parco?","Faccio gli esercizi.",["Io faccio gli esercizi.","La mattina faccio gli esercizi.","Faccio esercizi."]],["Li fai da solo?","No, con un amico.",[]],["Oggi fate anche una corsa?","No, oggi facciamo solo gli esercizi.",[]]],[["Che cosa fate adesso?","Facciamo una pausa.",["Noi facciamo una pausa.","Adesso facciamo una pausa."]],["Quanto dura la pausa?","Dieci minuti.",[]],["Faccio un caffè anche per voi?","Sì, due caffè, grazie.",["Due caffè, grazie.","Sì, due caffè."]]],[["Che cosa fa Anna al supermercato?","Anna fa la spesa.",["Fa la spesa.","Anna fa la spesa al supermercato.","Al supermercato fa la spesa."]],["Che cosa compra per cena?","Compra pane e formaggio.",[]],["E tu che cosa fai?","Faccio la lista per domani.",[]]],[["Che cosa fanno quei due?","Fanno foto.",["Fanno delle foto.","Quei due fanno foto.","I due amici fanno delle foto."]],["Che cosa fotografano?","Il monumento in piazza.",[]],["Vuoi fare una foto con loro?","Sì, davanti al monumento.",["Davanti al monumento."]]]],"9206":[[["Che cosa fai?","Leggo un libro.",["Io leggo un libro.","Leggo."]],["Leggi in italiano?","Sì, leggo in italiano.",["Leggo in italiano."]],["Capisci questa parola?","No, puoi spiegarmela?",[]]],[["Capisci?","Non capisco.",["No, non capisco.","Non capisco l’annuncio."]],["Non capisci l’ora o il binario?","Non capisco il binario.",[]],["Sul tabellone leggi due o tre?","Leggo tre.",[]]],[["Dov’è Mario, posso salutarlo?","Mario dorme già.",["Dorme già.","Già dorme."]],["Dorme in questa stanza?","No, dorme nella stanza piccola.",["No, dorme nella piccola stanza."]],["Posso lasciargli un messaggio?","Sì, lo legge domani.",["Lo legge domani."]]],[["Chi controlla l’ora del treno?","Leggo l’orario.",["Io leggo l’orario.","Leggo l’orario del treno."]],["A che ora parte il treno?","Parte alle nove.",[]],["Leggi anche l’ora di arrivo?","Sì, arriva alle dieci.",["Arriva alle dieci."]]],[["Capite il cartello?","Capiamo il cartello.",["Sì, capiamo il cartello.","Sì, capiamo.","Noi capiamo il cartello."]],["Che cosa indica la freccia?","Indica l’uscita.",[]],["Andiamo a destra o a sinistra?","A sinistra, verso l’uscita.",[]]],[["Adesso è chiaro?","Adesso capisco.",["Sì, adesso capisco.","Ora capisco.","Sì, ora capisco."]],["Quale pezzo prendi per primo?","Prendo il pezzo verde.",[]],["E poi leggi il punto due?","Sì, lo leggo adesso.",["Lo leggo adesso."]]]],"9207":[[["Sai leggere in italiano?","Sì, so leggere in italiano.",["So leggere in italiano.","Sì, io so leggere in italiano."]],["Puoi leggere questo nome?","Sì, c’è scritto Anna.",["C’è scritto Anna."]],["Sai anche pronunciare il cognome?","No, il cognome non lo so pronunciare.",[]]],[["Chi sa parlare russo?","Anna sa parlare russo.",["Anna sa parlare il russo."]],["Sai dove si trova Anna?","Sì, è vicino alla porta.",["È vicino alla porta."]],["Puoi chiamarla per il nostro ospite?","Sì, la chiamo subito.",["La chiamo subito."]]],[["Sai il codice del portone?","So il codice.",["Sì, so il codice.","So il codice del portone."]],["Qual è la prima cifra?","La prima cifra è tre.",[]],["E dopo il tre?","Due, poi quattro.",[]]],[["Sapete leggere in italiano?","Sappiamo leggere in italiano.",["Sì, sappiamo leggere in italiano.","Noi sappiamo leggere in italiano."]],["Sapete leggere la prima riga?","Sì: aprire la scatola.",[]],["E adesso cosa facciamo?","Leggiamo la seconda riga.",[]]],[["Ti serve una mano con il nuovo giocatore?","Sai parlare russo?",["Tu sai parlare russo?","Sai parlare il russo?"]],["Sì. Che cosa vuole sapere il giocatore?","Dove si trova la palestra?",[]],["Vuole sapere anche l’ora?","Sì, a che ora inizia la partita?",["A che ora inizia la partita?"]]],[["Sapete quando apre la banca?","Non sappiamo quando apre la banca.",["No, non sappiamo quando apre.","Non sappiamo quando apre."]],["Sapete dov’è l’orario?","È sulla porta.",[]],["Allora, a che ora apre?","Alle nove, non alle otto.",[]]]],"9208":[[["Ti piace la pizza?","Mi piace la pizza.",["Sì, mi piace la pizza.","A me piace la pizza."]],["Ti piace quella con il formaggio?","Sì, mi piace il formaggio.",["Mi piace il formaggio."]],["La dividiamo?","Sì, una pizza per due.",["Una pizza per due."]]],[["Che cosa ti piace?","Mi piacciono i libri.",["A me piacciono i libri.","I libri mi piacciono."]],["Ti piacciono i romanzi o i fumetti?","Mi piacciono i fumetti.",[]],["In russo o in italiano?","In italiano, così leggo un po’.",[]]],[["Ti dà fastidio la musica?","Mi piace la musica.",["No, mi piace la musica.","La musica mi piace.","A me piace la musica."]],["Anche quando cucini?","Sì, mi piace cucinare con la musica.",["Mi piace cucinare con la musica."]],["La lascio così alta?","No, un po’ più bassa.",[]]],[["Come ti piace passare il tempo in treno?","Mi piace leggere.",["Mi piace leggere in treno.","A me piace leggere."]],["Ti piace leggere sul telefono?","No, preferisco i libri di carta.",[]],["Hai un libro per il viaggio?","Sì, è nello zaino.",["È nello zaino."]]],[["Ti piace il blu?","Non mi piace il blu.",["No, non mi piace il blu.","Il blu non mi piace."]],["Quale colore ti piace?","Mi piace il verde.",[]],["Prendiamo quello verde chiaro?","No, preferisco il verde scuro.",[]]],[["Quale dei due regali prendo?","Ti piacciono i fiori?",["A te piacciono i fiori?","I fiori ti piacciono?"]],["A me sì, ma il regalo è per mia madre.","Quali fiori le piacciono?",[]],["Le piacciono le rose. Rosse o bianche?","Prendiamo le rose bianche.",[]]]],"9209":[[["Dove vai?","Vado al bar.",["Io vado al bar.","Al bar."]],["Al bar della stazione?","No, al bar della piazza.",[]],["Ti aspetto dentro o fuori?","Dentro, vicino alla finestra.",[]]],[["Dove andate?","Andiamo alla stazione.",["Noi andiamo alla stazione.","Alla stazione."]],["Passate per il centro?","No, passiamo dal parco.",[]],["Dopo il parco, a destra?","Sì, verso la stazione.",["Verso la stazione."]]],[["Dove vai con quell’avviso?","Vado alla posta.",["Io vado alla posta.","Alla posta.","Vado all’ufficio postale."]],["Alla posta del centro?","Sì, per un pacco.",["Per un pacco."]],["Hai il documento nello zaino?","No, è nella borsa.",[]]],[["Dov’è il biglietto?","Il biglietto è nello zaino.",["È nello zaino.","Nello zaino."]],["Nella tasca grande?","No, nella tasca piccola.",["No, nella piccola tasca."]],["Lo porto al controllore?","No, viene lui da noi.",[]]],[["Di quale porta stiamo parlando?","Della porta della casa.",["Parliamo della porta della casa.","È la porta della casa.","La porta della casa."]],["Quella davanti al giardino?","Sì, la porta del giardino.",["La porta del giardino."]],["Dove metto il nome sulla pianta?","Vicino al disegno della porta.",[]]],[["Dove andate con quei biglietti?","Andiamo allo stadio.",["Noi andiamo allo stadio.","Allo stadio."]],["Ci andate in autobus?","No, andiamo a piedi.",[]],["Ci troviamo all’ingresso nord?","Sì, davanti all’ingresso nord.",["Davanti all’ingresso nord."]]]],"9210":[[["Vieni al parco?","Devo studiare italiano.",["Oggi devo studiare italiano.","Non posso, devo studiare italiano.","Devo studiare l’italiano."]],["Devi finire oggi?","Sì, domani ho un test.",["Domani ho un test."]],["Allora ci vediamo dopo il test?","Sì, domani al parco.",["Domani al parco."]]],[["Che cosa serve?","Dobbiamo portare il libro.",["Noi dobbiamo portare il libro.","Dobbiamo portare il libro a lezione."]],["Dobbiamo portare anche i quaderni?","Sì, un quaderno a testa.",["Un quaderno a testa."]],["E chi porta la mappa?","La devo portare io.",[]]],[["Possiamo passare domani?","Devo ritirare il pacco oggi.",["Oggi devo ritirare il pacco.","No, devo ritirare il pacco oggi."]],["Devi passare prima delle sei?","Sì, lo sportello chiude alle sei.",["Lo sportello chiude alle sei."]],["Che cosa devi portare?","Devo portare il documento.",[]]],[["Che cosa deve fare il cliente prima di andare allo sportello?","Deve compilare il modulo.",["Il cliente deve compilare il modulo.","Deve riempire il modulo."]],["Deve scrivere anche l’indirizzo?","Sì, sotto il nome.",["Sotto il nome."]],["E dove deve firmare?","Deve firmare in fondo.",[]]],[["È questa la mia fermata?","Devi scendere qui.",["Tu devi scendere qui.","Sì, devi scendere qui."]],["E devo cambiare treno?","No, devi uscire dalla stazione.",[]],["Quale uscita devo prendere?","L’uscita per il centro.",[]]],[["Che cosa fate prima di andare a vedere la casa?","Dobbiamo chiamare il proprietario.",["Noi dobbiamo chiamare il proprietario.","Prima dobbiamo chiamare il proprietario."]],["Dobbiamo chiamarlo adesso?","Sì, prima di partire.",["Prima di partire."]],["Che cosa dobbiamo chiedere?","Dobbiamo chiedere l’indirizzo.",[]]]],"9211":[[["Andiamo?","Aspetta un minuto, per favore.",["Aspetta un minuto.","Aspetta un attimo, per favore.","Per favore, aspetta un minuto.","Per favore, aspetta un attimo."]],["Che cosa manca?","Aspetta, cerco la chiave.",[]],["Guardo sotto il tavolo?","Sì, guarda sotto il tavolo.",["Guarda sotto il tavolo."]]],[["Posso parlare?","Non parlare, per favore.",["Per favore, non parlare.","Non parlare.","Non parlare adesso, per favore.","Per favore, non parlare adesso."]],["Devo aspettare qui?","Sì, aspetta un momento.",["Aspetta un momento."]],["La registrazione è finita?","Sì, ora parla pure.",["Ora parla pure."]]],[["Non vedi bene? Che faccio?","Leggi la scritta, per favore.",["Leggi la scritta.","Per favore, leggi la scritta."]],["Tutta la pagina?","No, leggi la prima riga.",[]],["C’è scritto «uscita». La vedi ora?","Sì, grazie. Accendi la luce.",["Grazie. Accendi la luce."]]],[["Mi senti?","Parla più forte, per favore.",["Parla più forte.","Per favore, parla più forte."]],["Così va meglio?","Sì, ripeti il nome.",["Ripeti il nome."]],["Il nome è Lia. Vuoi anche il numero?","Sì, leggi il numero piano.",["Leggi il numero piano."]]],[["Che cosa devo fare prima di passare?","Ascolta il segnale.",["Ascolta il segnale, per favore.","Per favore, ascolta il segnale."]],["Posso passare prima del segnale?","No, aspetta qui.",[]],["Adesso sento il segnale. Passo?","Sì, passa adesso.",["Passa adesso."]]],[["Posso toccare questa presa?","Non toccare la presa.",["Non toccare la presa, per favore.","Per favore, non toccare la presa."]],["Posso usare quella vicino alla porta?","Sì, usa quella.",["Usa quella."]],["E questa rotta?","Lasciala stare, per favore.",["Lasciala stare.","Per favore, lasciala stare."]]]],"9212":[[["A che ora ti svegli?","Mi sveglio alle otto.",["Di solito mi sveglio alle otto.","Mi sveglio alle otto di mattina.","Mi sveglio di solito alle otto."]],["Ti alzi subito?","Sì, mi alzo subito.",["Mi alzo subito."]],["Allora ci vediamo alle otto e dieci?","No, alle otto e mezza.",[]]],[["Dove vi preparate?","Ci prepariamo a casa.",["Noi ci prepariamo a casa.","A casa ci prepariamo."]],["Prima vi vestite o fate colazione?","Prima facciamo colazione.",[]],["E dopo colazione?","Ci vestiamo e usciamo.",[]]],[["A che ora ti alzi prima del lavoro?","Mi alzo alle sei.",["Io mi alzo alle sei.","Alle sei mi alzo.","Di solito mi alzo alle sei."]],["Ti lavi prima di fare colazione?","Sì, prima mi lavo.",["Prima mi lavo."]],["A che ora esci per aprire il negozio?","Esco alle sette.",[]]],[["Che cosa fate vicino al lavandino?","Ci laviamo le mani.",["Noi ci laviamo le mani.","Adesso ci laviamo le mani."]],["Vi lavate anche il viso?","No, solo le mani.",[]],["Avete un asciugamano?","Sì, ci asciughiamo qui.",["Ci asciughiamo qui."]]],[["La sveglia di Sara suona presto?","Sara si sveglia alle sette.",["Si sveglia alle sette.","Alle sette si sveglia Sara."]],["Si prepara da sola?","No, si prepara con me.",[]],["E a che ora uscite per correre?","Usciamo alle sette e mezza.",[]]],[["Ci troviamo prima dell’allenamento?","Dove ti prepari?",["Dove ti prepari per l’allenamento?"]],["Mi preparo a casa. E tu?","Mi preparo in piscina.",[]],["Allora dove ci troviamo?","Ci troviamo davanti alla piscina.",[]]]],"9213":[[["Buongiorno!","C’è un bar qui vicino?",["C’è un bar vicino?","Qui vicino c’è un bar?","Scusi, c’è un bar qui vicino?"]],["Sì, c’è un bar dietro la stazione.","È aperto adesso?",[]],["Quello no. Ce n’è un altro in piazza.","Come arrivo in piazza?",[]]],[["Che cosa c’è sul tavolo?","Ci sono due libri.",["Ci sono due libri sul tavolo.","Sul tavolo ci sono due libri."]],["C’è anche il quaderno di Marco?","No, sul tavolo ci sono solo i libri.",[]],["Dove posso cercare il quaderno?","C’è uno zaino sotto la sedia.",[]]],[["C’è una farmacia nei dintorni?","C’è una farmacia qui vicino.",["Sì, c’è una farmacia qui vicino.","Qui vicino c’è una farmacia.","C’è una farmacia vicino all’albergo."]],["È in questa via?","No, nella via dietro l’albergo.",[]],["C’è un’insegna verde?","Sì, vicino alla porta.",["Vicino alla porta."]]],[["Posso prelevare qui vicino?","Ci sono due bancomat qui vicino.",["Qui vicino ci sono due bancomat.","Ci sono due bancomat."]],["Quale dei due funziona?","Quello vicino alla metro.",[]],["C’è molta gente davanti?","No, c’è solo una persona.",[]]],[["Che cosa c’è per lavorare in camera?","Ci sono un tavolo e una lampada.",["In camera ci sono un tavolo e una lampada.","Ci sono una lampada e un tavolo.","Ci sono un tavolo e una lampada in camera."]],["Accanto al tavolo c’è una presa?","Sì, sotto la finestra.",["Sotto la finestra."]],["C’è spazio per il computer?","Sì, sul tavolo c’è spazio.",["Sul tavolo c’è spazio."]]],[["Le serve qualcosa?","C’è una biglietteria qui vicino?",["C’è una biglietteria vicino?","Scusi, c’è una biglietteria qui vicino?","Qui vicino c’è una biglietteria?"]],["Sì, ma è chiusa. C’è una macchina per i biglietti.","Dov’è la macchina?",[]],["Accanto all’uscita. Ha una carta?","Sì, pago con la carta.",["Pago con la carta."]]]]};
const sourcePairs=[[9101,[["io","я"],["tu","ты"],["lui","он"],["lei","она"],["noi","мы"],["voi","вы (несколько человек)"],["loro","они"]]],[9102,[["sì","да"],["no","нет"],["grazie","спасибо"],["prego","не за что"],["per favore","пожалуйста (просьба)"],["scusa","извини"]]],[9103,[["ciao","привет / пока"],["buongiorno","добрый день / доброе утро"],["buonasera","добрый вечер"],["buonanotte","спокойной ночи"],["arrivederci","до свидания"],["a presto","до скорой встречи"]]],[9104,[["zero","0"],["uno","1"],["due","2"],["tre","3"],["quattro","4"],["cinque","5"],["sei","6"],["sette","7"],["otto","8"],["nove","9"],["dieci","10"]]],[9105,[["undici","11"],["dodici","12"],["tredici","13"],["quattordici","14"],["quindici","15"],["sedici","16"],["diciassette","17"],["diciotto","18"],["diciannove","19"],["venti","20"]]],[1,[["casa","дом"],["cena","ужин"],["gelato","мороженое"],["spaghetti","спагетти"],["mamma","мама"],["nonno","дедушка"],["pizza","пицца"],["pesce","рыба"],["famiglia","семья"],["gnocchi","ньокки (клёцки)"]]],[9106,[["io sono","я есть"],["tu sei","ты есть"],["lui è","он есть"],["lei è","она есть"],["noi siamo","мы есть"],["voi siete","вы есть"],["loro sono","они есть"]]],[3,[["Mi chiamo","меня зовут"],["Come ti chiami?","как тебя зовут?"],["Piacere","приятно познакомиться"],["sono","я есть / они есть"],["sei","ты есть"],["è","он/она есть"],["siamo","мы есть"],["siete","вы есть"],["Parli inglese?","ты говоришь по-английски?"],["un po’","немного"]]],[2,[["Ciao","привет / пока"],["Buongiorno","добрый день / утро"],["Buonasera","добрый вечер"],["Buonanotte","доброй ночи"],["Per favore","пожалуйста (просьба)"],["Grazie","спасибо"],["Prego","пожалуйста / не за что"],["Scusi","извините (на «вы»)"],["Scusa","извини (на «ты»)"],["Sì","да"],["No","нет"]]],[4,[["zero","ноль"],["uno","один"],["due","два"],["tre","три"],["quattro","четыре"],["cinque","пять"],["sei","шесть"],["sette","семь"],["otto","восемь"],["nove","девять"],["dieci","десять"],["venti","двадцать"],["cento","сто"],["Quanto costa?","сколько стоит?"]]],[9204,[["ho","у меня есть"],["hai","у тебя есть"],["ha","у него/неё есть"],["abbiamo","у нас есть"],["avete","у вас есть"],["hanno","у них есть"]]],[9201,[["un libro","книга"],["una casa","дом"],["un amico","друг"],["una penna","ручка"],["nuovo","новый"],["nuova","новая"]]],[9202,[["parlo","я говорю"],["parli","ты говоришь"],["parla","он/она говорит"],["parliamo","мы говорим"],["italiano","итальянский язык"],["russo","русский язык"],["non","не"]]],[9203,[["studio","я учусь"],["studi","ты учишься"],["lavora","он/она работает"],["studiamo","мы учимся"],["oggi","сегодня"],["a casa","дома"]]],[9501,[["un biglietto","билет"],["solo andata","только в одну сторону"],["andata e ritorno","туда и обратно"],["il binario","путь, с которого отправляется поезд"],["parte","отправляется (о поезде)"],["a che ora","во сколько"],["dal binario","с пути (о поезде)"]]],[9001,[["pala","лопата"],["palla","мяч"],["sete","жажда"],["sette","семь"],["papà","папа"],["papa","папа римский"]]],[9002,[["chiesa","церковь"],["ghepardo","гепард"],["ragno","паук"],["aglio","чеснок"],["scelta","выбор"],["schiena","спина"]]],[9003,[["un ponte","мост"],["una notte","ночь"],["uno zaino","рюкзак"],["un orologio","часы"],["un’idea","идея"],["una lezione","урок"]]],[9004,[["una gonna blu","синяя юбка"],["un cappotto verde","зелёное пальто"],["una macchina nuova","новая машина"],["due case piccole","два маленьких дома"],["un film francese","французский фильм"]]],[9005,[["ascolto","я слушаю"],["cerchi","ты ищешь"],["cucina","он/она готовит"],["camminiamo","мы ходим пешком"],["aspettate","вы ждёте"],["ballano","они танцуют"]]],[9006,[["le finestre","окна"],["i quaderni","тетради"],["i fiori","цветы"],["le città","города"],["siamo pronti","мы готовы"],["siete gentili","вы любезны"]]],[9007,[["avere fame","хотеть есть"],["avere sete","хотеть пить"],["avere sonno","хотеть спать"],["avere fretta","спешить"],["avere paura","бояться"],["avere caldo","испытывать жару"]]],[5,[["lunedì","понедельник"],["martedì","вторник"],["mercoledì","среда"],["giovedì","четверг"],["venerdì","пятница"],["sabato","суббота"],["domenica","воскресенье"],["oggi","сегодня"],["domani","завтра"],["ieri","вчера"],["ora","час / сейчас"]]],[6,[["uomo","мужчина"],["donna","женщина"],["ragazzo","парень / мальчик"],["ragazza","девушка / девочка"],["bambino","ребёнок (мальчик)"],["madre","мама / мать"],["padre","папа / отец"],["fratello","брат"],["sorella","сестра"],["figlio","сын"],["figlia","дочь"],["amico","друг"],["amica","подруга"]]],[7,[["acqua","вода"],["caffè","кофе"],["tè","чай"],["pane","хлеб"],["formaggio","сыр"],["vino","вино"],["birra","пиво"],["latte","молоко"],["mela","яблоко"],["Vorrei","я хотел(а) бы"],["il conto","счёт"]]],[8,[["rosso","красный"],["blu","синий"],["verde","зелёный"],["giallo","жёлтый"],["nero","чёрный"],["bianco","белый"],["stanza","комната"],["tavolo","стол"],["sedia","стул"],["porta","дверь"],["finestra","окно"],["chiave","ключ"],["libro","книга"]]],[9205,[["faccio","я делаю"],["fai","ты делаешь"],["fa","он/она делает"],["facciamo","мы делаем"],["colazione","завтрак"],["una domanda","вопрос"]]],[9206,[["leggo","я читаю"],["leggi","ты читаешь"],["dormo","я сплю"],["dormi","ты спишь"],["capisco","я понимаю"],["capisci","ты понимаешь"]]],[9207,[["so","я знаю"],["sai","ты знаешь"],["sa","он/она знает"],["sappiamo","мы знаем"],["parlare","говорить"],["leggere","читать"]]],[9208,[["mi piace","мне нравится"],["ti piace","тебе нравится"],["mi piacciono","мне нравятся"],["la pizza","пицца"],["i libri","книги"],["la musica","музыка"]]],[9209,[["al bar","в бар / в баре"],["nel libro","в книге"],["della casa","дома (родительный падеж)"],["alla stazione","на вокзал / на вокзале"],["vado","я иду"],["andiamo","мы идём"]]],[9210,[["devo","я должен"],["devi","ты должен"],["deve","он/она должен"],["dobbiamo","мы должны"],["studiare","учиться"],["lavorare","работать"]]],[9211,[["parla","говори"],["leggi","читай"],["ascolta","слушай"],["aspetta","подожди"],["non parlare","не говори"],["per favore","пожалуйста"]]],[9212,[["mi sveglio","я просыпаюсь"],["mi alzo","я встаю"],["ti alzi","ты встаёшь"],["mi lavo","я умываюсь"],["ci prepariamo","мы готовимся"],["la mattina","утром"]]],[9213,[["c’è","есть (один предмет)"],["ci sono","есть (несколько предметов)"],["qui","здесь"],["vicino","рядом"],["un bar","бар"],["una stazione","вокзал"]]]];
const eq={"c'è":["есть (один предмет)"],"ci sono":["есть (несколько предметов)"],"città":["города","город"],"blu":["синий"],"sette":["7","семь"],"sei-num":["6","шесть"],"madre":["мама / мать"],"padre":["папа / отец"],"stivali":["ботинки","сапоги"],"papà":["папа"],"vorrei":["я хотел(а) бы"],"cucina-verb":["он/она готовит"],"naturale":["негазированная вода"],"mamma":["мама"]};
function matchingCourses(form,ru,aliasKey=form){const result=[];for(const [id,words] of sourcePairs)for(const [it,meaning] of words){if(norm(it)!==form)continue;if(meaning===ru||(eq[aliasKey]||[]).includes(meaning))result.push({lesson:id,it,ru:meaning});}for(const c of Object.values(A0?.concepts||{})){const w=c.course;if(!w||norm(w.it)!==form)continue;if(w.ru===ru||(eq[aliasKey]||[]).includes(w.ru))if(!result.some(x=>x.lesson===w.lesson&&x.it===w.it&&x.ru===w.ru))result.push({...w});}return result;}
for(const line of lexRows.trim().split('\n')){const [it,ru,note]=line.trim().split('|');const form=norm(it);if(lex[form]&&concepts[lex[form]].ru===ru)continue;lex[form]=add('a1c.l.'+form,it,ru,note||'',[],'lexical',matchingCourses(form,ru));}

const senses=Object.create(null);
function S(key,form,ru,explain){return senses[key]=add('a1c.l.'+key,form,ru,explain,[],'lexical',matchingCourses(norm(form),ru,key))}
S('leggi-command','leggi','читай','Повелительное tu; не утверждение «ты читаешь».');
S('parla-command','parla','говори','Повелительное tu; не «он/она говорит».');
S('mi-reflexive','mi','себя / возвратное mi','Mi сопровождает возвратный глагол первого лица: mi alzo.');
S('ci-reflexive','ci','себя / друг друга (мы)','Ci при возвратном глаголе первого лица множественного; ci troviamo — встречаемся.');
S('la-object','la','её','Краткое прямое дополнение женского рода перед глаголом.');
S('le-indirect','le','ей','Косвенное местоимение женского рода.');
S('carta-material','carta','бумага','Di carta — из бумаги.');
S('carta-payment','carta','банковская карта','Pagare con la carta — платить картой.');
S('sveglia-verb','sveglia','просыпается (si sveglia)','Возвратный глагол svegliarsi; не будильник.');
S('ora-now','ora','сейчас','Временное наречие; не час.');
S('testa-person','testa','на человека (a testa)','Устойчивое выражение, не часть тела в данном контексте.');
S('loro-person','loro','они / ними','Личное местоимение, не притяжательное.');
S('fa-faire','fa','он/она делает','В составе fare la spesa — делает покупки.');
S('fare-photo','fanno foto','они фотографируют','Устойчивое fare foto, форма loro fanno.');
S('si-place','si trova','находится','Trovarsi — находиться.');
S('mi-pleasure','mi','мне','Косвенное местоимение с piacere.');
const terms=Object.entries(lex).map(([form,id])=>({id,words:tokens(form)})).sort((a,b)=>b.words.length-a.words.length);
function reviewedLex(answer,tags,path){const words=tokens(answer),ids=[],missing=[];for(let i=0;i<words.length;){const w=words[i],next=words[i+1];let special=null,len=1;
const chunk=terms.find(x=>x.words.length>1&&x.id.startsWith('a1c.l.')&&x.words.every((z,j)=>words[i+j]===z));if(chunk){ids.push(chunk.id);i+=chunk.words.length;continue;}
if(w==='si'&&next==='trova'){special=senses['si-place'];len=2}
else if(w==='fanno'&&next==='foto'){special=senses['fare-photo'];len=2}
else if(w==='sei'&&tags.includes('clock'))special='a1b.l.sei-num';
else if(w==='leggi'&&tags.includes('imperative-tu'))special=senses['leggi-command'];
else if(w==='parla'&&tags.includes('imperative-tu'))special=senses['parla-command'];
else if(w==='mi'&&tags.includes('reflexive-forms'))special=senses['mi-reflexive'];
else if(w==='ci'&&tags.includes('reflexive-forms'))special=senses['ci-reflexive'];
else if(w==='mi'&&tags.includes('piacere'))special=senses['mi-pleasure'];
else if(w==='la'&&((path==='9210/1/2'&&i===0)||(path==='9207/1/2'&&next==='chiamo')))special=senses['la-object'];
else if(w==='le'&&tags.includes('indirect-le'))special=senses['le-indirect'];
else if(w==='carta'&&tags.includes('material'))special=senses['carta-material'];
else if(w==='carta'&&path==='9213/5/2')special=senses['carta-payment'];
else if(w==='sveglia'&&tags.includes('reflexive-forms'))special=senses['sveglia-verb'];
else if(w==='ora'&&path==='9211/1/2')special=senses['ora-now'];
else if(w==='testa'&&tags.includes('per-head'))special=senses['testa-person'];
else if(w==='fa'&&tags.includes('fare'))special=senses['fa-faire'];
else if(w==='loro'&&path==='9205/5/2')special='a1.l.loro';
if(special){ids.push(special);i+=len;continue;}const hit=terms.find(x=>x.words.every((z,j)=>words[i+j]===z));if(hit){ids.push(hit.id);i+=hit.words.length;}else missing.push(words[i++]);}return {ids:[...new Set(ids)],missing};}
function closure(required){const result=[],done=new Set();function visit(id){if(done.has(id))return;done.add(id);const c=concepts[id];if(!c)return;for(const dep of c.requires)visit(dep);result.push(id);}required.forEach(visit);return result;}
const data=Object.create(null),authorErrors=[];for(const id of order){const rows=reviewed[id].split('\n');if(rows.length!==18)authorErrors.push('authored row count '+id+':'+rows.length);data[id]=anchors[id].map((sc,slot)=>sc.map(([cue,answer,variants],ix)=>{const [anchored,translation,tagsText]=(rows[slot*3+ix]||'').split('|'),tags=(tagsText||'').split(' ').filter(Boolean),path=id+'/'+slot+'/'+ix;const lookup=reviewedLex(anchored||'',tags,path);if(anchored!==answer)authorErrors.push('author drift '+path+' '+anchored+' != '+answer);if(lookup.missing.length)authorErrors.push('missing semantic lexeme '+path+' '+lookup.missing.join(' '));const grams=tags.map(tag=>{if(!grammar[tag])authorErrors.push('missing grammar '+path+' '+tag);return grammar[tag]});if(!grams.length||!translation)authorErrors.push('no grammar/translation '+path);return {cue,answer,variants,translation,requires:[...grams,...lookup.ids]};}));}
function hasLesson(id){return Object.prototype.hasOwnProperty.call(data,id)}
function sourceSpec(id,slot,index,turn){const spec=data[id]?.[slot]?.[index];return spec&&turn&&spec.cue===turn.cue&&spec.answer===turn.answer&&JSON.stringify(spec.variants)===JSON.stringify(turn.variants||[])?spec:null;}
function validateGraph(){const errors=authorErrors.slice(),done=new Set(),pending=new Set();function visit(id){if(done.has(id))return;if(pending.has(id)){errors.push('cycle '+id);return;}const c=concepts[id];if(!c){errors.push('missing dependency '+id);return;}pending.add(id);for(const d of c.requires)visit(d);pending.delete(id);done.add(id);}for(const id of Object.keys(concepts))visit(id);return {errors};}
function validate(plans){const errors=validateGraph().errors.slice(),seen=new Set();let scenes=0,turns=0,alternatives=0;for(const {id,slot,plan} of plans||[]){if(!hasLesson(id))continue;const key=id+'/'+slot;if(seen.has(key)){errors.push('duplicate scene '+key);continue;}seen.add(key);scenes++;if(plan.dialogue.length!==3){errors.push('wrong turn count '+key);continue;}plan.dialogue.forEach((t,index)=>{turns++;const spec=sourceSpec(id,slot,index,t);if(!spec){errors.push('source mismatch '+key+'/'+index);return;}alternatives+=(t.variants||[]).length;for(const c of spec.requires)if(!concepts[c])errors.push('unknown prerequisite '+c);});}for(const id of order)for(let slot=0;slot<6;slot++)if(!seen.has(id+'/'+slot))errors.push('missing scene '+id+'/'+slot);return {errors,scenes,turns,alternatives,concepts:Object.keys(concepts).length,newConcepts:fresh.length};}
const evidence=Object.create(null);for(const c of Object.values(concepts)){if(c.kind!=='lexical')continue;const extra=fresh.includes(c.id)?[]:matchingCourses(norm(c.it),c.ru);evidence[c.id]=[...(c.courses||[]),...extra];}
function sourceKnown(id,state){const c=concepts[id];if(c?.kind!=='lexical')return false;return (evidence[id]||[]).some(w=>state?.lessons?.find(l=>l.id===w.lesson)?.words?.some(x=>norm(x.it)===norm(w.it)&&x.ru===w.ru&&(Number(x.lv)>0||!!state.introduced?.[String(x.it).normalize('NFC').toLowerCase()+'|'+String(x.ru)])));}
// Per-slot reviewed wrong alternatives: one row per original scene; each of
// its three cells is a contextual lexical/form contrast, not random inventory.
const reviewedContrast={"9205": "scuola/casa/parco\nlista/seconda/Mario\nfoto/Anna/foto\ndomanda/nove/tre\ncolazione/latte/oggi\nspesa/parco/dietro", "9206": "quaderno/russo/leggere\nleggo/orario/due\nlegge/grande/oggi\nlibro/otto/nove\nlibro/stazione/destra\nleggo/blu/domani", "9207": "russo/Mario/leggere\nitaliano/finestra/domani\ncognome/due/sette\nrusso/chiave/prima\nitaliano/stadio/pausa\nposta/finestra/dieci", "9208": "musica/pane/tre\nfiori/libri/russo\npizza/leggere/forte\ncucinare/musica/borsa\nverde/blu/blu\nlibri/libri/verdi", "9209": "scuola/stazione/porta\nposta/centro/bar\nbanca/libro/zaino\nborsa/grande/oggi\nfinestra/stazione/finestra\nparco/treno/stazione", "9210": "russo/oggi/oggi\nquaderno/libro/noi\ndomani/sette/libro\ndocumento/numero/portare\nuscire/scuola/stazione\nMario/domani/numero", "9211": "due/guarda/sedia\nleggere/due/leggi\nnumero/seconda/ascolta\npiano/numero/forte\nnumero/passa/aspetta\nleggere/guarda/presa", "9212": "nove/domani/nove\nscuola/pausa/facciamo\nsette/preparo/otto\nfiori/libri/laviamo\notto/noi/otto\nquando/casa/stazione", "9213": "posta/chiusa/stazione\ntre/fiori/borsa\nposta/stazione/finestra\ntre/stazione/due\nsedia/porta/sedia\nposta/stazione/documento"};
function prepare({id,slot,index,turn,state,prepared=new Set(),freeRecall=false}){
 const spec=sourceSpec(id,slot,index,turn);if(!spec||authorErrors.length)return null;
 const known=prepared instanceof Set?prepared:new Set(),isKnown=c=>known.has(c)||sourceKnown(c,state),canonical=closure(spec.requires),canonicalReady=canonical.every(isKnown);
 const bank=String(turn.answer).split(/\s+/).map(w=>w.replace(/^[.,!?;:«»„“”"…]+|[.,!?;:«»„“”"…]+$/gu,'')).filter(Boolean).map((w,i)=>({w,i,kind:'answer'}));
 // Deliberate reviewed phonological, lexical and grammatical contrast only.
 const accepted=new Set([turn.answer,...turn.variants||[]].flatMap(tokens)),taught=[];
 const candidates=reviewedContrast[id]?.split('\n')[slot]?.split('/')[index]?.split(',')||[];
 for(const form of candidates){const w=norm(form),c=lex[w];if(!c||tokens(w).length!==1||accepted.has(w)||bank.some(b=>norm(b.w)===w)||freeRecall&&canonicalReady&&!closure([c]).every(isKnown))continue;bank.push({w:form,i:bank.length,kind:'distractor',concept:c});taught.push(c);if(taught.length===2)break;}
 const required=closure(spec.requires.concat(taught)),pending=required.filter(c=>!isKnown(c)).map(c=>concepts[c]);
 return {id,slot,index,answer:turn.answer,translation:spec.translation,alternatives:(turn.variants||[]).slice(),required,pending,ready:pending.length===0,bank};
}
function acknowledge(plan,prepared=new Set()){const next=new Set(prepared instanceof Set?prepared:[]);if(plan&&Array.isArray(plan.pending))for(const c of plan.pending)if(concepts[c.id])next.add(c.id);return {ready:!!plan,prepared:next};}
for(const id of fresh){const c=concepts[id];Object.freeze(c.requires);for(const w of c.courses)Object.freeze(w);Object.freeze(c.courses);Object.freeze(c);}Object.freeze(concepts);
return Object.freeze({hasLesson,concepts,validateGraph,validate,prepare,acknowledge});
});
