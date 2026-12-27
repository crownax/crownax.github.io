/* Explicit A1 scene semantics; no storage or progress writes. Source anchors are frozen snapshots, never replacement dialogue. */
(function(root,factory){const api=factory(root?.ItalianoA0);if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.ItalianoA1=api;})(typeof window==='object'?window:null,function(A0){
'use strict';
const order=[3,2,4,9204,9201,9202,9203,9501];
const norm=t=>String(t||'').normalize('NFC').replace(/[’‘ʼ]/g,"'").trim().replace(/\s+/gu,' ').toLocaleLowerCase('it');
const tokens=t=>norm(t).match(/[\p{L}\p{M}]+(?:'[\p{L}\p{M}]+)*|[0-9]+/gu)||[];
const concepts=Object.create(null),lex=Object.create(null),grammar=Object.create(null);
function add(id,it,ru,explain,requires=[],kind='lexical',courses=[]){if(concepts[id])throw Error('duplicate '+id);concepts[id]={id,it,ru,explain,requires,kind,courses};return id;}
function G(key,it,ru,explain,deps=[]){return grammar[key]=add('a1.g.'+key,it,ru,explain,deps.map(d=>'a1.g.'+d),'grammar');}
G('ess','essere','быть','В итальянском связка нужна при имени, профессии, состоянии и происхождении, даже когда русское «есть» опускается.');
G('ess-io','(io) sono','я есть','Sono с первым лицом: Sono Luca — Я Лука. Местоимение io можно опустить.',['ess']);
G('ess-loro','(loro) sono','они есть','Та же форма sono при множественном числе: Sono amici — Они друзья. Смотри, о ком спрашивают.',['ess']);
G('ess-noi','(noi) siamo','мы есть','Noi → siamo; если называешь себя и других, выбирай siamo.',['ess']);
G('ess-third','(lui/lei) è','он/она есть','Третье лицо единственного числа использует è с ударением; e без ударения — союз «и».',['ess']);
G('ess-tu','(tu) sei','ты есть','Sei — форма essere для tu, в таком вопросе не числительное sei (шесть).',['ess']);
G('origin','essere di + город','быть родом из','Di перед названием города сообщает происхождение, не направление.',['ess']);
G('identity','имя / роль','знакомство','В обычном знакомстве имена употребляются без артикля; артикль нужен перед названием роли или профессии в конкретном контексте.');
G('reflexive','mi chiamo / si chiama','меня / его (её) зовут','Mi chiamo — о себе; si chiama — о другом человеке. Не путай si с sì (да).');
G('polite','grazie / prego / per favore','вежливый обмен','Grazie — благодарность; prego — ответ на благодарность; per favore добавляет вежливость к просьбе.');
G('greeting','buongiorno / buonasera / buonanotte','приветствие и прощание','Buongiorno и buonasera — приветствия по времени суток; buonanotte — пожелание доброй ночи при расставании.');
G('formal','scusi / scusa','вежливая / обычная форма','Scusi — вежливое обращение к незнакомому человеку; scusa — к знакомому.');
G('affirm','sì / no','да / нет','Sì с ударением подтверждает; no отрицает. No, grazie — вежливый отказ.');
G('article','un / una / il / la','артикли','Un/una вводят один предмет; il/la выделяют известный. Род относится к существительному.');
G('gender','nuovo / nuova','согласование рода','Прилагательное меняет -o на -a при женском роде: libro nuovo, penna nuova.',['article']);
G('plural','-o → -i; -a → -e; -e → -i','множественное число','Libro → libri, penna → penne, bicchiere → bicchieri: с двумя и более предметами используем множественное число. Существительные на -e обычно меняются на -i.');
G('def-plural','i / le','артикль во множественном числе','I для обычного мужского множественного, le — женского: i vicini, le chiavi.',['plural','article']);
G('elision','l’ / vent’','выпадение гласной','Перед гласной артикль il/la сокращается до l’; venti перед anni может стать vent’.',['article']);
G('avere','ho / ha / abbiamo / hanno','иметь','Io → ho; lui/lei → ha; noi → abbiamo; loro → hanno. В русском «у меня/него/нас/них есть».');
G('age','avere + число + anni','возраст','Возраст по-итальянски выражается avere, не essere: Ho vent’anni.',['avere']);
G('number-compound','ventuno / ventotto / trentacinque','составные числа','Десятки venti/trenta/cinquanta + единицы; перед uno и otto конечная гласная десятка исчезает: ventuno, ventotto.');
G('number-count','число + предмет','количество','Числительное стоит перед существительным. Uno/un меняется по роду и позиции, остальные числа неизменны.');
G('price','costa / euro / resto','цена и сдача','Costa — стоит; euro после числа неизменно. Di resto — сдачи.');
G('clock','alle + часы + e + минуты','время','Alle отвечает на «во сколько?»; e соединяет часы и минуты: alle nove e dieci — в 9:10.');
G('loc','a / in / qui / lì','место','A, in выбираются по устойчивой конструкции; qui — здесь, lì — там. Не переноси правило механически между местами.');
G('with','con + имя/местоимение','вместе с','Con означает «с кем?»; после предлога употребляй ударные формы, например con loro.');
G('purpose','per + цель/получатель','для / на / по направлению','Per задаёт цель или получателя: per il concerto — на концерт; per Marco — для Марко.');
G('possessive','mio / di + имя','принадлежность','Mio — мой; di + имя/существительное задаёт принадлежность или связь (le chiavi di casa).');
G('neg','non + глагол','отрицание','Non стоит перед личной формой глагола: non parlo. No — самостоятельное «нет».');
G('present-are','parlo / parla / parliamo; studio / studia / studiamo','настоящее время -are','У -are: io → -o, tu → -i, lui/lei → -a, noi → -iamo. Местоимение часто опускается.');
G('language','italiano / russo','язык','Il russo, l’italiano — названия языков; parlo russo без артикля; in russo означает «на русском».');
G('modal','posso + infinito','могу + инфинитив','Posso — я могу; после него инфинитив parlare (говорить), а не parlo.');
G('object','lo + глагол','его / это','Lo заменяет ранее названный предмет мужского рода и обычно стоит перед спрягаемым глаголом: lo prendo, non lo vedo.');
G('time-word','oggi / domani / adesso','временные наречия','Oggi — сегодня, domani — завтра, adesso — сейчас; не требуют предлога, если указывают время действия.');
G('train','parte / dal binario / per + город','отправление поезда','Parte — поезд отправляется; dal = da + il, указывает путь отправления; per + город — назначение.',['loc','article']);
G('ticket','solo andata / andata e ritorno','вид билета','Solo andata — в одну сторону; andata e ritorno — туда и обратно. Указание направления — часть заказа.');
G('question','quanto / quale / a che ora','вопросительное слово','Quanto — сколько; quale — какой; a che ora — во сколько. Вопросительная интонация важна.');
G('adverb','solo / già / un po’','уточнение','Solo — только; già — уже; un po’ — немного. Смысл зависит от соседнего слова.');
G('group','in + число','количество людей','Siamo in tre — нас трое. Это не место и не число предметов.',['ess-noi','number-count']);
G('emphasis','ho io','выделение говорящего','Обычный порядок io ho, но ho io ставит ударение на «именно у меня».',['avere']);
G('state','è chiusa / è nuova','состояние предмета','Essere + прилагательное, согласованное с подразумеваемым предметом: la porta è chiusa.',['ess-third','gender']);
G('conjunction','e','и','E соединяет слова или однородные части. Не путай с глаголом è (есть).');
G('courtesy-chunk','mi dispiace','мне жаль','Фиксированная вежливая фраза отказа/сожаления; mi означает «мне».');
G('location-chunk','accanto a / su per le scale','рядом / вверх по лестнице','Устойчивые конструкции направления и положения: accanto a — рядом с; su per le scale — вверх по лестнице.',['loc']);
G('pronouns','io / tu / lui / lei / loro / me','личные местоимения','Они указывают лицо; me употребляется после предлога, io — субъект.');
G('farewell','a domani / arrivederci','прощание','A domani — до завтра; arrivederci — до свидания.');
// Context-reviewed lexical groups; productive word-form and syntactic rules are separate.
const lexRows=`accanto a|рядом с|Положение рядом с человеком.
adesso|сейчас
alle|в (о часе)|A + le перед временем.
amici|друзья|Множественное amico.
amico|друг
andata|поездка туда
Anna|Анна
anni|лет|Множественное anno, при возрасте.
arrivederci|до свидания
bicchiere|стакан
bicchieri|стаканы|Множественное bicchiere.
biglietti|билеты|Множественное biglietto.
biglietto|билет
binario|путь
Bologna|Болонья
buonanotte|доброй ночи
buonasera|добрый вечер
buongiorno|добрый день / утро
caffè|кофе|С ударением è.
cane|собака
casa|дом
certo|конечно
che|что / какой
chiave|ключ
chiavi|ключи|Множественное chiave.
chiusa|закрыта|Женская форма chiuso о двери.
ciao|привет / пока
cinquantasei|56|Cinquanta + sei.
cinque|5
con|с
concerto|концерт
copie|копии|Множественное copia.
corso|курс
costa|стоит|Цена от costare.
da|от / с|Исходная точка; da un euro также номинал.
dal|с / от|Da + il.
del|от / этого|Di + il, связь или принадлежность.
di|из / о / принадлежность|Di Roma — из Рима, di casa — от дома, di italiano — по итальянскому.
dieci|10
domani|завтра
due|2
e|и|Союз без ударения.
ecco|вот|Предъявление предмета.
euro|евро|Форма не меняется от числа.
farmacia|аптека
fratello|брат
garage|гараж
gatto|кот
Giulia|Джулия
già|уже
grazie|спасибо
guinzaglio|поводок
ha|у него/неё есть|Третье лицо avere.
hanno|у них есть|Третье лицо множественного avere.
ho|у меня есть|Первое лицо avere.
abbiamo|у нас есть|Первое лицо множественного avere.
i|эти (м. мн.)|Определённый артикль мужского множественного.
il|этот (м.)|Определённый мужской артикль.
in|в / на|Место, язык или конструкция количества.
io|я
italiano|итальянский язык
l'insegnante|преподаватель|L’ сокращённый определённый артикль.
l'italiano|итальянский язык|L’ перед гласной.
la|эта (ж.)|Определённый женский артикль.
Laura|Лаура
lavora|он/она работает|Третье лицо lavorare.
lavoriamo|мы работаем|Первое лицо множественного lavorare.
lavoro|я работаю|Первое лицо lavorare.
le|эти (ж. мн.)|Определённый артикль женского множественного.
lei|она|Не вежливое Вы в этой сцене.
libri|книги|Множественное libro.
libro|книга
lista|список
lo|его / это|Ранее названный мужской предмет.
loro|они / ими|Con loro — с ними.
Luca|Лука
lui|он
lì|там
Marco|Марко
me|меня / мне|Ударная форма после per/con.
Milano|Милан
minuti|минуты|Множественное minuto.
mio|мой|Согласуется с мужским существительным.
moneta|монета
Nina|Нина
no|нет
non|не|Перед личной формой глагола.
notti|ночи|Множественное notte.
nove|9
nuova|новая
nuovo|новый
oggi|сегодня
ombrello|зонт
ora|час / время|В a che ora — во сколько.
Paolo|Паоло
parla|он/она говорит|Третье лицо parlare.
parlare|говорить|Инфинитив.
parliamo|мы говорим|Первое лицо множественного parlare.
parlo|я говорю|Первое лицо parlare.
Parma|Парма
parte|отправляется|Третье лицо partire о поезде.
penna|ручка
penne|ручки|Множественное penna.
per|для / на / по направлению|Цель, получатель, направление поезда.
piccolo|маленький
posso|могу|Первое лицо potere.
prego|пожалуйста / не за что
prendo|я беру|Первое лицо prendere.
quale|какой
quanto|сколько
quattro|4
qui|здесь
quindici|15
resto|сдача
ritorno|возвращение
Roma|Рим
russo|русский язык
scale|лестница
scusa|извини (на «ты»)
scusi|извините (на «вы»)
sei|ты есть|Форма essere; не число в данных репликах.
sera|вечер
siamo|мы есть
solo|только
sono|я есть / они есть|Смысл определяет субъект.
studia|он/она учится|Третье лицо studiare.
studiamo|мы учимся|Первое лицо множественного studiare.
studio|я учусь|Первое лицо studiare.
su|вверх / на|Здесь направление вверх по лестнице.
sì|да|Подтверждение с ударением.
tre|3
treno|поезд
trenta|30
trentacinque|35|Trenta + cinque.
tu|ты
un|один / некий (м.)|Неопределённый артикль мужского рода.
una|одна / некая (ж.)|Неопределённый артикль женского рода.
va|едет / идёт|Третье лицо andare.
vedo|вижу|Первое лицо vedere.
vent'anni|20 лет|Venti сокращается перед anni.
venti|20
ventotto|28|Venti + otto, конечная i исчезает.
ventun|21|Ventuno сокращается перед anni.
ventuno|21|Venti + uno, конечная i исчезает.
vicini|соседи|Множественное vicino.
zero|0
è|он/она есть|Третье лицо essere.
a|в / к|Предлог, значение уточняется конструкцией.
a casa|дома
 a domani|до завтра
 a che ora|во сколько
mi chiamo|меня зовут
si chiama|его/её зовут
mi dispiace|мне жаль
per favore|пожалуйста (просьба)
un po'|немного|Сокращение poco с апострофом.
quanto costa|сколько стоит?
un libro|книга
una casa|дом
un amico|друг
una penna|ручка
un biglietto|билет
solo andata|только в одну сторону
andata e ritorno|туда и обратно
il binario|путь, с которого отправляется поезд
dal binario|с пути (о поезде)
aperta|открыта|Женская форма aperto.
amica|подруга|Женская форма amico.`;
// Each authored row matches original slot order and meaning; alternatives stay native.
// Format: exact canonical | translation | explicit productive/context skills.
const reviewed={
3:`Sono Luca.|Я Лука.|ess-io identity
Sono di Roma.|Я из Рима.|ess-io origin
Sì, grazie, Anna.|Да, спасибо, Анна.|affirm polite identity
Siamo di Roma.|Мы из Рима.|ess-noi origin
Siamo Anna e Luca.|Мы Анна и Лука.|ess-noi identity conjunction
Sì, per il corso di italiano.|Да, на курс итальянского.|affirm purpose article language
Lui è Paolo.|Он Паоло.|pronouns ess-third identity
Lei è Laura.|Она Лаура.|pronouns ess-third identity
Sono accanto a Paolo.|Я рядом с Паоло.|ess-io location-chunk
Sei tu l’insegnante?|Ты преподаватель?|ess-tu pronouns identity elision
Mi chiamo Nina.|Меня зовут Нина.|reflexive identity
Un po’.|Немного.|adverb
Giulia è di Milano.|Джулия из Милана.|ess-third origin identity
No, sono di Roma.|Нет, я из Рима.|affirm ess-io origin
Milano e Roma.|Милан и Рим.|conjunction
Sono amici.|Они друзья.|ess-loro plural
Sì, sono con loro.|Да, я с ними.|affirm ess-io with
Siamo in tre.|Нас трое.|group`,
2:`Buongiorno, un caffè, per favore.|Добрый день, один кофе, пожалуйста.|greeting article polite
No, grazie.|Нет, спасибо.|affirm polite
Qui, grazie.|Здесь, спасибо.|loc polite
Scusa, buonanotte!|Извини, доброй ночи!|formal greeting
Sì, certo.|Да, конечно.|affirm
È già chiusa.|Она уже закрыта.|state adverb
Buonasera.|Добрый вечер.|greeting
Sì, per il concerto.|Да, на концерт.|affirm purpose article
Sì, ecco il biglietto.|Да, вот билет.|affirm article
Scusi.|Извините.|formal
Sì, grazie.|Да, спасибо.|affirm polite
Sì, grazie. Arrivederci.|Да, спасибо. До свидания.|affirm polite farewell
Prego.|Пожалуйста / не за что.|polite
No, mi dispiace.|Нет, мне жаль.|affirm courtesy-chunk
Sì, è lì.|Да, это там.|affirm ess-third loc
Ciao, a domani!|Пока, до завтра!|greeting farewell
Sì, grazie.|Да, спасибо.|affirm polite
No, a domani.|Нет, до завтра.|affirm farewell`,
4:`Ho vent'anni.|Мне двадцать лет.|age elision
Due, per favore.|Два, пожалуйста.|number-count polite
Due e zero.|Два и ноль.|number-count conjunction
Costa dieci euro.|Стоит десять евро.|price number-count
Venti euro.|Двадцать евро.|price number-count
Trenta euro.|Тридцать евро.|price number-compound
Costa ventotto euro.|Стоит двадцать восемь евро.|price number-compound
Cinquantasei euro.|Пятьдесят шесть евро.|price number-compound
Quattro euro.|Четыре евро.|price number-count
Ha ventun anni.|Ему/ей двадцать один год.|age number-compound
Venti.|Двадцать.|number-count
Sì, ventuno.|Да, двадцать один.|affirm number-compound
Trentacinque euro.|Тридцать пять евро.|price number-compound
Sì, cinque euro di resto.|Да, пять евро сдачи.|affirm price number-count
Quindici euro.|Пятнадцать евро.|price number-count
Cinque minuti.|Пять минут.|number-count plural
Alle dieci e cinque.|В десять часов пять минут.|clock number-count
Dal binario tre.|С третьего пути.|train number-count`,
9204:`Ho una penna.|У меня есть ручка.|avere article
Ho solo una penna.|У меня только одна ручка.|avere article adverb
Luca ha due penne.|У Луки две ручки.|avere number-count plural
Abbiamo due libri.|У нас две книги.|avere number-count plural
Siamo in tre.|Нас трое.|group
Anna ha un libro.|У Анны одна книга.|avere article
Ho una moneta.|У меня монета.|avere article
Da un euro.|Номиналом в один евро.|price number-count article
No, Anna ha la lista.|Нет, список у Анны.|affirm avere article
Marco ha le chiavi.|У Марко ключи.|avere def-plural
No, ho io la chiave del garage.|Нет, ключ от гаража у меня.|affirm emphasis article possessive
Marco ha le chiavi di casa.|У Марко ключи от дома.|avere def-plural possessive
Abbiamo due biglietti.|У нас два билета.|avere number-count plural
Siamo in tre.|Нас трое.|group
Un biglietto, per favore.|Один билет, пожалуйста.|article polite
I vicini hanno un gatto e un cane.|У соседей есть кот и собака.|avere def-plural conjunction article
Ho io il guinzaglio.|Поводок у меня.|emphasis article
Sì, hanno la chiave.|Да, у них ключ.|affirm avere article`,
9201:`Sì, ho un libro nuovo.|Да, у меня новая книга.|affirm avere gender
È nuova?|Она новая?|ess-third gender
Sì, ecco il libro.|Да, вот книга.|affirm article
Ho una penna nuova.|У меня новая ручка.|avere gender
Sì, prego.|Да, пожалуйста.|affirm polite
Per Marco, grazie.|Для Марко, спасибо.|purpose polite
Una casa.|Дом.|article
Per me e un amico.|Для меня и друга.|purpose pronouns conjunction article
Per due notti.|На две ночи.|purpose number-count plural
Per un amico.|Для друга.|purpose article
Si chiama Marco.|Его зовут Марко.|reflexive identity
Sì, è nuovo.|Да, он новый.|affirm ess-third gender
Un ombrello nuovo.|Новый зонт.|gender
Un ombrello piccolo. Quanto costa?|Маленький зонт. Сколько стоит?|gender question price
Sì, lo prendo.|Да, я его беру.|affirm object
Un bicchiere nuovo.|Новый стакан.|gender
No, due bicchieri.|Нет, два стакана.|affirm number-count plural
Solo per me, grazie.|Только для меня, спасибо.|adverb purpose pronouns polite`,
9202:`Sì, parlo italiano.|Да, я говорю по-итальянски.|affirm present-are language
Sì, parlo russo.|Да, я говорю по-русски.|affirm present-are language
L’italiano, per favore.|Итальянский, пожалуйста.|language article elision polite
Parliamo russo.|Мы говорим по-русски.|present-are language
Due copie.|Две копии.|number-count plural
Una in russo e una in italiano.|Одна на русском, другая на итальянском.|number-count language conjunction
Parlo russo.|Я говорю по-русски.|present-are language
Sì, posso parlare russo.|Да, я могу говорить по-русски.|affirm modal language
Adesso, per favore.|Сейчас, пожалуйста.|time-word polite
Non parlo italiano.|Я не говорю по-итальянски.|neg present-are language
Sì, parlo russo.|Да, я говорю по-русски.|affirm present-are language
Sì, in russo alle due.|Да, на русском в два часа.|affirm language clock
Anna parla italiano.|Анна говорит по-итальянски.|present-are language
Anna è qui.|Анна здесь.|ess-third loc
Parlo un po’ di italiano.|Я немного говорю по-итальянски.|present-are language adverb
Parliamo italiano.|Мы говорим по-итальянски.|present-are language
Con Luca parliamo russo.|С Лукой мы говорим по-русски.|with present-are language
Italiano, grazie.|Итальянский, спасибо.|language polite`,
9203:`Studio a casa.|Я учусь дома.|present-are loc
Studio con Anna.|Я учусь с Анной.|present-are with
Di italiano, grazie.|По итальянскому, спасибо.|language polite
Studiamo italiano.|Мы учим итальянский.|present-are language
No, studiamo oggi.|Нет, мы учимся сегодня.|affirm present-are time-word
Studiamo a casa.|Мы учимся дома.|present-are loc
Oggi Paolo lavora.|Сегодня Паоло работает.|time-word present-are
No, domani studia.|Нет, завтра он учится.|affirm time-word present-are
Lavora in farmacia.|Он работает в аптеке.|present-are loc
Oggi lavoriamo.|Сегодня мы работаем.|time-word present-are
No, domani studiamo.|Нет, завтра мы учимся.|affirm time-word present-are
Sì, solo per oggi.|Да, только на сегодня.|affirm adverb purpose time-word
Mio fratello studia a casa.|Мой брат учится дома.|possessive present-are loc
No, oggi lavoro.|Нет, сегодня я работаю.|affirm time-word present-are
Sì, a casa.|Да, дома.|affirm loc
Oggi studio.|Сегодня я учусь.|time-word present-are
Sì, studio italiano.|Да, я учу итальянский.|affirm present-are language
Sì, domani.|Да, завтра.|affirm time-word`,
9501:`Solo andata, grazie.|Только туда, спасибо.|ticket polite
Sì, a che ora parte il treno?|Да, во сколько отправляется поезд?|affirm train question
Da quale binario parte il treno per Parma?|С какого пути отправляется поезд в Парму?|train question purpose
Parte dal binario quattro.|Отправляется с четвёртого пути.|train number-count
No, qui è il binario due.|Нет, здесь второй путь.|affirm loc ess-third train number-count
È su per le scale.|Это наверху, по лестнице.|ess-third location-chunk def-plural
Un biglietto per Bologna, andata e ritorno.|Один билет в Болонью, туда и обратно.|article ticket purpose
Domani, grazie.|Завтра, спасибо.|time-word polite
La sera, per favore.|Вечером, пожалуйста.|article time-word polite
Parte alle nove e dieci.|Отправляется в девять десять.|train clock
No, va a Parma.|Нет, едет в Парму.|affirm loc train
Il binario due.|Второй путь.|article train number-count
Sì. Da quale binario parte il treno per Parma?|Да. С какого пути отправляется поезд в Парму?|affirm train question purpose
Sì, ecco il biglietto.|Да, вот билет.|affirm article
No, non lo vedo.|Нет, я его не вижу.|affirm neg object
No, parte alle nove e venti.|Нет, отправляется в девять двадцать.|affirm train clock
No, parte dal binario quattro.|Нет, отправляется с четвёртого пути.|affirm train number-count
Abbiamo dieci minuti.|У нас десять минут.|avere number-count plural`};
const anchors={"2":[[["Prego, che cosa prende?","Buongiorno, un caffè, per favore.",["Buongiorno! Un caffè, grazie.","Buongiorno, vorrei un caffè, per favore.","Salve, un caffè, per favore.","Buongiorno, per favore, un caffè.","Buongiorno, per favore, vorrei un caffè.","Salve, per favore, un caffè."]],["Lo prende con lo zucchero?","No, grazie.",[]],["Qui o da portare via?","Qui, grazie.",[]]],[["Vorrei dormire…","Scusa, buonanotte!",["Scusami, buonanotte!","Scusa! Notte!","Buonanotte, scusa!","Scusa e buonanotte!"]],["Puoi spegnere la lampada?","Sì, certo.",[]],["E puoi chiudere la porta?","È già chiusa.",[]]],[["Come posso aiutarla?","Buonasera.",[]],["È qui per il concerto?","Sì, per il concerto.",[]],["Ha il biglietto?","Sì, ecco il biglietto.",[]]],[["Mi ha urtato con lo zaino.","Scusi.",[]],["Può mettere lo zaino qui?","Sì, grazie.",[]],["Ora riesce a passare?","Sì, grazie. Arrivederci.",[]]],[["Grazie!","Prego.",["Di niente."]],["Ha visto anche la mia sciarpa?","No, mi dispiace.",[]],["Allora chiedo in segreteria. È quella porta?","Sì, è lì.",[]]],[["Io vado a casa.","Ciao, a domani!",["A domani!","Ciao!"]],["Aspetta! Prendi il quaderno?","Sì, grazie.",[]],["E la penna, è tua?","No, a domani.",[]]]],"3":[[["Ragazzi, oggi c’è un nuovo studente. Vuoi presentarti?","Sono Luca.",["Io sono Luca.","Ciao, sono Luca.","Piacere, sono Luca."]],["Piacere, Luca! Di dove sei?","Sono di Roma.",[]],["Io sono Anna. Vuoi sederti qui con me?","Sì, grazie, Anna.",[]]],[["Di dove siete?","Siamo di Roma.",["Noi siamo di Roma.","Siamo entrambi di Roma.","Siamo entrambe di Roma."]],["Come vi chiamate?","Siamo Anna e Luca.",[]],["Siete qui per il corso di italiano?","Sì, per il corso di italiano.",[]]],[["Chi è quel ragazzo?","Lui è Paolo.",["È Paolo."]],["E la ragazza accanto a Paolo?","Lei è Laura.",[]],["E tu dove sei nella foto?","Sono accanto a Paolo.",[]]],[["Sono nuovo qui.","Sei tu l’insegnante?",["Tu sei l’insegnante?"]],["Sì, sono io. E tu come ti chiami?","Mi chiamo Nina.",[]],["Piacere, Nina. Parli inglese?","Un po’.",[]]],[["Di dov’è Giulia?","Giulia è di Milano.",["È di Milano.","Lei è di Milano."]],["E tu sei di Milano come Giulia?","No, sono di Roma.",[]],["Quindi due città sul cartellone?","Milano e Roma.",[]]],[["Chi sono Marco e Luca?","Sono amici.",["Loro sono amici.","Marco e Luca sono amici."]],["E tu sei con Marco e Luca?","Sì, sono con loro.",[]],["Quanti siete, dunque?","Siamo in tre.",[]]]],"4":[[["Quanti anni hai?","Ho vent'anni.",["Ho venti anni.","Io ho vent'anni."]],["Mettiamo venti candeline?","Due, per favore.",["Per favore, due."]],["Quali cifre devo prendere?","Due e zero.",[]]],[["Quanto costa il libro?","Costa dieci euro.",["Dieci euro.","Il libro costa dieci euro.","Sono dieci euro."]],["E due libri uguali?","Venti euro.",[]],["Pago con cinquanta. Quanto mi dà di resto?","Trenta euro.",[]]],[["Quanto costa?","Costa ventotto euro.",["Ventotto euro."]],["E per due ingressi?","Cinquantasei euro.",[]],["Ho sessanta euro. Quanto resta?","Quattro euro.",[]]],[["Quanti anni ha tua sorella?","Ha ventun anni.",["Ha ventuno anni.","Mia sorella ha ventun anni."]],["E l’anno scorso quanti anni aveva?","Venti.",[]],["Metto il due e l’uno sulla torta?","Sì, ventuno.",[]]],[["Quanto viene in tutto?","Trentacinque euro.",["In tutto, trentacinque euro.","Viene trentacinque euro."]],["Ho quaranta euro. Bastano?","Sì, cinque euro di resto.",[]],["Se pago con cinquanta, invece?","Quindici euro.",[]]],[["Quanti minuti mancano?","Cinque minuti.",["Mancano cinque minuti."]],["Sono le dieci. A che ora parte?","Alle dieci e cinque.",[]],["E da quale binario?","Dal binario tre.",[]]]],"9201":[[["Hai un libro?","Sì, ho un libro nuovo.",["Ho un libro nuovo.","Un libro nuovo.","Sì, un libro nuovo.","Sì, ho un nuovo libro.","Ho un nuovo libro.","Un nuovo libro.","Sì, un nuovo libro."]],["Io ho una penna. Una penna per il libro?","È nuova?",["La penna è nuova?","È nuova la penna?","È una penna nuova?","È una nuova penna?"]],["Sì, è nuova. Facciamo cambio?","Sì, ecco il libro.",["Ecco il libro.","Sì, ecco il libro, grazie.","Sì, grazie. Ecco il libro."]]],[["Hai una penna?","Ho una penna nuova.",["Una penna nuova.","Sì, ho una penna nuova.","Io ho una penna nuova.","Sì, una penna nuova.","Ho una nuova penna.","Una nuova penna.","Sì, ho una nuova penna.","Io ho una nuova penna.","Sì, una nuova penna."]],["Posso usarla?","Sì, prego.",["Prego.","Sì, certo.","Certo, prego.","Certo."]],["Grazie! La penna è per te o per Marco?","Per Marco, grazie.",["Per Marco.","È per Marco.","Per Marco, per favore.","La penna è per Marco.","A Marco, per favore.","Per favore, per Marco.","Per favore, a Marco."]]],[["Una stanza o una casa?","Una casa.",["Una casa, grazie.","Una casa, per favore.","Cerchiamo una casa.","Per favore, una casa."]],["Per te o per la tua famiglia?","Per me e un amico.",["Per me e per un amico.","È per me e un amico.","Per un amico e per me."]],["E per quante notti?","Per due notti.",["Due notti.","Due notti, grazie.","Per due notti, grazie.","Due."]]],[["Per chi è il posto?","Per un amico.",["È per un amico.","Il posto è per un amico."]],["Come si chiama?","Si chiama Marco.",["Marco.","Lui si chiama Marco.","Il mio amico si chiama Marco."]],["È nuovo nel gruppo?","Sì, è nuovo.",["È nuovo.","Sì, Marco è nuovo.","Sì, lui è nuovo.","Sì, è nuovo nel gruppo."]]],[["Che cosa ti serve?","Un ombrello nuovo.",["Un ombrello nuovo, per favore.","Mi serve un ombrello nuovo.","Vorrei un ombrello nuovo.","Un nuovo ombrello.","Un nuovo ombrello, per favore.","Mi serve un nuovo ombrello.","Vorrei un nuovo ombrello.","Per favore, un nuovo ombrello.","Per favore, un ombrello nuovo."]],["Grande o piccolo?","Un ombrello piccolo. Quanto costa?",["Piccolo. Quanto costa?","Piccolo, grazie. Quanto costa?","Piccolo, per favore. Quanto costa?","Un piccolo ombrello. Quanto costa?"]],["Dieci euro. Va bene?","Sì, lo prendo.",["Lo prendo.","Sì, grazie, lo prendo.","Va bene, lo prendo."]]],[["Che cosa ti serve per l’acqua?","Un bicchiere nuovo.",["Un bicchiere nuovo, per favore.","Mi serve un bicchiere nuovo.","Un nuovo bicchiere.","Un nuovo bicchiere, per favore.","Mi serve un nuovo bicchiere.","Per favore, un nuovo bicchiere.","Per favore, un bicchiere nuovo."]],["Uno solo?","No, due bicchieri.",["Due bicchieri.","No, due.","No, due bicchieri, grazie.","Due, per favore.","Per favore, due."]],["Acqua per tutti e due?","Solo per me, grazie.",["Solo per me.","No, solo per me.","Per me soltanto.","No, solo per me, grazie."]]]],"9202":[[["Parli italiano?","Sì, parlo italiano.",["Parlo italiano.","Sì, io parlo italiano.","Sì, parlo l’italiano.","Parlo l’italiano."]],["Parli anche russo?","Sì, parlo russo.",[]],["Per l’esercizio scegli il russo o l’italiano?","L’italiano, per favore.",["Per favore, l’italiano."]]],[["Che lingua parlate?","Parliamo russo.",["Noi parliamo russo.","Parliamo il russo.","Noi parliamo il russo."]],["Quante copie vi servono?","Due copie.",[]],["In russo per tutti e due?","Una in russo e una in italiano.",[]]],[["Parli russo?","Parlo russo.",["Sì, parlo russo.","Parlo il russo.","Sì, parlo il russo."]],["Puoi parlare tu con la cliente?","Sì, posso parlare russo.",[]],["La chiamo adesso o domani?","Adesso, per favore.",["Per favore, adesso."]]],[["Parli italiano o ti serve un’altra lingua?","Non parlo italiano.",["No, non parlo italiano.","Non parlo l’italiano.","No, non parlo l’italiano."]],["Parla russo?","Sì, parlo russo.",[]],["Preferisce la visita in russo alle due?","Sì, in russo alle due.",[]]],[["Chi parla italiano qui?","Anna parla italiano.",["Lei parla italiano.","Anna parla l’italiano."]],["Può chiamare Anna?","Anna è qui.",[]],["E Lei parla italiano?","Parlo un po’ di italiano.",[]]],[["Che lingua parlate tra voi?","Parliamo italiano.",["Noi parliamo italiano.","Parliamo l’italiano.","Noi parliamo l’italiano."]],["E con Luca che lingua parlate?","Con Luca parliamo russo.",[]],["Per il gioco, allora, russo o italiano?","Italiano, grazie.",[]]]],"9203":[[["Dove studi oggi?","Studio a casa.",["Oggi studio a casa.","Studio a casa oggi.","Io studio a casa."]],["Studi da solo o con Anna?","Studio con Anna.",[]],["Vi mando un esercizio di russo o di italiano?","Di italiano, grazie.",[]]],[["Che cosa studiate?","Studiamo italiano.",["Noi studiamo italiano.","Studiamo l’italiano."]],["Studiate anche domani?","No, studiamo oggi.",[]],["A casa o in biblioteca?","Studiamo a casa.",[]]],[["Perché Paolo non viene oggi?","Oggi Paolo lavora.",["Paolo lavora oggi.","Oggi lavora.","Lavora oggi."]],["Lavora anche domani?","No, domani studia.",[]],["E oggi dove lavora?","Lavora in farmacia.",[]]],[["Che cosa fate oggi?","Oggi lavoriamo.",["Lavoriamo oggi.","Oggi noi lavoriamo."]],["Lavorate qui anche domani?","No, domani studiamo.",[]],["Vi servono gli attrezzi solo per oggi?","Sì, solo per oggi.",[]]],[["Dove studia tuo fratello?","Mio fratello studia a casa.",["Studia a casa.","Lui studia a casa."]],["E tu studi con lui?","No, oggi lavoro.",[]],["Gli lascio i fogli a casa, allora?","Sì, a casa.",[]]],[["Dopo la posta vieni con me?","Oggi studio.",["Studio oggi.","Oggi io studio.","No, oggi studio."]],["Studi italiano anche oggi?","Sì, studio italiano.",[]],["Allora facciamo una passeggiata domani?","Sì, domani.",[]]]],"9204":[[["Hai una penna?","Ho una penna.",["Sì, ho una penna.","Io ho una penna."]],["Me la presti?","Ho solo una penna.",[]],["E Luca ha una penna in più?","Luca ha due penne.",[]]],[["Quanti libri avete?","Abbiamo due libri.",["Noi abbiamo due libri.","Abbiamo due libri in tutto."]],["E quante persone siete?","Siamo in tre.",[]],["Manca un libro. Chi ne ha un altro?","Anna ha un libro.",[]]],[["Hai una moneta?","Ho una moneta.",["Sì, ho una moneta.","Io ho una moneta."]],["Da un euro o da due?","Da un euro.",[]],["Hai anche la lista della spesa?","No, Anna ha la lista.",[]]],[["Chi ha le chiavi?","Marco ha le chiavi.",["Ha le chiavi Marco.","Marco ha le chiavi di casa."]],["Ha anche la chiave del garage?","No, ho io la chiave del garage.",[]],["E le chiavi di casa, dunque?","Marco ha le chiavi di casa.",[]]],[["Quanti biglietti avete?","Abbiamo due biglietti.",["Abbiamo solo due biglietti.","Noi abbiamo due biglietti."]],["Quante persone siete?","Siamo in tre.",[]],["Volete un altro biglietto?","Un biglietto, per favore.",["Per favore, un biglietto."]]],[["Che animali hanno i vicini?","I vicini hanno un gatto e un cane.",["Hanno un gatto e un cane.","Loro hanno un gatto e un cane."]],["Chi ha il guinzaglio?","Ho io il guinzaglio.",[]],["E loro hanno la chiave del cancello?","Sì, hanno la chiave.",[]]]],"9501":[[["Solo andata o andata e ritorno?","Solo andata, grazie.",["Solo andata, per favore.","Di sola andata, grazie.","Un biglietto di sola andata, per favore.","Per favore, solo andata.","Per favore, un biglietto di sola andata."]],["Le serve sapere anche l’ora di partenza?","Sì, a che ora parte il treno?",["A che ora parte il treno?","A che ora parte?","Sì, mi dice a che ora parte il treno?"]],["Alle nove e dieci. Ha bisogno anche del binario?","Da quale binario parte il treno per Parma?",["Da quale binario parte il treno?","Da quale binario parte?","Sì, da quale binario parte?"]]],[["Da quale binario parte il treno?","Parte dal binario quattro.",["Il treno parte dal binario quattro.","Questo treno parte dal binario quattro.","Dal binario quattro parte il treno."]],["Il quattro è qui?","No, qui è il binario due.",["No, questo è il binario due.","No, qui c’è il binario due.","No, è il due."]],["E il quattro dov’è?","È su per le scale.",["Su per le scale.","Il binario quattro è su per le scale.","È al piano di sopra."]]],[["Per dove? Solo andata?","Un biglietto per Bologna, andata e ritorno.",["Andata e ritorno per Bologna, per favore.","Un biglietto di andata e ritorno per Bologna.","Per favore, andata e ritorno per Bologna."]],["E il ritorno, oggi o domani?","Domani, grazie.",["Domani.","Il ritorno è domani.","Torno domani."]],["La mattina o la sera?","La sera, per favore.",["La sera.","La sera, grazie.","Di sera, grazie.","Per favore, la sera."]]],[["A che ora parte il treno per Parma?","Parte alle nove e dieci.",["Il treno parte alle nove e dieci.","Alle nove e dieci."]],["Quello delle nove e dieci va a Bologna?","No, va a Parma.",["No, per Parma.","No, il treno va a Parma.","Va a Parma, non a Bologna."]],["Allora aspetto qui per Parma. Quale binario?","Il binario due.",["Binario due.","Il due.","Parte dal binario due.","Dal binario due."]]],[["Ha già il biglietto?","Sì. Da quale binario parte il treno per Parma?",["Sì, da quale binario parte il treno per Parma?","Sì, ho il biglietto. Da quale binario parte il treno per Parma?"]],["Dal binario tre. Mi fa vedere il biglietto?","Sì, ecco il biglietto.",["Sì, ce l’ho.","Sì, ho il biglietto.","Sì, eccolo.","Ecco il biglietto."]],["Vede il tre adesso?","No, non lo vedo.",["No, non vedo il tre.","Non lo vedo.","Non vedo il binario tre."]]],[["Parte alle nove e dieci, vero?","No, parte alle nove e venti.",["Adesso parte alle nove e venti.","No, alle nove e venti."]],["Alle nove e venti. Anche il binario è cambiato?","No, parte dal binario quattro.",["No, sempre dal binario quattro.","No, il binario è sempre il quattro.","No, binario quattro."]],["Sono le nove e dieci. Quanti minuti abbiamo?","Abbiamo dieci minuti.",["Dieci minuti.","Ancora dieci minuti.","Ci sono dieci minuti."]]]]};
const sourcePairs=[[9101,[["io","я"],["tu","ты"],["lui","он"],["lei","она"],["noi","мы"],["voi","вы (несколько человек)"],["loro","они"]]],[9102,[["sì","да"],["no","нет"],["grazie","спасибо"],["prego","не за что"],["per favore","пожалуйста (просьба)"],["scusa","извини"]]],[9103,[["ciao","привет / пока"],["buongiorno","добрый день / доброе утро"],["buonasera","добрый вечер"],["buonanotte","спокойной ночи"],["arrivederci","до свидания"],["a presto","до скорой встречи"]]],[9104,[["zero","0"],["uno","1"],["due","2"],["tre","3"],["quattro","4"],["cinque","5"],["sei","6"],["sette","7"],["otto","8"],["nove","9"],["dieci","10"]]],[9105,[["undici","11"],["dodici","12"],["tredici","13"],["quattordici","14"],["quindici","15"],["sedici","16"],["diciassette","17"],["diciotto","18"],["diciannove","19"],["venti","20"]]],[1,[["casa","дом"],["cena","ужин"],["gelato","мороженое"],["spaghetti","спагетти"],["mamma","мама"],["nonno","дедушка"],["pizza","пицца"],["pesce","рыба"],["famiglia","семья"],["gnocchi","ньокки (клёцки)"]]],[9106,[["io sono","я есть"],["tu sei","ты есть"],["lui è","он есть"],["lei è","она есть"],["noi siamo","мы есть"],["voi siete","вы есть"],["loro sono","они есть"]]],[3,[["Mi chiamo","меня зовут"],["Come ti chiami?","как тебя зовут?"],["Piacere","приятно познакомиться"],["sono","я есть / они есть"],["sei","ты есть"],["è","он/она есть"],["siamo","мы есть"],["siete","вы есть"],["Parli inglese?","ты говоришь по-английски?"],["un po’","немного"]]],[2,[["Ciao","привет / пока"],["Buongiorno","добрый день / утро"],["Buonasera","добрый вечер"],["Buonanotte","доброй ночи"],["Per favore","пожалуйста (просьба)"],["Grazie","спасибо"],["Prego","пожалуйста / не за что"],["Scusi","извините (на «вы»)"],["Scusa","извини (на «ты»)"],["Sì","да"],["No","нет"]]],[4,[["zero","ноль"],["uno","один"],["due","два"],["tre","три"],["quattro","четыре"],["cinque","пять"],["sei","шесть"],["sette","семь"],["otto","восемь"],["nove","девять"],["dieci","десять"],["venti","двадцать"],["cento","сто"],["Quanto costa?","сколько стоит?"]]],[9204,[["ho","у меня есть"],["hai","у тебя есть"],["ha","у него/неё есть"],["abbiamo","у нас есть"],["avete","у вас есть"],["hanno","у них есть"]]],[9201,[["un libro","книга"],["una casa","дом"],["un amico","друг"],["una penna","ручка"],["nuovo","новый"],["nuova","новая"]]],[9202,[["parlo","я говорю"],["parli","ты говоришь"],["parla","он/она говорит"],["parliamo","мы говорим"],["italiano","итальянский язык"],["russo","русский язык"],["non","не"]]],[9203,[["studio","я учусь"],["studi","ты учишься"],["lavora","он/она работает"],["studiamo","мы учимся"],["oggi","сегодня"],["a casa","дома"]]],[9501,[["un biglietto","билет"],["solo andata","только в одну сторону"],["andata e ritorno","туда и обратно"],["il binario","путь, с которого отправляется поезд"],["parte","отправляется (о поезде)"],["a che ora","во сколько"],["dal binario","с пути (о поезде)"]]]];
// Only reviewed lexical senses with an exact course pair may use existing word progress.
// A1 `sono` has two grammatical senses; the spelling alone never unlocks either rule.
const equivalentNumbers={'0':'ноль','1':'один','2':'два','3':'три','4':'четыре','5':'пять','6':'шесть','7':'семь','8':'восемь','9':'девять','10':'десять','15':'пятнадцать','20':'двадцать'};
const normRu=s=>String(s||'').trim().toLowerCase();
function matchingCourses(form,ru){let result=[];for(const [id,words] of sourcePairs)for(const [it,meaning] of words){if(norm(it)!==form)continue;if(normRu(meaning)===normRu(ru)||equivalentNumbers[ru]===normRu(meaning))result.push({lesson:id,it,ru:meaning});}
 // Exact semantic variants from earlier course definitions are deliberate (not token overlaps).
 const aliases={'loro':['они'],'buongiorno':['добрый день / доброе утро'],'buonanotte':['спокойной ночи'],'prego':['не за что'],'lei':['она'],'scusa':['извини'],'scusi':['извините'],'quindici':['15']};
 for(const c of Object.values(A0?.concepts||{})){const w=c.course;if(!w||norm(w.it)!==form)continue;if(normRu(w.ru)===normRu(ru)||(aliases[form]||[]).includes(w.ru)||w.ru===ru||equivalentNumbers[ru]===normRu(w.ru))if(!result.some(x=>x.lesson===w.lesson&&x.it===w.it&&x.ru===w.ru))result.push({...w});}
 return result;
}
for(const line of lexRows.trim().split('\n')){const [it,ru,note]=line.trim().split('|');const form=norm(it);lex[form]=add('a1.l.'+form,it,ru,note||'',[],'lexical',matchingCourses(form,ru));}
const terms=Object.entries(lex).map(([form,id])=>({id,words:tokens(form)})).sort((a,b)=>b.words.length-a.words.length);
function reviewedLex(answer){const words=tokens(answer),ids=[],missing=[];for(let i=0;i<words.length;){const hit=terms.find(x=>x.words.every((w,j)=>words[i+j]===w));if(hit){ids.push(hit.id);i+=hit.words.length;}else missing.push(words[i++]);}return {ids:[...new Set(ids)],missing};}
function closure(required){const result=[],done=new Set();function visit(id){if(done.has(id))return;done.add(id);const c=concepts[id];if(!c)return;for(const dep of c.requires)visit(dep);result.push(id);}required.forEach(visit);return result;}
const data=Object.create(null),authorErrors=[];for(const id of order){const rows=reviewed[id].split('\n');if(rows.length!==18)authorErrors.push('authored row count '+id+':'+rows.length);data[id]=anchors[id].map((sc,slot)=>sc.map(([cue,answer,variants],ix)=>{const [anchored,translation,tags]=(rows[slot*3+ix]||'').split('|'),path=id+'/'+slot+'/'+ix;const lookup=reviewedLex(anchored||'');if(anchored!==answer)authorErrors.push('author drift '+path+' '+anchored+' != '+answer);if(lookup.missing.length)authorErrors.push('missing semantic lexeme '+path+' '+lookup.missing.join(' '));const grams=(tags||'').split(' ').filter(Boolean).map(tag=>{if(!grammar[tag])authorErrors.push('missing grammar '+path+' '+tag);return grammar[tag]});if(!grams.length||!translation)authorErrors.push('no grammar/translation '+path);return {cue,answer,variants,translation,requires:[...grams,...lookup.ids]};}));}
function hasLesson(id){return Object.prototype.hasOwnProperty.call(data,id)}
function sourceSpec(id,slot,index,turn){const spec=data[id]?.[slot]?.[index];return spec&&turn&&spec.cue===turn.cue&&spec.answer===turn.answer&&JSON.stringify(spec.variants)===JSON.stringify(turn.variants||[])?spec:null;}
function validateGraph(){const errors=authorErrors.slice(),done=new Set(),pending=new Set();function visit(id){if(done.has(id))return;if(pending.has(id)){errors.push('cycle '+id);return;}const c=concepts[id];if(!c){errors.push('missing dependency '+id);return;}pending.add(id);for(const d of c.requires)visit(d);pending.delete(id);done.add(id);}for(const id of Object.keys(concepts))visit(id);return {errors};}
function validate(plans){const errors=validateGraph().errors.slice(),seen=new Set();let scenes=0,turns=0,alternatives=0;for(const {id,slot,plan} of plans||[]){if(!hasLesson(id))continue;const key=id+'/'+slot;if(seen.has(key)){errors.push('duplicate scene '+key);continue;}seen.add(key);scenes++;if(plan.dialogue.length!==3){errors.push('wrong turn count '+key);continue;}plan.dialogue.forEach((t,index)=>{turns++;const spec=sourceSpec(id,slot,index,t);if(!spec){errors.push('source mismatch '+key+'/'+index);return;}alternatives+=(t.variants||[]).length;for(const c of spec.requires)if(!concepts[c])errors.push('unknown prerequisite '+c);});}for(const id of order)for(let slot=0;slot<6;slot++)if(!seen.has(id+'/'+slot))errors.push('missing scene '+id+'/'+slot);return {errors,scenes,turns,alternatives,concepts:Object.keys(concepts).length};}
function sourceKnown(id,state){const c=concepts[id];return c?.kind==='lexical'&&c.courses.some(w=>state?.lessons?.find(l=>l.id===w.lesson)?.words?.some(x=>norm(x.it)===norm(w.it)&&x.ru===w.ru&&(Number(x.lv)>0||!!state.introduced?.[String(x.it).normalize('NFC').toLowerCase()+'|'+String(x.ru)])));}
// Explicit contextual wrong alternatives, each row a source scene and each
// cell one original reply. Source anchor is still checked before using it.
const reviewedContrast={
3:`Marco/Milano/no
Milano/Marco/russo
lei/lui/Laura
io/Anna/solo
Roma/Milano/Parma
amico/lui/due`,
2:`buonasera/sì/lì
scusi/no/aperta
buongiorno,buonanotte/corso/libro
scusa/no/buonanotte
grazie/sì/qui
buonasera/no/oggi`,
4:`quindici/tre/tre
venti/trenta/quattro
ventuno/quindici/cinque
venti/trenta,quindici/ventotto
trenta/due/dieci
dieci/nove/quattro`,
9204:`libro/due/libri
penne/due/penna
penna/due/Marco
libro/Anna/garage
libri/due/tre
ho/lista/no`,
9201:`nuova/nuovo/penna
nuovo/no/Anna
libro/Marco/tre
amica/Anna/nuova
nuova/nuovo/no
nuova/tre/Marco`,
9202:`russo/italiano/russo
italiano/tre/due
italiano/italiano/domani
russo/italiano/tre
russo/lì/russo
russo/italiano/russo`,
9203:`lavoro/Marco/russo
russo/domani/farmacia
studia/oggi/casa
studiamo/oggi/domani
lavora/studio/farmacia
lavoro/russo/oggi`,
9501:`ritorno/binario/Roma
due/quattro/qui
Parma/oggi/domani
venti/Roma/quattro
Bologna/libro/sì
dieci/due/cinque`};
function prepare({id,slot,index,turn,state,prepared=new Set(),freeRecall=false}){
 const spec=sourceSpec(id,slot,index,turn);if(!spec||authorErrors.length)return null;
 const known=prepared instanceof Set?prepared:new Set(),isKnown=c=>known.has(c)||sourceKnown(c,state);
 const canonical=closure(spec.requires),canonicalReady=canonical.every(isKnown);
 const bank=String(turn.answer).split(/\s+/).map(w=>w.replace(/^[.,!?;:«»„“”"…]+|[.,!?;:«»„“”"…]+$/gu,'')).filter(Boolean).map((w,i)=>({w,i,kind:'answer'}));
 // Reviewed contrasts, never a random unfamiliar word. In mature free recall
 // unused unknown alternatives must not block a known canonical response.
 const extras=reviewedContrast[id]?.split('\n')[slot]?.split('/')[index]?.split(',')||[];
 const accepted=new Set([turn.answer,...turn.variants||[]].flatMap(tokens));const taught=[];
 for(const w of extras){const form=norm(w),c=lex[form];if(!c||tokens(form).length!==1||accepted.has(form)||bank.some(b=>norm(b.w)===form)||freeRecall&&canonicalReady&&!closure([c]).every(isKnown))continue;taught.push(c);bank.push({w,i:bank.length,kind:'distractor',concept:c});if(taught.length===2)break;}
 const required=closure(spec.requires.concat(taught)),pending=required.filter(c=>!isKnown(c)).map(c=>concepts[c]);
 return {id,slot,index,answer:turn.answer,translation:spec.translation,alternatives:(turn.variants||[]).slice(),required,pending,ready:pending.length===0,bank};
}
function acknowledge(plan,prepared=new Set()){const next=new Set(prepared instanceof Set?prepared:[]);if(plan&&Array.isArray(plan.pending))for(const c of plan.pending)if(concepts[c.id])next.add(c.id);return {ready:!!plan,prepared:next};}
for(const c of Object.values(concepts)){Object.freeze(c.requires);for(const w of c.courses)Object.freeze(w);Object.freeze(c.courses);Object.freeze(c);}Object.freeze(concepts);
return Object.freeze({hasLesson,concepts,validateGraph,validate,prepare,acknowledge});
});
