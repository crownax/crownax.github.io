/* Explicit A0 semantic registry. No storage, network, grading or progress writes.
 * Existing scene ID/slot/turn is the source identity; exact anchors are built
 * from the reviewed original corpus and deliberately fail closed on drift.
 */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.ItalianoA0=api;})(typeof window==='object'?window:null,function(){
'use strict';
const order=[9101,9102,9103,9104,9105,1,9106];
const concepts=Object.create(null);
const norm=t=>String(t||'').normalize('NFC').replace(/[’‘ʼ]/g,"'").trim().replace(/\s+/gu,' ').toLocaleLowerCase('it');
const tokens=t=>norm(t).match(/[\p{L}\p{M}]+(?:'[\p{L}\p{M}]+)*|[0-9]+/gu)||[];
function add(id,it,ru,explain,at,requires=[],course=null,family=null){concepts[id]={id,it,ru,explain,at,requires,course,family};}
function course(id,it,ru,explain,at,lesson=order[at],family=null){add(id,it,ru,explain,at,[],{lesson,it,ru},family);}
// Introduced in the course only when the exact Russian meaning pair has been seen.
// A small contextual preview is explicit when a future formal lesson is reached early.
course('pron.io','io','я','Говорю о себе, об одном человеке.',0,9101,'pron');
course('pron.tu','tu','ты','Обращаюсь к одному знакомому человеку.',0,9101,'pron');
course('pron.lui','lui','он','Указываю на мужчину.',0,9101,'pron');
course('pron.lei','lei','она','Указываю на женщину; здесь не вежливое «Вы».',0,9101,'pron');
course('pron.noi','noi','мы','Говорю о себе и других вместе.',0,9101,'pron');
course('pron.voi','voi','вы (несколько человек)','Обращаюсь сразу к нескольким людям.',0,9101,'pron');
course('pron.loro','loro','они','Говорю о других людях, не включая себя.',0,9101,'pron');
course('pol.si','sì','да','Согласие или подтверждение. Пиши знак ударения: sì.',0,9102,'yesno');
course('pol.no','no','нет','Отрицательный короткий ответ.',0,9102,'yesno');
course('pol.grazie','grazie','спасибо','Благодарю собеседника.',1,9102,'pol');
course('pol.prego','prego','не за что','Отвечаю на спасибо; в контексте также «пожалуйста, проходи».',1,9102,'pol');
course('pol.per-favore','per favore','пожалуйста (просьба)','Добавляю к просьбе. Это не ответ на благодарность.',1,9102);
course('pol.scusa','scusa','извини','Извиняюсь перед знакомым человеком.',1,9102,'pol');
course('greet.ciao','ciao','привет / пока','Неформальное приветствие или прощание.',2,9103,'greet');
course('greet.buongiorno','buongiorno','добрый день / доброе утро','Вежливо здороваюсь утром или днём.',2,9103,'greet');
course('greet.buonasera','buonasera','добрый вечер','Вежливо здороваюсь вечером.',2,9103,'greet');
course('greet.buonanotte','buonanotte','спокойной ночи','Желаю спокойной ночи перед сном.',2,9103,'greet');
course('greet.arrivederci','arrivederci','до свидания','Вежливо прощаюсь.',2,9103,'greet');
course('greet.apresto','a presto','до скорой встречи','Прощаюсь, предполагая скорую встречу.',2,9103);
const numbers=['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove','venti'];
for(let i=0;i<numbers.length;i++)course('num.'+numbers[i],numbers[i],String(i),'Назови количество или номер: '+i+'.',i===1||i===2?0:i<11?3:4,i<11?9104:9105,i<11?'low':'high');
const sounds=[['casa','дом','Перед a буква c звучит как «к».'],['cena','ужин','Перед e буква c звучит как «ч».'],['gelato','мороженое','Перед e буква g звучит как «дж».'],['spaghetti','спагетти','Gh перед e даёт твёрдый «г».'],['mamma','мама','Mm — долгая согласная.'],['nonno','дедушка','Nn — долгая согласная.'],['pizza','пицца','Zz — долгая согласная.'],['pesce','рыба','Sc перед e звучит как «ш».'],['famiglia','семья','Gli — близко к мягкому «ль».'],['gnocchi','ньокки (клёцки)','Gn — близко к «нь»; ch перед i — твёрдое «к».']];
for(const [it,ru,note] of sounds)course('read.'+it,it,ru,note,5,1,'sound');
// Whole chunks are intentionally narrow: introducing one phrase does not teach a future grammar paradigm.
const chunk=(id,it,ru,explain,at,deps=[])=>add('chunk.'+id,it,ru,explain,at,deps);
chunk('con-anna','con Anna','с Анной','Con + имя отвечает на вопрос «с кем?»; здесь это готовая группа, не новое спряжение.',0);
chunk('con-te','con te','с тобой','После con используется te, а не tu. Отвечаем на вопрос «с кем?».',0,['pron.tu']);
chunk('non-tutte','non tutte','не все','Non — отрицание; tutte здесь относится к сумкам (женский род, множественное число). Запоминаем фразу целиком.',0);
chunk('al-due','al due','на второй (этаж)','По контексту кнопки лифта al due означает «на этаж номер два». Это готовое обозначение этажа.',1,['num.due']);
chunk('certo','certo','конечно','Подтверждаю готовность помочь: sì, certo.',1);
chunk('piccolo','piccolo','маленький (пакет)','Piccolo — мужская форма, относится к sacchetto; здесь достаточно назвать признак.',1);
chunk('un-caffe','un caffè','один кофе','Un — артикль для одного предмета мужского рода. Здесь готовая просьба о порции кофе.',1);
chunk('bicchiere','un bicchiere d’acqua','стакан воды','Un bicchiere — стакан; d’acqua — воды. Устойчивый заказ, не требуем полного правила предлогов.',1);
chunk('naturale','naturale','негазированная (вода)','В контексте заказа воды naturale противопоставляется frizzante (газированной).',1);
chunk('la-prima','la prima','первая (посещение)','Относится к visita — существительному женского рода; короткое подтверждение первого посещения.',2);
chunk('al-parco','al parco','в парк','A + il = al. Запоминаем направление al parco целиком.',2);
chunk('adesso','adesso','сейчас','Время действия: не позже, а сейчас.',2);
chunk('seconda-fila','seconda fila','второй ряд','Fila — женского рода, поэтому порядковое числительное seconda. Здесь готовая пара.',3);
chunk('and','e','и','Соединяет два указанных числа или предмета.',3);
chunk('score-a','a','к (в спортивном счёте)','В выражении due a zero предлог соединяет цифры счёта, а не обозначает направление.',3);
chunk('euro','euro','евро','Обозначение валюты; после числа форма euro не меняется.',4);
chunk('altri','altri','дополнительно / ещё','Altri due euro означает ещё два евро, которых не хватает.',4);
chunk('secondo-piano','al secondo piano','на втором этаже','Al = a + il; secondo согласуется с piano (мужской род). Готовая группа места.',4);
chunk('solo-me','solo me','только меня','Solo — только; me — ударное объектное местоимение для io. Здесь готовый ответ.',4,['pron.io']);
chunk('in-coppetta','in coppetta','в стаканчике','Для мороженого in coppetta означает подачу в стаканчике, не в рожке.',5);
chunk('limone','limone','лимонный вкус','Коротко назови вкус мороженого.',5);
chunk('sul-pesce','sul pesce','на рыбе / на ценнике с рыбой','Su + il = sul. В этой сцене имеется в виду подпись для рыбы.',5,['read.pesce']);
// Explicitly separate two senses of sono even though they have the same surface.
const essere=[['1sg','sono','io sono','я есть','Sono для io: я нахожусь/являюсь. Подлежащее можно опустить.','pron.io'],['2sg','sei','tu sei','ты есть','Sei для tu: ты находишься/являешься.','pron.tu'],['3sg','è','lui è','он есть','È для lui или lei: он/она находится или является. Ударение обязательно.','pron.lui'],['1pl','siamo','noi siamo','мы есть','Siamo для noi: мы находимся или являемся.','pron.noi'],['2pl','siete','voi siete','вы есть','Siete для voi: вы (несколько человек) находитесь или являетесь.','pron.voi'],['3pl','sono','loro sono','они есть','Sono для loro: они находятся/являются. Смысл определяется контекстом, не формой отдельно.','pron.loro']];
for(const [id,it,courseIt,ru,explain,dep] of essere)add('ess.'+id,it,ru,explain,6,[dep],{lesson:9106,it:courseIt,ru});
chunk('qui','qui','здесь','Место говорящего или место, на которое он указывает.',6);
chunk('alla-finestra','alla finestra','у окна','A + la = alla; finestra женского рода. Готовая группа места.',6);
chunk('alla-porta','alla porta','у двери','Alla = a + la. Porta женского рода. Готовая группа места.',6);
chunk('cancello-piccolo','al cancello piccolo','у маленьких ворот','Al = a + il. Cancello мужского рода; piccolo согласуется с ним.',6);
chunk('in-tre','in tre','втроём','In + число здесь обозначает количество людей в группе.',6,['num.tre']);
chunk('marco','Marco','Марко (имя)','Имя человека, не артикль и не местоимение.',6);
chunk('insegnante','l’insegnante','преподаватель','L’ — определённый артикль перед гласной. Insegnante — преподаватель.',6);
chunk('uno-studente','uno studente','один ученик / студент','Перед s + согласной употребляют uno, а не un. Здесь готовое обозначение роли.',6);
chunk('secondo-ingresso','al secondo ingresso','у второго входа','Al = a + il. Secondo согласуется с ingresso (мужской род).',6);
chunk('primo-ingresso','al primo ingresso','у первого входа','Al = a + il; primo согласуется с ingresso. К какому входу — отдельная готовая группа.',6);
chunk('alluscita','all’uscita','у выхода','A + l’ = all’: uscita начинается с гласной. Это группа места.',6);
chunk('anna','Anna','Анна (имя)','Имя человека.',6);
chunk('alla-stazione','alla stazione','на вокзале','Alla = a + la; stazione женского рода.',6);
chunk('la-porta','la porta','дверь','La — определённый артикль женского рода.',6);
chunk('chiusa','chiusa','закрыта','Признак женского рода относится к porta; форма согласуется с предметом.',6,['chunk.la-porta']);
chunk('aperta','aperta','открыта','Женская форма для finestra (окна); здесь краткий ответ без повторения предмета.',6);
chunk('sul-tavolo','sul tavolo','на столе','Su + il = sul; tavolo мужского рода. Готовая группа места.',6);
// Four narrowly explained lexical contrasts for formerly answer-only A0
// banks. They do not imply mastery of a later formal vocabulary lesson.
chunk('tutti-contrast','tutti','все (мужской/смешанный род)','Tutti — все в мужском или смешанном роде; о сумках женского рода tutte.',0);
chunk('acqua-contrast','acqua','вода','Короткое название воды в заказе напитка.',1);
chunk('casa-place-contrast','casa','дом','В направлении a casa — домой, не в парк.',2);
chunk('cono-contrast','cono','рожок','Мороженое можно подать в рожке, а не в стаканчике.',5);
// Reviewed canonical target, Russian meaning, semantic prerequisite IDs. Each
// row is one contextual reply; no generic token-to-lemma guessing is used.
const T=(answer,translation,...requires)=>({answer,translation,requires});
const p=(x)=>'pron.'+x, n=(x)=>'num.'+x, r=(x)=>'read.'+x,g=(x)=>'greet.'+x,k=(x)=>'chunk.'+x,e=(x)=>'ess.'+x;
const yes='pol.si', no='pol.no',thanks='pol.grazie',please='pol.per-favore',welcome='pol.prego',sorry='pol.scusa';
const data={
9101:[
 [T('Io!','Я!',p('io')),T('Con Anna.','С Анной.',k('con-anna')),T('Lei.','Она.',p('lei'))],
 [T('Noi!','Мы!',p('noi')),T('Io!','Я!',p('io')),T('Con te.','С тобой.',k('con-te'))],
 [T('Tu!','Ты!',p('tu')),T('Io!','Я!',p('io')),T('Lei.','Она.',p('lei'))],
 [T('Lui.','Он.',p('lui')),T('Uno.','Один.',n('uno')),T('Noi.','Мы.',p('noi'))],
 [T('Lei.','Она.',p('lei')),T('No.','Нет.',no),T('Io!','Я!',p('io'))],
 [T('Loro.','Они.',p('loro')),T('Non tutte.','Не все.',k('non-tutte')),T('Io!','Я!',p('io'))]
],
9102:[
 [T('Grazie!','Спасибо!',thanks),T('No, grazie.','Нет, спасибо.',no,thanks),T('Sì.','Да.',yes)],
 [T('Prego!','Не за что!',welcome),T('Al due.','На второй этаж.',k('al-due')),T('Sì, certo.','Да, конечно.',yes,k('certo'))],
 [T('Sì, grazie.','Да, спасибо.',yes,thanks),T('Piccolo, grazie.','Маленький, спасибо.',k('piccolo'),thanks),T('Sì, per favore.','Да, пожалуйста.',yes,please)],
 [T('No, grazie.','Нет, спасибо.',no,thanks),T('Sì, grazie.','Да, спасибо.',yes,thanks),T('Un caffè, per favore.','Один кофе, пожалуйста.',k('un-caffe'),please)],
 [T('Un bicchiere d’acqua, per favore.','Стакан воды, пожалуйста.',k('bicchiere'),please),T('Naturale, grazie.','Негазированную, спасибо.',k('naturale'),thanks),T('No, grazie.','Нет, спасибо.',no,thanks)],
 [T('Scusa!','Извини!',sorry),T('Sì, scusa.','Да, извини.',yes,sorry),T('No, prego.','Нет, пожалуйста, проходи.',no,welcome)]
],
9103:[
 [T('Buongiorno!','Доброе утро!',g('buongiorno')),T('Sì.','Да.',yes),T('Sì, la prima.','Да, первый приём.',yes,k('la-prima'))],
 [T('Buonasera!','Добрый вечер!',g('buonasera')),T('Sì, grazie.','Да, спасибо.',yes,thanks),T('Sì, per favore.','Да, пожалуйста.',yes,please)],
 [T('Ciao!','Привет!',g('ciao')),T('Sì, grazie.','Да, спасибо.',yes,thanks),T('Al parco.','В парк.',k('al-parco'))],
 [T('Buonanotte!','Спокойной ночи!',g('buonanotte')),T('No, per favore.','Нет, пожалуйста.',no,please),T('Sì, buonanotte.','Да, спокойной ночи.',yes,g('buonanotte'))],
 [T('Arrivederci!','До свидания!',g('arrivederci')),T('No.','Нет.',no),T('Sì, grazie. Arrivederci.','Да, спасибо. До свидания.',yes,thanks,g('arrivederci'))],
 [T('A presto!','До скорой встречи!',g('apresto')),T('No.','Нет.',no),T('Adesso, per favore.','Сейчас, пожалуйста.',k('adesso'),please)]
],
9104:[
 [T('Tre.','Три.',n('tre')),T('Due.','Два.',n('due')),T('Uno.','Один.',n('uno'))],
 [T('Otto.','Восемь.',n('otto')),T('Tre.','Три.',n('tre')),T('Due.','Два.',n('due'))],
 [T('Quattro.','Четыре.',n('quattro')),T('Due.','Два.',n('due')),T('Due.','Два.',n('due'))],
 [T('Due.','Два.',n('due')),T('Seconda fila.','Второй ряд.',k('seconda-fila')),T('Quattro e cinque.','Четыре и пять.',n('quattro'),k('and'),n('cinque'))],
 [T('Cinque.','Пять.',n('cinque')),T('Tre.','Три.',n('tre')),T('Uno, grazie.','Один, спасибо.',n('uno'),thanks)],
 [T('Zero.','Ноль.',n('zero')),T('Due.','Два.',n('due')),T('Due a zero.','Два-ноль.',n('due'),k('score-a'),n('zero'))]
],
9105:[
 [T('Diciassette euro.','Семнадцать евро.',n('diciassette'),k('euro')),T('Sì, tre euro.','Да, три евро.',yes,n('tre'),k('euro')),T('Altri due euro.','Ещё два евро.',k('altri'),n('due'),k('euro'))],
 [T('Diciannove.','Девятнадцать.',n('diciannove')),T('Diciotto.','Восемнадцать.',n('diciotto')),T('Sì, al secondo piano.','Да, на втором этаже.',yes,k('secondo-piano'))],
 [T('Dodici.','Двенадцать.',n('dodici')),T('Quattordici.','Четырнадцать.',n('quattordici')),T('Due.','Два.',n('due'))],
 [T('Quattordici.','Четырнадцать.',n('quattordici')),T('Sedici.','Шестнадцать.',n('sedici')),T('Quindici.','Пятнадцать.',n('quindici'))],
 [T('Sedici.','Шестнадцать.',n('sedici')),T('Dodici.','Двенадцать.',n('dodici')),T('Sì, solo me.','Да, только меня.',yes,k('solo-me'))],
 [T('Venti euro.','Двадцать евро.',n('venti'),k('euro')),T('Dieci euro.','Десять евро.',n('dieci'),k('euro')),T('Sì, venti euro.','Да, двадцать евро.',yes,n('venti'),k('euro'))]
],
1:[
 [T('Cena.','Ужин.',r('cena')),T('Pesce.','Рыба.',r('pesce')),T('Gelato.','Мороженое.',r('gelato'))],
 [T('Gelato.','Мороженое.',r('gelato')),T('In coppetta, per favore.','В стаканчике, пожалуйста.',k('in-coppetta'),please),T('Limone, grazie.','Лимонное, спасибо.',k('limone'),thanks)],
 [T('Pizza.','Пицца.',r('pizza')),T('Due.','Две.',n('due')),T('Gelato.','Мороженое.',r('gelato'))],
 [T('Pesce.','Рыба.',r('pesce')),T('Sul pesce.','На рыбе.',k('sul-pesce')),T('No, gnocchi.','Нет, ньокки.',no,r('gnocchi'))],
 [T('Famiglia.','Семья.',r('famiglia')),T('Mamma.','Мама.',r('mamma')),T('Nonno.','Дедушка.',r('nonno'))],
 [T('Gnocchi.','Ньокки.',r('gnocchi')),T('Sì.','Да.',yes),T('Spaghetti.','Спагетти.',r('spaghetti'))]
],
9106:[
 [T('Sono qui.','Я здесь.',e('1sg'),k('qui')),T('No, sono alla finestra.','Нет, я у окна.',no,e('1sg'),k('alla-finestra')),T('È alla porta.','Он у двери.',e('3sg'),k('alla-porta'))],
 [T('Siamo qui.','Мы здесь.',e('1pl'),k('qui')),T('No, al cancello piccolo.','Нет, у маленьких ворот.',no,k('cancello-piccolo')),T('Siamo in tre.','Нас трое.',e('1pl'),k('in-tre'))],
 [T('Marco è l’insegnante.','Марко — преподаватель.',k('marco'),e('3sg'),k('insegnante')),T('No, sono uno studente.','Нет, я ученик.',no,e('1sg'),k('uno-studente')),T('Sì, è qui.','Да, он здесь.',yes,e('3sg'),k('qui'))],
 [T('Sei al secondo ingresso.','Ты у второго входа.',e('2sg'),k('secondo-ingresso')),T('Sono al primo ingresso.','Я у первого входа.',e('1sg'),k('primo-ingresso')),T('Sì, al primo ingresso.','Да, у первого входа.',yes,k('primo-ingresso'))],
 [T('Sono all’uscita.','Они у выхода.',e('3pl'),k('alluscita')),T('No, Anna è alla stazione.','Нет, Анна на вокзале.',no,k('anna'),e('3sg'),k('alla-stazione')),T('Siamo all’uscita.','Мы у выхода.',e('1pl'),k('alluscita'))],
 [T('La porta è chiusa.','Дверь закрыта.',k('la-porta'),e('3sg'),k('chiusa')),T('No, è aperta.','Нет, оно открыто (окно).',no,e('3sg'),k('aperta')),T('È sul tavolo.','Он на столе (ключ).',e('3sg'),k('sul-tavolo'))]
]};
const anchors={"1":[[["Casa o cena?",["La cena."]],["E sotto il piatto, pizza o pesce?",[]],["E per il dolce, gelato o pizza?",[]]],[["Che cosa prendi?",["Un gelato, per favore.","Un gelato.","Per favore, un gelato."]],["Lo vuoi nel cono?",["Per favore, in coppetta."]],["Cioccolato o limone?",[]]],[["Come si scrive?",[]],["Una zeta o due?",[]],["Sotto la pizza mettiamo anche il dolce. Quale?",[]]],[["Che parola manca?",[]],["L’etichetta va sul pesce o sulla pizza?",[]],["E sulla vaschetta accanto? È pesce anche questo?",[]]],[["Come chiamiamo la pagina?",[]],["E chi c’è nella prima foto?",[]],["Nella seconda è papà o nonno?",[]]],[["Come si chiamano?",[]],["Metto gli gnocchi vicino agli spaghetti?",[]],["Quale parola manca sull’altro pacco?",[]]]],"9101":[[["Chi comincia?",[]],["Con chi vuoi cominciare?",[]],["E dopo di voi, chi parla?",[]]],[["Chi vuole giocare?",[]],["Due squadre: chi gioca con me?",[]],["E con chi giochi tu?",[]]],[["Chi fa il capitano?",[]],["Chi tiene il tempo?",[]],["E chi segna i punti?",[]]],[["Chi ha portato i pacchi?",[]],["Tutti e due i pacchi?",[]],["E l’altro pacco? Chi l’ha portato?",[]]],[["Chi cerca la sciarpa?",[]],["Quella sciarpa sul banco è tua?",[]],["E chi le porta la sciarpa?",[]]],[["Chi aspetta queste valigie?",[]],["Sono tutte loro?",[]],["Chi prende la valigia blu?",[]]]],"9102":[[["Ecco la tua penna.",["Grazie mille."]],["È tua anche la matita?",[]],["Allora la porto in segreteria. Vieni con me?",[]]],[["Grazie mille!",["Di niente."]],["A che piano va?",[]],["Tiene la porta ancora un momento?",[]]],[["Vuole un sacchetto?",[]],["Grande o piccolo?",[]],["Vuole anche lo scontrino?",[]]],[["Ne vuoi ancora?",["No, grazie mille."]],["Allora porto via il piatto?",[]],["Un caffè prima di andare?",["Per favore, un caffè."]]],[["Che cosa desidera?",["Per favore, un bicchiere d’acqua.","Vorrei un bicchiere d’acqua, per favore.","Per favore, vorrei un bicchiere d’acqua."]],["Naturale o frizzante?",[]],["Con ghiaccio?",[]]],[["Mi hai urtato con lo zaino.",["Scusami!"]],["Puoi spostare lo zaino?",[]],["Lascio passare prima te?",[]]]],"9103":[[["Prego!",["Buon giorno!"]],["Ha un appuntamento?",[]],["È la prima visita?",[]]],[["Prego, entri.",["Buona sera!"]],["Cerca il coro?",[]],["Vuole sedersi qui?",[]]],[["Ehi, sei qui anche tu!",["Ciao, come stai?"]],["Facciamo il giro insieme?",[]],["Verso il parco o verso casa?",[]]],[["Io vado a letto.",["Buona notte!","Buonanotte, a domani."]],["Spengo la luce?",[]],["Allora lascio la lampada. Va bene?",[]]],[["Ecco i suoi documenti.",[]],["Aspetti, ha preso la carta?",[]],["Eccola. Ora ha tutto?",[]]],[["Ci vediamo domani!",["Ci vediamo presto!","A presto, allora!"]],["Hai già lo spartito?",[]],["Te lo lascio qui o te lo do adesso?",["Per favore, adesso."]]]],"9104":[[["Quante persone?",["Siamo in tre.","Siamo tre."]],["Quanti adulti?",[]],["E quanti seggioloni?",[]]],[["Che numero è?",["Il numero otto."]],["Quante fermate fino al parco?",[]],["E dopo il parco, quante fino alla stazione?",[]]],[["Quanti pesi ci sono sul tappeto?",["Sono quattro.","Ci sono quattro pesi."]],["Quanti ne usi tu?",[]],["E quanti ne lascio sullo scaffale?",[]]],[["Quanti biglietti?",["Due biglietti.","Sono due."]],["Prima o seconda fila?",[]],["Posti quattro e cinque o cinque e sei?",[]]],[["Quante mele ha scelto?",["Cinque mele.","Sono cinque."]],["Quante rosse?",[]],["Le altre sono verdi. Due sacchetti?",[]]],[["Quanti gol hanno fatto gli altri?",["Zero gol.","Nessuno, zero."]],["E noi, quanti gol?",[]],["Scrivo zero a due o due a zero?",[]]]],"9105":[[["Quanto costa?",["Costa diciassette euro.","Diciassette."]],["Ho venti euro. Hai il resto?",[]],["E se pago con dieci e cinque?",[]]],[["Qual è il numero della mia camera?",["La camera numero diciannove.","La camera diciannove."]],["E la camera di mia sorella?",[]],["Siamo sullo stesso piano?",[]]],[["Quanti pezzi ci sono?",["Dodici pezzi.","Sono dodici."]],["Quanti ragazzi ci sono oggi?",[]],["Allora quante fette mancano?",[]]],[["Che numero c’è sul display?",["Il numero quattordici.","C’è il numero quattordici."]],["E che numero ha Lei?",[]],["Quale numero viene prima del sedici?",[]]],[["Quanti anni hai?",["Ho sedici anni.","Sedici anni."]],["Quanti anni ha tuo fratello?",[]],["Il gruppo è dai quindici anni. Iscrivo solo te?",[]]],[["Quanto fa in tutto?",["Venti.","In tutto fanno venti euro.","Sono venti euro."]],["Ho dieci euro. Quanti ne mancano?",[]],["Va bene una seconda banconota da dieci?",[]]]],"9106":[[["Anna, dove sei?",["Io sono qui."]],["Sei vicino alla porta?",[]],["E Marco dov’è?",[]]],[["Dove siete?",["Noi siamo qui."]],["Siete al cancello grande?",["No, al piccolo cancello."]],["Siete in due?",[]]],[["Chi è Marco?",["È l’insegnante.","Lui è l’insegnante.","Marco è il professore.","È il professore."]],["E tu, sei l’insegnante?",[]],["Marco è in classe?",[]]],[["Dove sono? È questa la porta giusta?",["Tu sei al secondo ingresso.","Sì, sei al secondo ingresso.","Sei all’ingresso numero due."]],["E tu dove sei?",[]],["Vengo io da te?",[]]],[["Dove sono i nostri amici?",["Loro sono all’uscita.","I nostri amici sono all’uscita."]],["Sono tutti all’uscita?",[]],["E noi dove aspettiamo Anna?",[]]],[["Com’è la porta della sala?",["È chiusa.","La porta della sala è chiusa."]],["E la finestra è chiusa?",[]],["La chiave è qui?",[]]]]};
function hasLesson(id){return Object.prototype.hasOwnProperty.call(data,String(id));}
function sourceSpec(id,slot,index,turn){
  if(!hasLesson(id)||!Number.isInteger(slot)||!Number.isInteger(index)||!turn)return null;
  const spec=data[id]?.[slot]?.[index],anchor=anchors[id]?.[slot]?.[index];
  if(!spec||!anchor||norm(spec.answer)!==norm(turn.answer)||anchor[0]!==turn.cue||JSON.stringify(anchor[1])!==JSON.stringify(turn.variants||[]))return null;
  return spec;
}
function validateGraph(){
  const errors=[],visiting=new Set(),done=new Set();
  function visit(id){const c=concepts[id];if(!c){errors.push('Unknown concept '+id);return;}
    if(visiting.has(id)){errors.push('Cycle '+id);return;}if(done.has(id))return;
    if(!c.ru||!c.explain||!tokens(c.it).length||!Number.isInteger(c.at)||c.at<0||c.at>=order.length)errors.push('Incomplete concept '+id);
    visiting.add(id);for(const dep of c.requires){if(concepts[dep]&&concepts[dep].at>c.at)errors.push('Forward dependency '+id+' -> '+dep);visit(dep);}visiting.delete(id);done.add(id);
  }
  Object.keys(concepts).forEach(visit);return {errors};
}
function closure(required){const result=[],done=new Set();function visit(id){if(done.has(id))return;done.add(id);const c=concepts[id];if(!c)return;for(const dep of c.requires)visit(dep);result.push(id);}required.forEach(visit);return result;}
// Token spans prove that the *explicitly reviewed* semantic annotation covers
// the whole canonical text; a token alone never authorizes a meaning.
function uncovered(answer,required){const words=tokens(answer),covered=words.map(()=>false);for(const id of required){const form=tokens(concepts[id]?.it);if(!form.length)continue;for(let i=0;i+form.length<=words.length;i++)if(form.every((v,j)=>v===words[i+j]))for(let j=0;j<form.length;j++)covered[i+j]=true;}return words.filter((_,i)=>!covered[i]);}
function validate(plans){const errors=validateGraph().errors.slice(),seen=new Set();let turns=0,alternatives=0;
  for(const entry of plans||[]){const {id,slot,plan}=entry;if(!hasLesson(id))continue;const identity=id+'/'+slot;if(seen.has(identity)){errors.push('Duplicate slot '+identity);continue;}seen.add(identity);
    const scene=data[id]?.[slot],rows=plan?.dialogue;if(!scene||!Array.isArray(rows)||rows.length!==scene.length){errors.push('Wrong turn count '+identity);continue;}
    rows.forEach((turn,index)=>{turns++;const spec=sourceSpec(id,slot,index,turn),path=identity+'/'+index;if(!spec){errors.push('Source drift '+path);return;}
      if(!spec.translation||!spec.requires.length)errors.push('Missing explanation '+path);
      for(const id2 of closure(spec.requires))if(!concepts[id2]||concepts[id2].at>order.indexOf(id))errors.push('Future prerequisite '+path+' '+id2);
      for(const id2 of spec.requires)if(!concepts[id2])errors.push('Unknown prerequisite '+path+' '+id2);
      const missing=uncovered(turn.answer,spec.requires);if(missing.length)errors.push('Uncovered canonical '+path+': '+missing.join(' '));
      const keys=new Set([norm(turn.answer)]);for(const v of turn.variants||[]){alternatives++;const key=norm(v);if(!key||keys.has(key))errors.push('Duplicate alternative '+path);keys.add(key);}
    });
  }
  for(const id of order)for(let slot=0;slot<data[id].length;slot++)if(!seen.has(id+'/'+slot))errors.push('Missing slot '+id+'/'+slot);
  return {errors,turns,alternatives,concepts:Object.keys(concepts).length};
}
function sourceKnown(id,state){const c=concepts[id],word=c?.course;if(!word||!Array.isArray(state?.lessons))return false;
  const lesson=state.lessons.find(l=>l.id===word.lesson);if(!lesson||!Array.isArray(lesson.words))return false;
  return lesson.words.some(w=>norm(w.it)===norm(word.it)&&String(w.ru)===word.ru&&(Number(w.lv)>0||!!state.introduced?.[String(w.it).normalize('NFC').toLowerCase()+'|'+String(w.ru)]));
}
// Only fills slots proven to have no prior curated contrast. Each tile is
// attached to an already explained or explicitly contextual micro-concept.
const reviewedFallback={
 '9101/0/1':['te','chunk.con-te'], '9101/1/2':['Anna','chunk.con-anna'], '9101/5/1':['tutti','chunk.tutti-contrast'],
 '9102/1/1':['uno','num.uno'], '9102/3/2':['acqua','chunk.acqua-contrast'], '9102/4/0':['caffè','chunk.un-caffe'],
 '9103/2/2':['casa','chunk.casa-place-contrast'], '9103/5/0':['buonanotte','greet.buonanotte'], '9103/5/2':['presto','greet.apresto'],
 '9104/3/1':['prima','chunk.la-prima'], '1/1/1':['cono','chunk.cono-contrast'], '1/3/1':['pizza','read.pizza'],
 '9106/0/0':['sei','ess.2sg'], '9106/0/2':['finestra','chunk.alla-finestra'], '9106/1/0':['sono','ess.1sg'],
 '9106/1/2':['due','num.due'], '9106/2/0':['studente','chunk.uno-studente'], '9106/3/0':['primo','chunk.primo-ingresso'],
 '9106/3/1':['secondo','chunk.secondo-ingresso'], '9106/4/0':['siamo','ess.1pl'], '9106/4/2':['sono','ess.1sg'],
 '9106/5/0':['aperta','chunk.aperta'], '9106/5/2':['finestra','chunk.alla-finestra']};
function answerBank(spec,turn,id,slot,index){
  // Use same semantic family only, excluding every word of accepted variants
  // from distractors. Such variants remain accepted by the original grader.
  const source=String(turn.answer).split(/\s+/).map(w=>w.replace(/^[.,!?;:«»„“”"…]+|[.,!?;:«»„“”"…]+$/gu,'')).filter(Boolean);
  const bank=source.map(w=>({w,kind:'answer'}));
  const acceptedTokens=new Set([turn.answer].concat(turn.variants||[]).flatMap(tokens));
  let selected=0;const max=source.length===1?2:1,at=order.indexOf(id);
  for(const required of spec.requires){if(selected>=max)break;const c=concepts[required];if(!c?.family||tokens(c.it).length!==1||!acceptedTokens.has(tokens(c.it)[0]))continue;
    // Stable near-neighbour contrast in numeric families; otherwise reviewed
    // same-domain list. Exact audio already exists for these vocabulary terms.
    let candidates=Object.values(concepts).filter(v=>v.family===c.family&&v.id!==c.id&&v.at<=at&&tokens(v.it).length===1&&!acceptedTokens.has(tokens(v.it)[0]));
    if(c.family==='low'||c.family==='high')candidates.sort((a,b)=>Math.abs(+a.ru-+c.ru)-Math.abs(+b.ru-+c.ru));
    for(const v of candidates){if(selected>=max)break;if(bank.some(b=>norm(b.w)===norm(v.it)))continue;bank.push({w:v.it,kind:'distractor',concept:v.id});selected++;}
  }
  if(!selected){const extra=reviewedFallback[id+'/'+slot+'/'+index];if(extra){const [w,concept]=extra,c=concepts[concept];if(c&&c.at<=at&&tokens(c.it).includes(norm(w))&&!acceptedTokens.has(norm(w))&&!bank.some(b=>norm(b.w)===norm(w)))bank.push({w,kind:'distractor',concept});}}
  return bank.map((b,i)=>({...b,i}));
}
function prepare({id,slot,index,turn,state,prepared=new Set(),freeRecall=false}){
  const spec=sourceSpec(id,slot,index,turn);if(!spec)return null;
  const known=prepared instanceof Set?prepared:new Set(),isKnown=c=>known.has(c)||sourceKnown(c,state);
  const canonical=closure(spec.requires),canonicalReady=canonical.every(isKnown);
  let bank=answerBank(spec,turn,id,slot,index);
  // A mature learner must not be forced into preteach solely for distractors
  // that are unnecessary to free recall. Optional tiles use only known words.
  if(freeRecall&&canonicalReady)bank=bank.filter(b=>b.kind==='answer'||closure([b.concept]).every(isKnown)).map((b,i)=>({...b,i}));
  const required=closure(spec.requires.concat(bank.filter(b=>b.kind==='distractor').map(b=>b.concept)));
  // Missing response coverage or future knowledge is a stale authoring error;
  // don't silently replace production content with an unreviewed route.
  if(uncovered(spec.answer,spec.requires).length||required.some(c=>concepts[c].at>order.indexOf(id)))return null;
  const pending=required.filter(c=>!isKnown(c)).map(c=>concepts[c]);
  return {id,slot,index,answer:turn.answer,translation:spec.translation,alternatives:(turn.variants||[]).slice(),required,pending,ready:pending.length===0,bank};
}
function acknowledge(plan,prepared=new Set()){
  const next=new Set(prepared instanceof Set?prepared:[]);if(plan&&Array.isArray(plan.pending))for(const c of plan.pending)if(concepts[c.id])next.add(c.id);
  return {ready:!!plan,prepared:next};
}
for(const c of Object.values(concepts)){Object.freeze(c.requires);if(c.course)Object.freeze(c.course);Object.freeze(c);}Object.freeze(concepts);
return Object.freeze({hasLesson,concepts,validateGraph,validate,prepare,acknowledge});
});
