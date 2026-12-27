/* Second source-ordered A1 batch: phonology, grammar, time, family, food and location.
 * Prior registries are read-only; exact original scene anchors and audio stay intact. */
(function(root,factory){const api=factory(root?.ItalianoA1,root?.ItalianoA0);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.ItalianoA1B2=api;})(typeof window==='object'?window:null,function(A1,A0){
'use strict';
const order=[9001,9002,9003,9004,9005,9006,9007,5,6,7,8];
const norm=t=>String(t||'').normalize('NFC').replace(/[’‘ʼ]/g,"'").trim().replace(/\s+/gu,' ').toLocaleLowerCase('it');
const tokens=t=>norm(t).match(/[\p{L}\p{M}]+(?:'[\p{L}\p{M}]+)*|[0-9]+/gu)||[];
const concepts=Object.assign(Object.create(null),A1?.concepts||{}),lex=Object.create(null),grammar=Object.create(null),fresh=[];
for(const c of Object.values(concepts)){if(c.kind==='lexical')lex[norm(c.it)]=c.id;else if(c.kind==='grammar')grammar[c.id.replace(/^a1\.g\./,'')]=c.id;}
function add(id,it,ru,explain,requires=[],kind='lexical',courses=[]){if(concepts[id])throw Error('duplicate '+id);concepts[id]={id,it,ru,explain,requires,kind,courses};fresh.push(id);return id;}
function G(key,it,ru,explain,deps=[]){return grammar[key]=add('a1b.g.'+key,it,ru,explain,deps.map(d=>grammar[d]||'missing:'+d),'grammar');}
G('geminate','pala / palla; sete / sette','долгота согласных','Двойная согласная произносится дольше и меняет смысл: pala — лопата, palla — мяч; sete — жажда, sette — семь.');
G('stress','papa / papà','ударение','Papa без письменного ударения — папа римский (pàpa); papà — папа, ударение на последнем слоге.');
G('ch-gh','ch / gh','твёрдые к / г','Перед e/i буква h сохраняет твёрдый звук: chiesa — кьеза, ghepardo — гепард. Без h c/g перед e/i звучат иначе.');
G('gn','gn','мягкое нь','Gn в ragno приблизительно «нь»: ра́ньо, один согласный звук.');
G('gli','gli','мягкое ль','Gli в aglio приблизительно «ль»: а́льо, не отдельное г + л.');
G('sc-sch','sc / sch','ш / ск','Sc перед e/i читается «ш» (scelta); sch перед e/i возвращает «ск» (schiena).');
G('uno','uno + z / s+согласная','особый мужской артикль','Перед z, s+согласной и рядом особых сочетаний употребляем uno: uno zaino. Un ponte, un orologio — обычный мужской артикль.',['article']);
G('un-elision',"un'idea / un orologio",'артикль перед гласной','Женское una сокращается до un’ перед гласной (un’idea); мужское un без апострофа (un orologio).',['article','elision']);
G('agree-pl','case piccole / cartelle verdi','согласование во множественном','Прилагательное меняет форму вместе с существительным: -a → -e, -o → -i, -e → -i. Blu не изменяется.',['gender','plural']);
G('agree-e','verde / verdi; francese / francesi','прилагательные на -e','Форма -e одинакова для мужского/женского ед. числа; множественное -i. Blu неизменяемо.',['gender']);
G('comparative','più + aggettivo','более / -ее','Più ставится перед прилагательным, которое всё равно согласуется: più piccolo, più grande.',['gender']);
G('demonstrative','quello / quella','тот / та','Quello мужского рода, quella женского; могут заменять ранее названный предмет. Questo — этот.',['gender']);
G('contract-prep','al / alla / sul / sulla / nel / nella','предлог + артикль','A+il=al, a+la=alla, su+il=sul, su+la=sulla, in+il=nel, in+la=nella; перед гласной nell’.',['article','loc']);
G('di-contract','della / del','di + артикль','Di + la = della; di + il = del. Выражает связь или происхождение, иногда деление на часть.',['article']);
G('loc-phrase','vicino a / sotto / davanti a / dietro','место относительно предмета','Vicino a — рядом с, sotto — под, davanti a — перед, dietro — за. A может слиться с артиклем.',['loc']);
G('direction','a destra / a sinistra / in basso','куда / где','A destra — направо, a sinistra — налево, in basso — внизу; учи как готовые выражения.',['loc']);
G('imperative','apri / porta','просьба к одному человеку','Apri — открой, porta — принеси. Это повелительная форма, не существительное porta (дверь).');
G('turn','tocca a me','моя очередь','Tocca a me — устойчивое выражение «моя очередь». Me здесь после предлога a.');
G('present-are-pl','aspettiamo / ballano / guardano','-are, множественное число','Noi → -iamo, voi → -ate, loro → -ano; i bambini guardano — дети смотрят.',['present-are']);
G('present-irregular','viene / vengono; resta / chiude','глаголы в настоящем','Venire: lui/lei viene, loro vengono; chiudere: chiude — регулярная форма глагола на -ere. Resta — остаётся, обычная третья форма restare.');
G('object-other','ti / mi','краткие объектные местоимения','Ti — тебя/тебе, mi — меня/мне; стоят перед личной формой: ti aspettiamo, mi fa paura.');
G('poss-article','mio / mia / mie / sua / suoi','притяжательные формы','Род/число согласуют с тем, чем владеют, не с владельцем; близкие родственники в ед. числе обычно без артикля (mia madre), множественные с артиклем (le mie sorelle). Loro — их, неизменяемо.',['possessive','gender']);
G('ess-siete','(voi) siete','вы есть','При обращении к нескольким людям используется siete.',['ess']);
G('ess-agreement','sono aperte / siamo pronti','согласование со связкой','После essere прилагательное согласуется с субъектом: finestre aperte, siamo pronti (муж./смеш.), pronte (жен.).',['ess','agree-pl']);
G('existential','c’è / ci sono','есть / находятся','C’è для одного предмета или человека; ci sono для нескольких. Не путай с обычным essere, когда предмет уже назван.',['ess']);
G('where','dov’è','где находится','Dove + è сокращается до dov’è. Ответ часто начинается с è + место.',['ess-third','loc']);
G('avere-state','ho fame / sete / sonno / fretta / paura / caldo','самочувствие и состояние','С этими существительными используется avere: ho fame — хочу есть, ho paura — боюсь, ho caldo — мне жарко. Не переводить дословно.',['avere']);
G('weather','fa freddo / fa caldo','погода / температура','Безличная форма fa описывает окружающую температуру. Ho caldo — мне жарко; fa caldo — жарко вокруг.');
G('fare-cause','mi fa paura','пугает меня','Fare + существительное: mi fa paura — вызывает у меня страх. Mi перед fa.',['object-other']);
G('intensity','molto / troppo / ancora','очень / слишком / ещё','Molto усиливает, troppo означает излишек, ancora — продолжение или повторение.');
G('day','lunedì / martedì / giovedì','дни недели','Названия дней недели пишутся с маленькой буквы. Без артикля — конкретный ближайший день; questo уточняет «этот».');
G('month','a settembre / alla fine di','месяцы и срок','A + название месяца означает в этом месяце; alla fine di — в конце.',['contract-prep']);
G('clock-half',"è l’una / sono le sei e mezza",'часы, половина часа','Для одного часа è l’una; для других sono le + число. E mezza — половина следующего часа, mezz’ora — полчаса.',['clock','ess']);
G('when','mattina / di sera / dopo pranzo','часть дня','Martedì mattina — во вторник утром; di sera — вечером; dopo pranzo — после обеда.',['time-word']);
G('agreement-phrase','va bene','подходит','Va bene — устойчивое согласие «подходит/хорошо».');
G('appointment','a nome di','на имя','A nome di + имя указывает, на чьё имя запись или заказ.');
G('names-pl','si chiamano','их зовут','Si chiamano — множественное число, si chiama — единственное.',['reflexive','present-are-pl']);
G('formal-command','lo dia a','передайте его','Dia — вежливая повелительная форма dare, lo — предмет перед глаголом.',['object']);
G('conditional-request','vorrei + предмет / infinito','я хотел(а) бы','Vorrei — вежливая форма желания, за ней предмет или инфинитив (vorrei provare). Это не обычное настоящее voglio.');
G('partitive','del pane / dell’acqua / un po’ di','немного неопределённого количества','Del/dell’ — часть неопределённого количества: del pane — хлеба, dell’acqua — воды. Un po’ di также обозначает небольшое количество.',['article','di-contract']);
G('quantity-container','bicchiere / bottiglia / mezzo litro','ёмкость и объём','Di после меры указывает содержимое: una bottiglia di latte. Da mezzo litro — объём пол-литра.',['number-count']);
G('order','per due / per tre persone','заказ на несколько человек','Per + число/люди указывает, на скольких рассчитан заказ.',['purpose','number-count']);
G('food-style','in coppetta / con limone / naturale','уточнение заказа','In coppetta — в стаканчике, con limone — с лимоном, naturale — негазированная вода.');
G('cook','cucina / prepariamo','готовить','Cucina здесь глагол «готовит», prepariamo — мы готовим. La cucina — уже существительное «кухня».',['present-are']);
G('room','la cucina / camera da letto','комнаты','La cucina — кухня, camera da letto — спальня. Это названия помещений.',['article']);
G('transport-chunk','in treno / per la gita','способ поездки','In treno — на поезде. Per la gita — для экскурсии.',['loc','purpose']);
G('neg-ellipsis','non stasera','не сегодня вечером','Non может отрицать отдельное обстоятельство в коротком ответе: domani, non stasera — завтра, не сегодня вечером.');
G('ordinal','il secondo / la prima','порядковое числительное','Secondo — второй, prima — первая; род согласуется с подразумеваемым предметом.',['gender']);
const lexRows=`acqua|вода
aglio|чеснок
ai|к / у (мн. м.)|A + i.
al|к / в (м.)|A + il.
alla|к / в (ж.)|A + la.
alto|высокий
anche|также / тоже
ancora|ещё
aperta|открыта
aperte|открыты (ж. мн.)
apri|открой
ascolto|я слушаю
aspettiamo|мы ждём
attraversiamo|мы пересекаем
ballano|они танцуют
balliamo|мы танцуем
bambini|дети|Множественное bambino.
basso|низкий
bene|хорошо
bianca|белая
blu|синий|Не изменяется по роду и числу.
borsa|сумка
bottiglia|бутылка
c'è|есть / находится|Ci + è.
caldo|жара / жарко|Ho caldo — мне жарко; fa caldo — жарко вокруг.
camera|комната
camminiamo|мы ходим пешком
cappotto|пальто
cartella|папка
cartelle|папки
case|дома|Множественное casa.
cerco|я ищу
chiamano|называют
chiesa|церковь
chiude|закрывается
ci|там / здесь|Ci sono — есть несколько.
cioccolato|шоколад
città|города / город|Не меняется во множественном числе, ударение à.
commedia|комедия
coppetta|стаканчик для десерта
corto|короткий
cucina|кухня|В ответе о комнате.
cuffie|наушники
 d'acqua|воды|Di перед acqua сокращается.
davanti|перед
dell'acqua|воды|Часть неопределённого количества.
della|от / из (ж.)|Di + la.
destra|правая сторона
 dia|передайте|Вежливая повелительная форма dare.
dietro|за
 divano|диван
donna|женщина
dopo|после
dov'è|где находится|Dove + è.
fa|делает / бывает|Fa caldo — жарко; mi fa paura — пугает меня.
fame|голод
figlia|дочь
film|фильм|Неизменяемое существительное.
fine|конец
finestra|окно
finestre|окна|Множественное finestra.
fiori|цветы|Множественное fiore.
formaggio|сыр
francese|французский|Мужской и женский ед. число одинаковы.
freddo|холод / холодно
fretta|спешка
fuori|снаружи
 gelato|мороженое
gentili|любезные
 ghepardo|гепард
giorni|дни
giovedì|четверг
gita|экскурсия
 gli|определённый артикль (м. мн.)|Перед гласной и особыми сочетаниями.
gonna|юбка
grande|большой / большая|Одинаковая форма ед. числа.
guardano|они смотрят
italiana|итальянская
l'una|час дня / ночи|В обозначении времени один час.
l'uscita|выход
latte|молоко
letto|кровать
lezione|урок
Lia|Лия
limone|лимон
litro|литр
Lucca|Лукка
ma|но
macchina|машина
madre|мать
madri|матери|Множественное madre.
mamma|мама
martedì|вторник
mattina|утро
mela|яблоко
mensola|полка
mezz'ora|полчаса|Mezza + ora с апострофом.
mezza|половина / половина часа
mezzo|половина (м.)
mia|моя
mie|мои (ж. мн.)
molto|очень / много
museo|музей
musica|музыка
naturale|негазированная|Здесь о воде.
nel|в (м.)|In + il.
nell'armadio|в шкафу|In + l’armadio.
nella|в (ж.)|In + la.
neri|чёрные (м. мн.)
noi|мы
nome|имя
notte|ночь
orologio|часы
padre|отец
padri|отцы
pala|лопата|Одна l.
palla|мяч|Двойная ll, долгая согласная.
pane|хлеб
panino|сэндвич / булочка
papa|папа римский|Ударение на первом слоге.
papà|папа|Ударение на последнем слоге.
parco|парк
paura|страх
persone|люди|Множественное persona.
piatti|тарелки / блюда
piccola|маленькая
piccole|маленькие (ж. мн.)
piedi|ноги / ступни
Pisa|Пиза
pizza|пицца
più|более / ещё
ponte|мост
porta|дверь|В ответах о части здания.
pranzo|обед
prepariamo|мы готовим
prima|первая / перед / сначала|Смысл зависит от конструкции.
pronte|готовые (ж. мн.)
pronti|готовые (м. / смеш. мн.)
provare|попробовать / примерить
quaderni|тетради
quella|та (ж.)
quello|тот (м.)
questo|этот (м.)
radio|радио
ragno|паук
resta|остаётся
Rosa|Роза
rosso|красный
sabato|суббота
sala|зал
scelta|выбор
schiena|спина
secondo|второй
sedia|стул
sete|жажда|Одна t.
sette|семь|Двойная tt.
settembre|сентябрь
siete|вы есть
sinistra|левая сторона
sonno|сонливость
sorella|сестра
sorelle|сёстры
sotto|под
spaghetti|спагетти
stasera|сегодня вечером
stivali|ботинки / сапоги
sua|его / её (ж.)
sul|на (м.)|Su + il.
sulla|на (ж.)|Su + la.
suoi|его / её (м. мн.)
tavolo|стол
ti|тебя / тебе
tocca|наступает очередь
troppo|слишком
tutti|все
tè|чай|С ударением è.
un'idea|идея|Женский артикль с апострофом.
uno|один / артикль uno
vaso|ваза / горшок
vengono|они приходят
verde|зелёный / зелёная
verdi|зелёные
vetro|стекло
vicino|рядом
viene|он/она приходит
vorrei|я хотел(а) бы
zaino|рюкзак
zuppa|суп
accanto|рядом
 a destra|направо
 a sinistra|налево
 in basso|внизу
 tocca a me|моя очередь
 un ponte|мост
 una notte|ночь
 uno zaino|рюкзак
 un orologio|часы
 una lezione|урок
 una gonna blu|синяя юбка
 un cappotto verde|зелёное пальто
 una macchina nuova|новая машина
 due case piccole|два маленьких дома
 un film francese|французский фильм
 le finestre|окна
 i quaderni|тетради
 i fiori|цветы
 le città|города
 siamo pronti|мы готовы
 siete gentili|вы любезны
 a nome di|на имя
 alla fine di|в конце
 dopo pranzo|после обеда
 di sera|вечером
 va bene|подходит
 si chiamano|их зовут
 ci sono|есть / находятся (мн.)
 in coppetta|в стаканчике
 a settembre|в сентябре
 camera da letto|спальня
 vicino a|рядом с
 ho sete|хочу пить
 ho fame|хочу есть
 ho paura|боюсь
 ho caldo|мне жарко
 abbiamo sonno|мы хотим спать
 abbiamo fretta|мы спешим
 fa freddo|холодно
 fa caldo|жарко
 mi fa paura|пугает меня
 per due|на двоих
ottobre|октябрь
uomo|мужчина
rossa|красная
frizzante|газированная вода
cono|рожок для мороженого
lungo|длинный`;
// Exact response, contextual Russian meaning, explicitly reviewed grammar/phonology.
const reviewed={
9001:`Palla.|Мяч.|geminate
No, palla.|Нет, мяч.|affirm geminate
Piccola, grazie.|Маленький, спасибо.|gender polite
Papà.|Папа.|stress
No, papà.|Нет, папа.|affirm stress
Mamma.|Мама.|geminate
Sete.|Жажда.|geminate
No, ho sete.|Нет, я хочу пить.|affirm avere-state geminate
Una, grazie.|Одну, спасибо.|article polite
Sette.|Семь.|geminate number-count
No, sette.|Нет, семь.|affirm geminate
Sette. Tocca a me.|Семь. Моя очередь.|geminate turn
Pala.|Лопата.|geminate
No, la pala.|Нет, лопата.|affirm article geminate
Due, grazie.|Две, спасибо.|number-count polite
Papa.|Папа римский.|stress
No, papa.|Нет, папа римский.|affirm stress
Papà.|Папа.|stress`,
9002:`Chiesa.|Церковь.|ch-gh
A destra.|Направо.|direction
No, a sinistra.|Нет, налево.|affirm direction
Aglio.|Чеснок.|gli
Una, grazie.|Одну, спасибо.|article polite
No, ho già gli spaghetti.|Нет, у меня уже есть спагетти.|affirm avere adverb def-plural
Ghepardo.|Гепард.|ch-gh
Sì, lo vedo.|Да, я его вижу.|affirm object
Due.|Два.|number-count
Ragno.|Паук.|gn
Sul vetro.|На стекле.|contract-prep
Apri la finestra, per favore.|Открой окно, пожалуйста.|imperative article polite
Scelta.|Выбор.|sc-sch
Due.|Два.|number-count
Il secondo.|Второй.|ordinal article
Schiena.|Спина.|sc-sch
La schiena.|Спина.|article sc-sch
In basso.|Внизу.|direction`,
9003:`Uno zaino.|Рюкзак.|uno
Piccolo, grazie.|Маленький, спасибо.|gender polite
Sì, lo prendo.|Да, я его беру.|affirm object
Un orologio.|Часы.|un-elision
Sì, grazie.|Да, спасибо.|affirm polite
Più piccolo, per favore.|Поменьше, пожалуйста.|comparative polite
Un ponte.|Мост.|article
Prima della chiesa.|Перед церковью.|loc-phrase di-contract
Attraversiamo il ponte.|Мы пересекаем мост.|present-are-pl article
Una notte.|Одна ночь.|article number-count
Per due persone.|Для двух человек.|order number-count plural
Sì, alle sette.|Да, в семь.|affirm clock
Un’idea.|Идея.|un-elision
Per la gita.|Для экскурсии.|purpose article transport-chunk
In treno.|На поезде.|transport-chunk
Una lezione.|Одно занятие.|article
Per due.|Для двоих.|order
Sì, alle tre.|Да, в три часа.|affirm clock`,
9004:`Una macchina nuova.|Новая машина.|gender
Una macchina piccola.|Маленькая машина.|gender
Sì, vorrei provare quella verde.|Да, я хотел бы попробовать ту зелёную.|affirm conditional-request demonstrative agree-e
Due case piccole.|Два маленьких дома.|agree-pl number-count
Vicino al parco.|Рядом с парком.|loc-phrase contract-prep
La casa grande va qui.|Большой дом ставится здесь.|article gender loc
Una gonna blu.|Синяя юбка.|agree-e article
No, è piccola.|Нет, она маленькая.|affirm ess-third gender
Sì, una gonna blu più grande.|Да, синяя юбка побольше.|affirm article agree-e comparative
Un cappotto verde.|Зелёное пальто.|article agree-e
Quello corto, per favore.|То короткое, пожалуйста.|demonstrative gender polite
Sì, fuori fa freddo.|Да, на улице холодно.|affirm weather
Un film francese.|Французский фильм.|article agree-e
La commedia francese.|Французская комедия.|article agree-e
Due biglietti, grazie.|Два билета, спасибо.|number-count plural polite
Due cartelle verdi.|Две зелёные папки.|agree-pl number-count
La cartella verde piccola.|Маленькая зелёная папка.|article agree-e gender
Sul tavolo vicino alla porta.|На столе рядом с дверью.|contract-prep loc-phrase`,
9005:`Non ascolto la radio.|Я не слушаю радио.|neg present-are article
Ascolto musica italiana.|Я слушаю итальянскую музыку.|present-are gender
Sì, ascolto con le cuffie.|Да, я слушаю в наушниках.|affirm present-are with def-plural
Sì, camminiamo tutti i giorni.|Да, мы гуляем каждый день.|affirm present-are-pl def-plural
Camminiamo al parco.|Мы гуляем в парке.|present-are-pl contract-prep
Sì, ti aspettiamo al parco.|Да, мы ждём тебя в парке.|affirm present-are-pl object-other contract-prep
Cerco l’uscita.|Я ищу выход.|present-are elision
Sì, ma è chiusa.|Да, но она закрыта.|affirm state
Sì, quella è aperta.|Да, та открыта.|affirm demonstrative ess-third gender
Laura cucina.|Лаура готовит.|cook
No, cucina la zuppa.|Нет, она готовит суп.|affirm cook article
Prepariamo il pane.|Мы готовим хлеб.|cook present-are-pl article
Non aspettiamo qui.|Мы не ждём здесь.|neg present-are-pl loc
Aspettiamo nella sala grande.|Мы ждём в большом зале.|present-are-pl contract-prep gender
No, la porta resta chiusa.|Нет, дверь остаётся закрытой.|affirm article present-irregular gender
Ballano.|Они танцуют.|present-are-pl
No, i bambini guardano.|Нет, дети смотрят.|affirm present-are-pl def-plural
Balliamo anche noi.|Мы тоже танцуем.|present-are-pl pronouns`,
9006:`Le finestre sono aperte.|Окна открыты.|def-plural ess-loro ess-agreement
Sono aperte due finestre.|Два окна открыты.|ess-loro ess-agreement number-count
No, solo quella vicino alla porta.|Нет, только то окно рядом с дверью.|affirm adverb demonstrative loc-phrase contract-prep
Siamo pronti.|Мы готовы.|ess-noi ess-agreement
Sì, sono pronte.|Да, они готовы.|affirm ess-loro ess-agreement
Sono nella mia borsa.|Они в моей сумке.|ess-loro contract-prep poss-article
I quaderni sono nell’armadio.|Тетради в шкафу.|def-plural ess-loro contract-prep
No, due sono sul tavolo.|Нет, две на столе.|affirm number-count ess-loro contract-prep
Sì, ora ci sono tutti.|Да, теперь все есть.|affirm existential
I fiori sono sul tavolo.|Цветы на столе.|def-plural ess-loro contract-prep
No, sono nel vaso grande.|Нет, они в большой вазе.|affirm ess-loro contract-prep gender
Sì, è vicino alla finestra.|Да, она рядом с окном.|affirm ess-third loc-phrase contract-prep
Sono due città.|Это два города.|ess-loro number-count plural
Sono Pisa e Lucca.|Это Пиза и Лукка.|ess-loro conjunction
La prima è Pisa.|Первый город — Пиза.|ordinal ess-third article
Siete molto gentili.|Вы очень любезны.|ess-siete agree-pl intensity
Sì, ma dov’è l’uscita?|Да, но где выход?|affirm where elision
Sì, sono aperte.|Да, они открыты.|affirm ess-loro ess-agreement`,
9007:`Ho sete.|Я хочу пить.|avere-state
Acqua, per favore.|Воды, пожалуйста.|polite
No, ho ancora sete.|Нет, я всё ещё хочу пить.|affirm avere-state intensity
Abbiamo sonno.|Мы хотим спать.|avere-state
Sì, abbiamo molto sonno.|Да, мы очень хотим спать.|affirm avere-state intensity
Sì, domani, non stasera.|Да, завтра, не сегодня вечером.|affirm time-word neg-ellipsis
Ho fame.|Я хочу есть.|avere-state
Un panino, per favore.|Сэндвич, пожалуйста.|article polite
Sì, vorrei dell’acqua.|Да, я хотел бы воды.|affirm conditional-request partitive
Abbiamo fretta.|Мы спешим.|avere-state
Sì, ma dov’è il treno?|Да, но где поезд?|affirm where article
No, solo uno zaino.|Нет, только один рюкзак.|affirm adverb uno
Ho paura.|Мне страшно.|avere-state
Sì, è troppo alto.|Да, он слишком высокий.|affirm ess-third gender intensity
Sì, quello non mi fa paura.|Да, этого я не боюсь.|affirm demonstrative neg fare-cause
Ho caldo.|Мне жарко.|avere-state
No, fuori fa più caldo.|Нет, на улице жарче.|affirm weather comparative
Sì, vicino alla porta.|Да, около двери.|affirm loc-phrase contract-prep`,
5:`Domani è martedì.|Завтра вторник.|time-word ess-third day
Martedì mattina.|Во вторник утром.|day when
Alle dieci, grazie.|В десять, спасибо.|clock polite
È l'una.|Сейчас час.|clock-half
Mezz’ora.|Полчаса.|clock-half
Sì, davanti al museo.|Да, перед музеем.|affirm loc-phrase contract-prep
Giovedì.|Четверг.|day
Questo giovedì.|В этот четверг.|day demonstrative
Dopo pranzo, alle tre.|После обеда, в три часа.|when clock
Sì, alle tre va bene.|Да, в три подходит.|affirm clock agreement-phrase
Per domani, grazie.|На завтра, спасибо.|purpose time-word polite
A nome di Anna.|На имя Анны.|appointment
A settembre.|В сентябре.|month
Alla fine di settembre.|В конце сентября.|month
Sabato mattina.|В субботу утром.|day when
Chiude alle sette di sera.|Закрывается в семь вечера.|present-irregular clock when
Sono le sei e mezza.|Сейчас половина седьмого.|clock-half
No, solo mezz’ora.|Нет, только полчаса.|affirm adverb clock-half`,
6:`È la figlia di Anna.|Это дочь Анны.|ess-third article possessive
È il fratello di Anna.|Это брат Анны.|ess-third article possessive
Sua madre, Anna.|Её/его мама, Анна.|poss-article
Sono le mie sorelle.|Это мои сёстры.|ess-loro poss-article def-plural
Si chiamano Lia e Rosa.|Их зовут Лия и Роза.|names-pl conjunction
Viene mia sorella Rosa.|Приходит моя сестра Роза.|present-irregular poss-article
Sono le madri.|Это матери.|ess-loro def-plural
È la donna con la borsa verde.|Это женщина с зелёной сумкой.|ess-third article with agree-e
Sì, lo dia a sua madre.|Да, передайте его её матери.|affirm formal-command poss-article
Ci sono due bambini.|Есть двое детей.|existential number-count plural
No, sono amici.|Нет, они друзья.|affirm ess-loro plural
Vengono i loro padri.|Приходят их отцы.|present-irregular def-plural possessive
È mio padre.|Это мой отец.|ess-third poss-article
È mia madre.|Это моя мать.|ess-third poss-article
No, a casa di mia sorella.|Нет, дома у моей сестры.|affirm loc poss-article possessive
Prendo un libro.|Я беру книгу.|article
È per mio fratello.|Это для моего брата.|ess-third purpose poss-article
Sì, con un biglietto.|Да, с открыткой.|affirm with article`,
7:`Vorrei un tè, per favore.|Я хотел бы чай, пожалуйста.|conditional-request article polite
Con limone, grazie.|С лимоном, спасибо.|with polite food-style
Sì, una mela.|Да, одно яблоко.|affirm article
Vorrei una mela e un bicchiere d'acqua.|Я хотел бы яблоко и стакан воды.|conditional-request article conjunction quantity-container
Una mela verde, grazie.|Зелёное яблоко, спасибо.|article agree-e polite
Naturale, per favore.|Негазированную, пожалуйста.|food-style polite
Vorrei una bottiglia di latte.|Я хотел бы бутылку молока.|conditional-request article quantity-container
Da mezzo litro.|Объёмом пол-литра.|quantity-container
Sì, anche del pane.|Да, ещё хлеба.|affirm partitive
No, una pizza, per favore.|Нет, одну пиццу, пожалуйста.|affirm article polite
Sì, due piatti, per favore.|Да, две тарелки, пожалуйста.|affirm number-count plural polite
Acqua per due.|Вода на двоих.|order
Un po’ di pane, per favore.|Немного хлеба, пожалуйста.|partitive polite
Sì, un po’ di formaggio.|Да, немного сыра.|affirm partitive
Per tre persone.|На троих.|order number-count plural
Vorrei un gelato, per favore.|Я хотел бы мороженое, пожалуйста.|conditional-request article polite
In coppetta, per favore.|В стаканчике, пожалуйста.|food-style polite
Cioccolato, grazie.|Шоколадное, спасибо.|food-style polite`,
8:`È sul tavolo.|Она на столе.|ess-third contract-prep
Sul tavolo piccolo.|На маленьком столе.|contract-prep gender
No, sotto il libro rosso.|Нет, под красной книгой.|affirm loc-phrase article gender
Il libro rosso è sulla sedia.|Красная книга на стуле.|article gender ess-third contract-prep
Sul tavolo vicino alla finestra.|На столе рядом с окном.|contract-prep loc-phrase
Porta il libro rosso.|Принеси красную книгу.|imperative article gender
Il divano verde è vicino alla finestra.|Зелёный диван рядом с окном.|article agree-e ess-third loc-phrase contract-prep
Accanto al divano verde.|Рядом с зелёным диваном.|loc-phrase contract-prep agree-e
No, è vicino alla porta.|Нет, это рядом с дверью.|affirm ess-third loc-phrase contract-prep
Gli stivali neri sono sotto la sedia.|Чёрные ботинки под стулом.|def-plural agree-pl ess-loro loc-phrase article
No, sotto la sedia bianca.|Нет, под белым стулом.|affirm loc-phrase article gender
Sì, è sulla mensola.|Да, это на полке.|affirm ess-third contract-prep
La cucina è dietro la porta blu.|Кухня за синей дверью.|room ess-third loc-phrase article agree-e
C’è la camera da letto.|Есть спальня.|existential room article
Sul tavolo in cucina.|На столе в кухне.|contract-prep room loc
È davanti alla porta.|Это перед дверью.|ess-third loc-phrase contract-prep
No, davanti alla porta blu.|Нет, перед синей дверью.|affirm loc-phrase contract-prep agree-e
Sì, vicino ai suoi piedi.|Да, рядом с его/её ногами.|affirm loc-phrase contract-prep poss-article`};
const anchors={"5":[[["Che giorno è domani?","Domani è martedì.",["Martedì.","È martedì."]],["Martedì mattina o pomeriggio?","Martedì mattina.",[]],["Alle nove o alle dieci?","Alle dieci, grazie.",["Alle dieci."]]],[["Scusi, che ore sono?","È l'una.",["È l'una in punto.","È l'una del pomeriggio."]],["Il museo apre all’una e mezza. Quanto manca?","Mezz’ora.",[]],["Ci vediamo qui all’una e mezza?","Sì, davanti al museo.",["Davanti al museo."]]],[["Mercoledì non ci siamo. Il giorno dopo?","Giovedì.",["Giovedì va bene.","Il giorno dopo è giovedì."]],["Questo giovedì o quello dopo?","Questo giovedì.",[]],["Ci vediamo prima o dopo pranzo?","Dopo pranzo, alle tre.",[]]],[["Abbiamo posto alle tre. Le va bene?","Sì, alle tre va bene.",["Alle tre va bene.","Sì, alle tre."]],["Per oggi o per domani?","Per domani, grazie.",["Per domani."]],["A che nome segno l’appuntamento?","A nome di Anna.",[]]],[["In che mese c’è la fiera del libro?","A settembre.",["La fiera è a settembre.","È a settembre."]],["All’inizio o alla fine del mese?","Alla fine di settembre.",[]],["Andiamo sabato o domenica?","Sabato mattina.",[]]],[["A che ora chiude il negozio?","Chiude alle sette di sera.",["Alle sette di sera.","Il negozio chiude alle sette di sera."]],["E adesso che ore sono?","Sono le sei e mezza.",[]],["Abbiamo ancora un’ora?","No, solo mezz’ora.",[]]]],"6":[[["Chi è la bambina con Anna?","È la figlia di Anna.",["La figlia di Anna.","È sua figlia, la figlia di Anna."]],["E il ragazzo accanto a loro?","È il fratello di Anna.",[]],["Chi porta a casa la bambina?","Sua madre, Anna.",[]]],[["Chi sono queste ragazze?","Sono le mie sorelle.",["Queste sono le mie sorelle.","Loro sono le mie sorelle."]],["Come si chiamano?","Si chiamano Lia e Rosa.",[]],["Chi delle due viene con noi?","Viene mia sorella Rosa.",[]]],[["Chi sono queste donne?","Sono le madri.",["Le madri.","Sono le mamme.","Le mamme."]],["Qual è la madre di Luca?","È la donna con la borsa verde.",[]],["Le porto il quaderno di Luca?","Sì, lo dia a sua madre.",["Lo dia a sua madre."]]],[["Quanti bambini ci sono qui?","Ci sono due bambini.",["Due bambini.","Qui ci sono due bambini."]],["Sono fratelli?","No, sono amici.",[]],["Chi viene a prenderli?","Vengono i loro padri.",[]]],[["Chi è l’uomo nella foto?","È mio padre.",["Lui è mio padre.","È il mio papà."]],["E chi è la donna vicino a lui?","È mia madre.",[]],["La foto è a casa tua?","No, a casa di mia sorella.",[]]],[["Uno o due libri?","Prendo un libro.",["Un libro, per favore.","Un libro.","Per favore, un libro."]],["È per lei o per un regalo?","È per mio fratello.",[]],["Vuole il pacco regalo?","Sì, con un biglietto.",["Con un biglietto."]]]],"7":[[["Che cosa prende?","Vorrei un tè, per favore.",["Un tè, per favore.","Prendo un tè, grazie.","Vorrei un tè.","Per favore, vorrei un tè.","Per favore, un tè."]],["Con latte o con limone?","Con limone, grazie.",["Con limone."]],["Vuole anche qualcosa da mangiare?","Sì, una mela.",["Una mela."]]],[["Che cosa desidera?","Vorrei una mela e un bicchiere d'acqua.",["Una mela e un bicchiere d'acqua, per favore.","Vorrei un bicchiere d'acqua e una mela.","Per favore, una mela e un bicchiere d'acqua."]],["Una mela rossa o verde?","Una mela verde, grazie.",["Una mela verde."]],["E l’acqua, naturale o frizzante?","Naturale, per favore.",["Per favore, naturale."]]],[["Vuole il latte o il vino?","Vorrei una bottiglia di latte.",["Una bottiglia di latte, per favore.","Una bottiglia di latte.","Per favore, una bottiglia di latte."]],["Da un litro o da mezzo litro?","Da mezzo litro.",[]],["Desidera altro?","Sì, anche del pane.",["Anche del pane."]]],[["Due pizze?","No, una pizza, per favore.",["No, solo una pizza.","Una pizza, per favore.","No, per favore, una pizza.","Per favore, una pizza."]],["La dividete in due?","Sì, due piatti, per favore.",["Due piatti, per favore.","Sì, due piatti.","Sì, per favore, due piatti.","Per favore, due piatti."]],["Da bere per entrambi?","Acqua per due.",[]]],[["Vi manca qualcosa?","Un po’ di pane, per favore.",["Vorrei un po’ di pane.","Ci porta un po’ di pane, per favore?","Per favore, un po’ di pane.","Per favore, ci porta un po’ di pane?"]],["Vi serve anche il formaggio?","Sì, un po’ di formaggio.",["Un po’ di formaggio."]],["Per quante persone?","Per tre persone.",[]]],[["Che cosa le preparo da portare via?","Vorrei un gelato, per favore.",["Un gelato, per favore.","Vorrei un gelato.","Per favore, vorrei un gelato.","Per favore, un gelato."]],["In cono o in coppetta?","In coppetta, per favore.",["In coppetta.","Per favore, in coppetta."]],["Quale gusto preferisce?","Cioccolato, grazie.",[]]]],"8":[[["Dov'è la chiave?","È sul tavolo.",["La chiave è sul tavolo.","Sul tavolo."]],["Sul tavolo grande o su quello piccolo?","Sul tavolo piccolo.",["Sul piccolo tavolo."]],["Accanto al libro rosso?","No, sotto il libro rosso.",[]]],[["Dov'è il libro rosso?","Il libro rosso è sulla sedia.",["Quello rosso è sulla sedia.","Sulla sedia c'è il libro rosso.","Sulla sedia c’è quello rosso."]],["E il libro blu, dove lo lascio?","Sul tavolo vicino alla finestra.",[]],["Quale porto in classe?","Porta il libro rosso.",[]]],[["Dov’è il divano verde?","Il divano verde è vicino alla finestra.",["È vicino alla finestra.","Vicino alla finestra."]],["E la lampada dove va?","Accanto al divano verde.",[]],["La sedia copre la finestra?","No, è vicino alla porta.",[]]],[["Dove sono gli stivali?","Gli stivali neri sono sotto la sedia.",["Sono sotto la sedia.","Sotto la sedia."]],["Sono quelli vicino alla porta?","No, sotto la sedia bianca.",[]],["Mi dai la scatola vuota?","Sì, è sulla mensola.",["È sulla mensola."]]],[["Quale porta devo aprire per andare in cucina?","La cucina è dietro la porta blu.",["Dietro la porta blu.","È dietro la porta blu."]],["E dietro la porta bianca?","C’è la camera da letto.",[]],["Dove lascio la spesa?","Sul tavolo in cucina.",[]]],[["Dov’è il ragazzo con lo zaino bianco?","È davanti alla porta.",["Il ragazzo con lo zaino bianco è davanti alla porta.","Davanti alla porta."]],["Davanti alla porta verde?","No, davanti alla porta blu.",[]],["Lo zaino è per terra?","Sì, vicino ai suoi piedi.",["Vicino ai suoi piedi."]]]],"9001":[[["Quale?","Palla.",["La palla."]],["Hai detto pala, con una elle?","No, palla.",[]],["Grande o piccola?","Piccola, grazie.",[]]],[["Chi è?","Papà.",[]],["Senza accento, papa?","No, papà.",[]],["E nell’altra foto, chi è con papà?","Mamma.",[]]],[["Come si chiama la voglia di bere?","Sete.",[]],["Hai detto sette bottiglie?","No, ho sete.",[]],["Quante bottiglie prendo, allora?","Una, grazie.",[]]],[["Che numero c’è sul biglietto?","Sette.",[]],["Sete, con una ti?","No, sette.",[]],["Il display segna sei. Quale numero viene dopo?","Sette. Tocca a me.",[]]],[["Che cosa usiamo per la neve?","Pala.",[]],["Palla, quella per giocare?","No, la pala.",[]],["Una pala basta o ne prendo due?","Due, grazie.",[]]],[["Chi è nella foto?","Papa.",[]],["Scrivo papà con l’accento?","No, papa.",[]],["E nella foto di famiglia, accanto a te?","Papà.",[]]]],"9002":[[["Che cos’è?","Chiesa.",["Una chiesa.","La chiesa."]],["La chiesa è a destra o a sinistra?","A destra.",[]],["Dopo la chiesa, sempre a destra?","No, a sinistra.",[]]],[["Che cosa cerca?","Aglio.",["L’aglio."]],["Una testa d’aglio o due?","Una, grazie.",[]],["E gli spaghetti per la cena?","No, ho già gli spaghetti.",[]]],[["Come si chiama questo animale?","Ghepardo.",[]],["Lo vedete vicino all’albero?","Sì, lo vedo.",[]],["E quanti ghepardi vedete ora?","Due.",[]]],[["Che animale è quello vicino alla finestra?","Ragno.",[]],["È sul vetro o sul muro?","Sul vetro.",[]],["Apro la finestra o lo lascio lì?","Apri la finestra, per favore.",["Per favore, apri la finestra."]]],[["Che parola scriviamo sopra i due titoli?","Scelta.",[]],["Quanti film mettiamo ai voti?","Due.",[]],["Il primo film o il secondo, per te?","Il secondo.",[]]],[["Come si chiama questa parte del corpo?","Schiena.",[]],["La schiena o la spalla?","La schiena.",[]],["In alto o in basso?","In basso.",[]]]],"9003":[[["Che cosa cerca?","Uno zaino.",[]],["Grande o piccolo?","Piccolo, grazie.",[]],["Uno zaino piccolo costa venti euro. Lo prende?","Sì, lo prendo.",[]]],[["Che cosa cerca?","Un orologio.",[]],["Vuole provarlo?","Sì, grazie.",[]],["È troppo grande?","Più piccolo, per favore.",["Per favore, più piccolo."]]],[["Che cosa vedi sulla mappa?","Un ponte.",["Vedo un ponte."]],["È prima o dopo la chiesa?","Prima della chiesa.",[]],["Lo attraversiamo o restiamo qui?","Attraversiamo il ponte.",[]]],[["Per quanto tempo resta?","Una notte.",["Resto una notte.","Solo una notte."]],["Una camera per quante persone?","Per due persone.",[]],["E domattina partite presto?","Sì, alle sette.",[]]],[["Che cosa hai?","Un’idea.",["Ho un’idea."]],["Un’idea per il pranzo o per la gita?","Per la gita.",[]],["A piedi o in treno?","In treno.",[]]],[["Vuole prenotare per oggi o per tutto il mese?","Una lezione.",["Vorrei una lezione.","Solo una lezione."]],["Per una persona o per due?","Per due.",[]],["Alle tre c’è posto. Va bene per tutti e due?","Sì, alle tre.",[]]]],"9004":[[["Che cosa cerchi?","Una macchina nuova.",["Cerco una macchina nuova.","Una nuova macchina.","Cerco una nuova macchina."]],["Piccola o grande?","Una macchina piccola.",["Una piccola macchina."]],["Quella verde va bene?","Sì, vorrei provare quella verde.",["Vorrei provare quella verde."]]],[["Che cosa sono?","Due case piccole.",["Sono due case piccole.","Due piccole case.","Sono due piccole case."]],["Dove mettiamo le case?","Vicino al parco.",[]],["E la casa grande?","La casa grande va qui.",["La grande casa va qui."]]],[["Che cosa vuoi provare?","Una gonna blu.",["Voglio provare una gonna blu."]],["Ti sta bene?","No, è piccola.",[]],["La vuoi più grande, sempre blu?","Sì, una gonna blu più grande.",["Una gonna blu più grande."]]],[["Quale capo cerchi?","Un cappotto verde.",["Cerco un cappotto verde.","Vorrei un cappotto verde."]],["Quello lungo o quello corto?","Quello corto, per favore.",["Quello corto.","Per favore, quello corto."]],["Lo metti subito?","Sì, fuori fa freddo.",["Fuori fa freddo."]]],[["Che film scegliamo?","Un film francese.",["Scegliamo un film francese."]],["La commedia o il film storico?","La commedia francese.",[]],["Uno o due biglietti?","Due biglietti, grazie.",["Due biglietti."]]],[["Che cosa c’è da questa parte del tavolo?","Due cartelle verdi.",["Ci sono due cartelle verdi.","Sono due cartelle verdi."]],["Quale cartella ti serve?","La cartella verde piccola.",["La piccola cartella verde."]],["E quella grande dove va?","Sul tavolo vicino alla porta.",[]]]],"9005":[[["Ascolti la radio?","Non ascolto la radio.",["No, non ascolto la radio.","Io non ascolto la radio."]],["Che cosa ascolti allora?","Ascolto musica italiana.",[]],["Hai le cuffie?","Sì, ascolto con le cuffie.",["Ascolto con le cuffie."]]],[["Camminate tutti i giorni?","Sì, camminiamo tutti i giorni.",["Camminiamo tutti i giorni.","Sì, camminiamo.","Sì, noi camminiamo tutti i giorni."]],["Dove camminate di solito?","Camminiamo al parco.",[]],["Ci vediamo lì domani?","Sì, ti aspettiamo al parco.",["Ti aspettiamo al parco."]]],[["Che cosa fai con la mappa?","Cerco l’uscita.",["Io cerco l’uscita."]],["Vedi la porta a sinistra?","Sì, ma è chiusa.",["Ma è chiusa."]],["Proviamo quella a destra?","Sì, quella è aperta.",["Quella è aperta."]]],[["Che cosa fa Laura?","Laura cucina.",["Cucina."]],["Cucina anche il pane?","No, cucina la zuppa.",[]],["E noi che cosa prepariamo?","Prepariamo il pane.",[]]],[["Aspettate qui davanti alla porta?","Non aspettiamo qui.",["No, non aspettiamo qui.","Noi non aspettiamo qui."]],["Dove aspettate il medico?","Aspettiamo nella sala grande.",["Aspettiamo nella grande sala."]],["La porta deve restare aperta?","No, la porta resta chiusa.",[]]],[["Che cosa fanno quei due?","Ballano.",["Quei due ballano.","I ragazzi ballano."]],["Ballano anche i bambini?","No, i bambini guardano.",[]],["E noi, balliamo o guardiamo?","Balliamo anche noi.",[]]]],"9006":[[["Le finestre sono chiuse?","Le finestre sono aperte.",["No, le finestre sono aperte."]],["Quante finestre sono aperte?","Sono aperte due finestre.",[]],["Le chiudiamo tutte?","No, solo quella vicino alla porta.",[]]],[["Siete pronti?","Siamo pronti.",["Sì, siamo pronti.","Noi siamo pronti."]],["Anche le valigie sono pronte?","Sì, sono pronte.",["Sono pronte."]],["Dove sono i biglietti?","Sono nella mia borsa.",[]]],[["Dove sono i quaderni?","I quaderni sono nell’armadio.",["Sono nell’armadio.","I quaderni sono dentro l’armadio."]],["Sono tutti i quaderni della classe?","No, due sono sul tavolo.",[]],["Porti anche quei due?","Sì, ora ci sono tutti.",["Ora ci sono tutti."]]],[["Dove sono i fiori?","I fiori sono sul tavolo.",["Sono sul tavolo, i fiori."]],["Sono nel vaso piccolo?","No, sono nel vaso grande.",["No, sono nel grande vaso."]],["Il vaso è vicino alla finestra?","Sì, è vicino alla finestra.",["È vicino alla finestra."]]],[["Quante tappe ci sono? Città o paesi?","Sono due città.",["Roma e Bologna sono due città."]],["Quali sono le due città?","Sono Pisa e Lucca.",[]],["Qual è la prima tappa?","La prima è Pisa.",[]]],[["Serve altro?","Siete molto gentili.",["Voi siete molto gentili.","Siete davvero gentili."]],["Ha già la mappa?","Sì, ma dov’è l’uscita?",["Ma dov’è l’uscita?"]],["È lì. Le porte sono aperte?","Sì, sono aperte.",["Sono aperte."]]]],"9007":[[["Hai fame?","Ho sete.",["No, ho sete.","No, non ho fame. Ho sete."]],["Preferisci acqua o tè?","Acqua, per favore.",["Per favore, acqua."]],["Torniamo a correre subito?","No, ho ancora sete.",[]]],[["Guardiamo un altro film?","Abbiamo sonno.",["No, abbiamo sonno.","No, grazie, abbiamo sonno."]],["Avete sonno tutti e due?","Sì, abbiamo molto sonno.",["Abbiamo molto sonno."]],["Lo guardiamo domani?","Sì, domani, non stasera.",["Domani, non stasera."]]],[["Perché vuoi fermarti qui?","Ho fame.",["Io ho fame."]],["Vuoi un panino o una mela?","Un panino, per favore.",["Un panino.","Per favore, un panino."]],["Hai anche sete?","Sì, vorrei dell’acqua.",["Vorrei dell’acqua."]]],[["Restate ancora un po’?","Abbiamo fretta.",["No, abbiamo fretta.","Noi abbiamo fretta."]],["Avete già i biglietti?","Sì, ma dov’è il treno?",["Ma dov’è il treno?"]],["È al binario due. Avete bagagli?","No, solo uno zaino.",[]]],[["Perché non scendi?","Ho paura.",["Io ho paura.","Ho un po’ paura."]],["Hai paura dell’altezza?","Sì, è troppo alto.",["È troppo alto."]],["Vuoi usare lo scivolo piccolo?","Sì, quello non mi fa paura.",["Quello non mi fa paura."]]],[["Come va qui vicino alla finestra?","Ho caldo.",["Io ho caldo.","Sì, ho caldo."]],["Apriamo la finestra?","No, fuori fa più caldo.",[]],["Vuoi sederti all’ombra?","Sì, vicino alla porta.",["Vicino alla porta."]]]]};
const sourcePairs=[[9101,[["io","я"],["tu","ты"],["lui","он"],["lei","она"],["noi","мы"],["voi","вы (несколько человек)"],["loro","они"]]],[9102,[["sì","да"],["no","нет"],["grazie","спасибо"],["prego","не за что"],["per favore","пожалуйста (просьба)"],["scusa","извини"]]],[9103,[["ciao","привет / пока"],["buongiorno","добрый день / доброе утро"],["buonasera","добрый вечер"],["buonanotte","спокойной ночи"],["arrivederci","до свидания"],["a presto","до скорой встречи"]]],[9104,[["zero","0"],["uno","1"],["due","2"],["tre","3"],["quattro","4"],["cinque","5"],["sei","6"],["sette","7"],["otto","8"],["nove","9"],["dieci","10"]]],[9105,[["undici","11"],["dodici","12"],["tredici","13"],["quattordici","14"],["quindici","15"],["sedici","16"],["diciassette","17"],["diciotto","18"],["diciannove","19"],["venti","20"]]],[1,[["casa","дом"],["cena","ужин"],["gelato","мороженое"],["spaghetti","спагетти"],["mamma","мама"],["nonno","дедушка"],["pizza","пицца"],["pesce","рыба"],["famiglia","семья"],["gnocchi","ньокки (клёцки)"]]],[9106,[["io sono","я есть"],["tu sei","ты есть"],["lui è","он есть"],["lei è","она есть"],["noi siamo","мы есть"],["voi siete","вы есть"],["loro sono","они есть"]]],[3,[["Mi chiamo","меня зовут"],["Come ti chiami?","как тебя зовут?"],["Piacere","приятно познакомиться"],["sono","я есть / они есть"],["sei","ты есть"],["è","он/она есть"],["siamo","мы есть"],["siete","вы есть"],["Parli inglese?","ты говоришь по-английски?"],["un po’","немного"]]],[2,[["Ciao","привет / пока"],["Buongiorno","добрый день / утро"],["Buonasera","добрый вечер"],["Buonanotte","доброй ночи"],["Per favore","пожалуйста (просьба)"],["Grazie","спасибо"],["Prego","пожалуйста / не за что"],["Scusi","извините (на «вы»)"],["Scusa","извини (на «ты»)"],["Sì","да"],["No","нет"]]],[4,[["zero","ноль"],["uno","один"],["due","два"],["tre","три"],["quattro","четыре"],["cinque","пять"],["sei","шесть"],["sette","семь"],["otto","восемь"],["nove","девять"],["dieci","десять"],["venti","двадцать"],["cento","сто"],["Quanto costa?","сколько стоит?"]]],[9204,[["ho","у меня есть"],["hai","у тебя есть"],["ha","у него/неё есть"],["abbiamo","у нас есть"],["avete","у вас есть"],["hanno","у них есть"]]],[9201,[["un libro","книга"],["una casa","дом"],["un amico","друг"],["una penna","ручка"],["nuovo","новый"],["nuova","новая"]]],[9202,[["parlo","я говорю"],["parli","ты говоришь"],["parla","он/она говорит"],["parliamo","мы говорим"],["italiano","итальянский язык"],["russo","русский язык"],["non","не"]]],[9203,[["studio","я учусь"],["studi","ты учишься"],["lavora","он/она работает"],["studiamo","мы учимся"],["oggi","сегодня"],["a casa","дома"]]],[9501,[["un biglietto","билет"],["solo andata","только в одну сторону"],["andata e ritorno","туда и обратно"],["il binario","путь, с которого отправляется поезд"],["parte","отправляется (о поезде)"],["a che ora","во сколько"],["dal binario","с пути (о поезде)"]]],[9001,[["pala","лопата"],["palla","мяч"],["sete","жажда"],["sette","семь"],["papà","папа"],["papa","папа римский"]]],[9002,[["chiesa","церковь"],["ghepardo","гепард"],["ragno","паук"],["aglio","чеснок"],["scelta","выбор"],["schiena","спина"]]],[9003,[["un ponte","мост"],["una notte","ночь"],["uno zaino","рюкзак"],["un orologio","часы"],["un’idea","идея"],["una lezione","урок"]]],[9004,[["una gonna blu","синяя юбка"],["un cappotto verde","зелёное пальто"],["una macchina nuova","новая машина"],["due case piccole","два маленьких дома"],["un film francese","французский фильм"]]],[9005,[["ascolto","я слушаю"],["cerchi","ты ищешь"],["cucina","он/она готовит"],["camminiamo","мы ходим пешком"],["aspettate","вы ждёте"],["ballano","они танцуют"]]],[9006,[["le finestre","окна"],["i quaderni","тетради"],["i fiori","цветы"],["le città","города"],["siamo pronti","мы готовы"],["siete gentili","вы любезны"]]],[9007,[["avere fame","хотеть есть"],["avere sete","хотеть пить"],["avere sonno","хотеть спать"],["avere fretta","спешить"],["avere paura","бояться"],["avere caldo","испытывать жару"]]],[5,[["lunedì","понедельник"],["martedì","вторник"],["mercoledì","среда"],["giovedì","четверг"],["venerdì","пятница"],["sabato","суббота"],["domenica","воскресенье"],["oggi","сегодня"],["domani","завтра"],["ieri","вчера"],["ora","час / сейчас"]]],[6,[["uomo","мужчина"],["donna","женщина"],["ragazzo","парень / мальчик"],["ragazza","девушка / девочка"],["bambino","ребёнок (мальчик)"],["madre","мама / мать"],["padre","папа / отец"],["fratello","брат"],["sorella","сестра"],["figlio","сын"],["figlia","дочь"],["amico","друг"],["amica","подруга"]]],[7,[["acqua","вода"],["caffè","кофе"],["tè","чай"],["pane","хлеб"],["formaggio","сыр"],["vino","вино"],["birra","пиво"],["latte","молоко"],["mela","яблоко"],["Vorrei","я хотел(а) бы"],["il conto","счёт"]]],[8,[["rosso","красный"],["blu","синий"],["verde","зелёный"],["giallo","жёлтый"],["nero","чёрный"],["bianco","белый"],["stanza","комната"],["tavolo","стол"],["sedia","стул"],["porta","дверь"],["finestra","окно"],["chiave","ключ"],["libro","книга"]]]];
// Exact course pairs may be reused across previous/current lessons. These
// explicit aliases express the very same sense, not a string-token heuristic.
const eq={"città":["города","город"],"blu":["синий"],"sette":["7","семь"],"sei-num":["6","шесть"],"madre":["мама / мать"],"padre":["папа / отец"],"stivali":["ботинки","сапоги"],"papà":["папа"],"vorrei":["я хотел(а) бы"],"cucina-verb":["он/она готовит"],"naturale":["негазированная вода"],"mamma":["мама"]};
function matchingCourses(form,ru,aliasKey=form){const result=[];for(const [id,words] of sourcePairs)for(const [it,meaning] of words){if(norm(it)!==form)continue;if(meaning===ru||(eq[aliasKey]||[]).includes(meaning))result.push({lesson:id,it,ru:meaning});}for(const c of Object.values(A0?.concepts||{})){const w=c.course;if(!w||norm(w.it)!==form)continue;if(w.ru===ru||(eq[aliasKey]||[]).includes(w.ru))if(!result.some(x=>x.lesson===w.lesson&&x.it===w.it&&x.ru===w.ru))result.push({...w});}return result;}
for(const line of lexRows.trim().split('\n')){const [it,ru,note]=line.trim().split('|');const form=norm(it);if(lex[form]&&concepts[lex[form]].ru===ru)continue;lex[form]=add('a1b.l.'+form,it,ru,note||'',[],'lexical',matchingCourses(form,ru));}
// Ambiguous forms are distinct semantic IDs, selected by explicitly authored
// construction tags, not by an ambiguous prior learned spelling.
const seiNum=add('a1b.l.sei-num','sei','шесть','Число 6; не форма essere sei (ты есть).',[],'lexical',matchingCourses('sei','шесть','sei-num'));
const portaVerb=add('a1b.l.porta-verb','porta','принеси','Повелительное наклонение portare; не дверь.',[],'lexical');
const cucinaVerb=add('a1b.l.cucina-verb','cucina','он/она готовит','Третье лицо cucinare, не кухня.',[],'lexical',matchingCourses('cucina','он/она готовит','cucina-verb'));
const loroPoss=add('a1b.l.loro-poss','loro','их','Притяжательное loro не изменяется; их отцы — i loro padri.',[],'lexical');
const bigliettoCard=add('a1b.l.biglietto-card','un biglietto','открытка / записка','В упаковке подарка, не билет на транспорт.',[],'lexical');
const vaQui=add('a1b.l.va-qui','va qui','ставится сюда','В контексте макета: куда поставить предмет.',[],'lexical');
const terms=Object.entries(lex).map(([form,id])=>({id,words:tokens(form)})).sort((a,b)=>b.words.length-a.words.length);
function reviewedLex(answer,tags,path){const words=tokens(answer),ids=[],missing=[];for(let i=0;i<words.length;){if(path==='6/5/2'&&words[i]==='un'&&words[i+1]==='biglietto'){ids.push(bigliettoCard);i+=2;continue;}if(path==='9004/1/2'&&words[i]==='va'&&words[i+1]==='qui'){ids.push(vaQui);i+=2;continue;}const special=words[i]==='loro'&&tags.includes('possessive')?loroPoss:words[i]==='sei'&&tags.includes('clock-half')?seiNum:words[i]==='porta'&&tags.includes('imperative')?portaVerb:words[i]==='cucina'&&tags.includes('cook')?cucinaVerb:null;if(special){ids.push(special);i++;continue;}const hit=terms.find(x=>x.words.every((w,j)=>words[i+j]===w));if(hit){ids.push(hit.id);i+=hit.words.length;}else missing.push(words[i++]);}return {ids:[...new Set(ids)],missing};}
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
const reviewedContrast={
9001:`pala/pala/grande
papa/papa/papà
sette/sette/due
sete/sete/sete
palla/palla/tre
papà/papà/papa`,
9002:`schiena/sinistra/destra
mela/due/pane
chiesa/no/tre
ghepardo/tavolo/porta
schiena/tre/prima
scelta/ragno/alto`,
9003:`un,orologio/grande/no
uno/no/grande
una/dietro/camminiamo
un/tre/nove
una/concerto/macchina
un/tre/sette`,
9004:`nuovo/grande/blu
grande/museo/piccola
verde/grande/piccola
blu/lungo/caldo
italiana/italiana/tre
blu/grande/finestra`,
9005:`musica/radio/no
no/museo/museo
porta/aperta/chiusa
guardano/pane/zuppa
lì/piccola/aperta
balliamo/ballano/guardano`,
9006:`chiusa/una/finestra
pronte/pronti/zaino
libri/uno/no
quaderni/tavolo/porta
tre/Roma/secondo
siamo/porta/chiusa`,
9007:`sonno/tè/fame
fame/fretta/oggi
sete/mela/latte
sonno/museo/due
caldo/basso/quella
fame/freddo/finestra`,
5:`giovedì/sera/sette
due/ora/dietro
martedì/sabato/sette
due/oggi/Marco
ottobre/ottobre/martedì
tre/sette/due`,
6:`fratello/sorella/padre
madri/Anna/fratello
padri/uomo/padre
tre/bambini/madri
madre/padre/fratello
orologio/sorella/libro`,
7:`caffè/latte/limone
pane/rossa/frizzante
acqua/due/formaggio
due/tre/tè
formaggio/pane/due
caffè/cono/limone`,
8:`sedia/grande/verde
tavolo/porta/verde
rosso/tavolo/finestra
tavolo/verde/sedia
finestra/casa/sedia
dietro/verde/porta`};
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
