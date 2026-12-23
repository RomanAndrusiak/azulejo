// Граматика A2 і B1 (розмітка — див. grammar1.js)
export const A2 = [
{
  id: 'agora', title: 'Дія просто зараз', sub: 'estou a falar / estou falando',
  theory: `
Щоб сказати, що дія триває **саме в цю мить**, беремо **estar** і другу частину.
@pt |! estar | + a + інфінітив
@pt | estou | a trabalhar
@pt | estás | a ouvir
@pt | estão | a comer
@pt = Estou a trabalhar. — Я (зараз) працюю.
@pt = O que estás a fazer? — Що ти робиш?
@pt = Está a chover. — Іде дощ.
@br |! estar | + герундій
@br | estou | trabalhando
@br | está | ouvindo
@br | estão | comendo
@br Герундій: відкидаємо **-r**, додаємо **-ndo**: falar → falando, comer → comendo, abrir → abrindo.
@br = Estou trabalhando. — Я (зараз) працюю.
@br = O que você está fazendo? — Що ти робиш?
@br = Está chovendo. — Іде дощ.
# Порівняйте
- **Trabalho** num hotel. — Я працюю в готелі (взагалі).
@pt - **Estou a trabalhar.** — Я зараз працюю, не заважай.
@br - **Estou trabalhando.** — Я зараз працюю, не заважай.
Те саме в минулому, з imperfeito:
@pt = Estava a dormir quando ligaste. — Я спав, коли ти подзвонив.
@br = Eu estava dormindo quando você ligou. — Я спав, коли ти подзвонив.
> У Португалії кажуть **estar a + інфінітив**, у Бразилії — **estar + -ndo**. Зрозуміють обидва варіанти всюди.`,
  ex: [
    ['Agora estou ___ trabalhar.', 'a', 'de|para|em', 'Я зараз працюю.', 'estar a + інфінітив.', 'pt'],
    ['Eles estão a ___. (jantar)', 'jantar', 'jantando|jantam|jantado', 'Вони вечеряють.', 'Після a — інфінітив.', 'pt'],
    ['O que ___ a fazer, Rita? (tu)', 'estás', 'és|está|estão', 'Що ти робиш, Ріто?', 'tu → estás.', 'pt'],
    ['O bebé ___ a dormir.', 'está', 'é|estás|tem', 'Немовля спить.', 'Дія зараз → estar.', 'pt'],
    ['Nós ___ a ver um filme.', 'estamos', 'somos|estão|vamos', 'Ми дивимося фільм.', 'nós → estamos.', 'pt'],
    ['Agora estou ___. (trabalhar)', 'trabalhando', 'a trabalhar|trabalhado|trabalho', 'Я зараз працюю.', 'estar + -ndo.', 'br'],
    ['Eles estão ___. (comer)', 'comendo', 'comido|comando|comindo', 'Вони їдять.', 'comer → comendo.', 'br'],
    ['Está ___ muito. (chover)', 'chovendo', 'chovindo|chovido|chuva', 'Іде сильний дощ.', 'chover → chovendo.', 'br'],
    ['Eu ___ num banco. (взагалі, trabalhar)', 'trabalho', 'estou a trabalho|trabalhando|trabalhar', 'Я працюю в банку.', 'Постійний факт → простий теперішній.'],
    ['Todos os dias ___ às sete. (acordar, eu)', 'acordo', 'estou a acordar|acordando|acorda', 'Щодня прокидаюся о сьомій.', 'Звичка → простий теперішній.'],
    ['Estou a aprender português', 'Я вчу португальську', '', 'pt'],
    ['O autocarro está a chegar', 'Автобус під’їжджає', '', 'pt'],
    ['Estou aprendendo português', 'Я вчу португальську', '', 'br'],
  ],
},
{
  id: 'perf', title: 'Минулий: perfeito', sub: 'falei, comi, abri',
  theory: `
**Pretérito perfeito** — завершена дія: сталося і крапка. Відповідає українському доконаному виду.
|! | falar | comer | abrir
| eu | fal**ei** | com**i** | abr**i**
| tu | fal**aste** | com**este** | abr**iste**
| ele / você | fal**ou** | com**eu** | abr**iu**
@pt | nós | fal**ámos** | com**emos** | abr**imos**
@br | nós | fal**amos** | com**emos** | abr**imos**
| eles / vocês | fal**aram** | com**eram** | abr**iram**
= Ontem falei com o chefe. — Учора я поговорив із начальником.
= Já comeste? — Ти вже поїв?
= Abriram um café novo. — Відкрили нову кав’ярню.
# Слова-сигнали
**ontem** — учора, **na semana passada** — минулого тижня, **há dois dias** — два дні тому, **em 2020**, **já** — вже.
# Орфографія у формі eu
Щоб зберегти звук перед **-ei**: ficar → fi**qu**ei, pagar → pa**gu**ei, começar → come**c**ei.
@pt > **Falamos** — говоримо, **falámos** — поговорили. Наголос і відкрите «а» тут розрізняють час.
! Не будуйте минулий час через *ter*: «я поговорив» — просто **falei**. *Tenho falado* означає інше: «останнім часом говорю».`,
  ex: [
    ['Ontem eu ___ com a Ana. (falar)', 'falei', 'falou|falo|falava', 'Учора я поговорив з Анею.', '-ar: eu → -ei.'],
    ['Ela ___ um bolo inteiro! (comer)', 'comeu', 'comiu|comi|come', 'Вона з’їла цілий торт!', '-er: ela → -eu.'],
    ['Eles ___ às seis. (partir)', 'partiram', 'partiam|partem|parteram', 'Вони вирушили о шостій.', '-ir: eles → -iram.'],
    ['Já ___ a conta? (tu, pagar)', 'pagaste', 'pagou|pagas|paguei', 'Ти вже оплатив рахунок?', 'tu → -aste.', 'pt'],
    ['Eu ___ a conta ontem. (pagar)', 'paguei', 'pagei|pagou|pagui', 'Я вчора оплатив рахунок.', 'g → gu перед e.'],
    ['Eu ___ em casa no domingo. (ficar)', 'fiquei', 'ficei|ficou|fiqui', 'У неділю я лишився вдома.', 'c → qu перед e.'],
    ['Nós ___ muito tarde. (chegar)', 'chegámos', 'chegamos|chegaram|chegávamos', 'Ми прибули дуже пізно.', 'У Португалії минулий час nós має á.', 'pt'],
    ['O João ___ uma casa. (vender)', 'vendeu', 'vendou|vendiu|vendi', 'Жуан продав дім.', '-er: ele → -eu.'],
    ['Eu ___ a janela. (abrir)', 'abri', 'abrei|abriu|abro', 'Я відчинив вікно.', '-ir: eu → -i.'],
    ['Vocês ___ do filme? (gostar)', 'gostaram', 'gostam|gostarão|gostou', 'Вам сподобався фільм?', 'vocês → -aram.'],
    ['Ontem comi peixe ao jantar', 'Учора я їв рибу на вечерю'],
    ['Ela já falou com o médico', 'Вона вже поговорила з лікарем'],
  ],
},
{
  id: 'perfirr', title: 'Perfeito: неправильні', sub: 'fui, tive, fiz, disse',
  theory: `
|! | ser / ir | estar | ter | fazer
| eu | **fui** | **estive** | **tive** | **fiz**
| tu | **foste** | **estiveste** | **tiveste** | **fizeste**
| ele | **foi** | **esteve** | **teve** | **fez**
| nós | **fomos** | **estivemos** | **tivemos** | **fizemos**
| eles | **foram** | **estiveram** | **tiveram** | **fizeram**
> **Ser** та **ir** в цьому часі однакові! *Fui médico* — я був лікарем, *fui ao médico* — я пішов до лікаря. Контекст усе пояснює.
|! | dizer | poder | querer | saber
| eu | **disse** | **pude** | **quis** | **soube**
| ele | **disse** | **pôde** | **quis** | **soube**
| nós | **dissemos** | **pudemos** | **quisemos** | **soubemos**
| eles | **disseram** | **puderam** | **quiseram** | **souberam**
|! | vir | ver | dar | pôr | trazer
| eu | **vim** | **vi** | **dei** | **pus** | **trouxe**
| ele | **veio** | **viu** | **deu** | **pôs** | **trouxe**
| nós | **viemos** | **vimos** | **demos** | **pusemos** | **trouxemos**
| eles | **vieram** | **viram** | **deram** | **puseram** | **trouxeram**
= Fomos à praia. — Ми ходили на пляж.
= O que é que ele disse? — Що він сказав?
= Não pude vir. — Я не зміг прийти.
# Як запам’ятати
Часта пара «i — e»: eu f**i**z / ele f**e**z, eu t**i**ve / ele t**e**ve. Або «u — ô»: eu p**u**de / ele p**ô**de, eu p**u**s / ele p**ô**s.
> З цих форм згодом виростуть два кон’юнктиви, тож час на них окупиться подвійно.`,
  ex: [
    ['Ontem eu ___ ao cinema. (ir)', 'fui', 'foi|ia|fiz', 'Учора я ходив у кіно.', 'ir → fui.'],
    ['O jantar ___ ótimo. (ser)', 'foi', 'fui|foram|esteve', 'Вечеря була чудова.', 'ser, третя особа → foi.'],
    ['Eu ___ um bolo. (fazer)', 'fiz', 'fez|fazi|fizi', 'Я зробив торт.', 'eu fiz / ele fez.'],
    ['Ela ___ um bebé em maio. (ter)', 'teve', 'tive|tinha|teu', 'Вона народила дитину в травні.', 'eu tive / ela teve.', 'pt'],
    ['Eles ___ que sim. (dizer)', 'disseram', 'dizeram|disserem|dizem', 'Вони сказали, що так.', 'Основа diss-.'],
    ['O meu irmão ___ de comboio. (vir)', 'veio', 'viu|vim|veu', 'Мій брат приїхав потягом.', 'vir → veio; ver → viu.', 'pt'],
    ['Eu não ___ dormir. (poder)', 'pude', 'pôde|podi|posso', 'Я не зміг заснути.', 'eu pude / ele pôde.'],
    ['Quem ___ o vinho? (trazer)', 'trouxe', 'trazeu|trouxeu|traz', 'Хто приніс вино?', 'trazer → trouxe.'],
    ['Nós ___ um golfinho! (ver)', 'vimos', 'viemos|vemos|viram', 'Ми бачили дельфіна!', 'ver → vimos; vir → viemos.'],
    ['Onde ___ as chaves, filho? (tu, pôr)', 'puseste', 'pôs|poste|puses', 'Куди ти поклав ключі, сину?', 'pôr → puseste.', 'pt'],
    ['Fomos à praia no domingo', 'У неділю ми ходили на пляж'],
    ['O que é que ele disse', 'Що він сказав'],
  ],
},
{
  id: 'impf', title: 'Минулий: imperfeito', sub: 'falava, comia, era',
  theory: `
**Imperfeito** — фон, звичка, процес у минулому. Відповідає українському недоконаному виду: *говорив, ходив, було*.
|! | falar | comer | abrir
| eu | fal**ava** | com**ia** | abr**ia**
| tu | fal**avas** | com**ias** | abr**ias**
| ele / você | fal**ava** | com**ia** | abr**ia**
| nós | fal**ávamos** | com**íamos** | abr**íamos**
| eles / vocês | fal**avam** | com**iam** | abr**iam**
Неправильних — лише чотири: **ser → era**, **ter → tinha**, **vir → vinha**, **pôr → punha**.
# Коли вживаємо
- звичка: Todos os verões **íamos** à praia. — Щоліта ми їздили на пляж.
- опис: A casa **era** velha e **tinha** um jardim. — Дім був старий і мав сад.
- вік, час: **Tinha** dez anos. **Eram** oito horas.
- процес, який щось перервало: **Dormia** quando ligaste.
= Quando era criança, morava em Lviv. — У дитинстві я жив у Львові.
# Ввічливе прохання
@pt Замість різкого *quero* — м’яке **queria**. Це найкорисніша фраза в кожній кав’ярні.
@br Замість різкого *quero* — м’яке **queria** або **gostaria de**.
= Queria um café, por favor. — Я б хотів каву, будь ласка.
> Слова-сигнали: **sempre**, **antigamente** (колись), **todos os dias**, **enquanto** (поки), **às vezes**.`,
  ex: [
    ['Quando era criança, eu ___ em Lviv. (morar)', 'morava', 'morei|moro|moraria', 'У дитинстві я жив у Львові.', 'Тривалий стан у минулому.'],
    ['Todos os dias nós ___ peixe. (comer)', 'comíamos', 'comemos|comiamos|comávamos', 'Щодня ми їли рибу.', 'Звичка; nós завжди з наголосом: -íamos.'],
    ['A casa ___ grande e branca. (ser)', 'era', 'foi|estava sido|seria', 'Дім був великий і білий.', 'Опис → era.'],
    ['Eu ___ dez anos nessa altura. (ter)', 'tinha', 'tive|tenho|teria', 'Тоді мені було десять років.', 'Вік у минулому → tinha.'],
    ['___ um café, por favor. (querer, eu)', 'Queria', 'Quis|Quererei|Queira', 'Я хотів би каву, будь ласка.', 'Ввічливе прохання.'],
    ['Eles ___ sempre juntos. (estar)', 'estavam', 'estiveram|estão|estariam', 'Вони завжди були разом.', 'sempre → повторюваність.'],
    ['Antigamente as pessoas ___ mais. (ler)', 'liam', 'leram|leiam|leem', 'Колись люди читали більше.', 'antigamente → imperfeito.'],
    ['___ oito horas quando saí. (ser)', 'Eram', 'Foram|Era|São', 'Була восьма, коли я вийшов.', 'Час у минулому → eram.'],
    ['O avô ___ sempre à janela. (vir)', 'vinha', 'veio|via|vinhava', 'Дідусь завжди підходив до вікна.', 'vir → vinha.'],
    ['Nós ___ futebol na rua. (jogar)', 'jogávamos', 'jogamos|jogámos|jogavamos', 'Ми грали у футбол на вулиці.', '-ar: nós → -ávamos.'],
    ['Eu morava perto da escola', 'Я жив поруч зі школою'],
    ['Queria uma mesa para dois', 'Я хотів би столик на двох'],
  ],
},
{
  id: 'pastdiff', title: 'Perfeito чи imperfeito', sub: 'Подія проти фону',
  theory: `
Для українця це найлегша з «важких» тем: ми маємо доконаний і недоконаний вид.
|! Imperfeito — що робив? | Perfeito — що зробив?
| **Lia** o jornal. — Читав газету. | **Li** o jornal. — Прочитав газету.
| **Chovia.** — Ішов дощ. | **Choveu.** — Дощ пройшов.
| **Íamos** à praia. — Ми їздили (часто). | **Fomos** à praia. — Ми з’їздили (раз).
# Кіно й фотоспалах
Imperfeito — кадр, що триває. Perfeito — подія, яка в нього вривається.
= Eu dormia quando o telefone tocou. — Я спав, коли задзвонив телефон.
= Estava a chover, por isso ficámos em casa. — Ішов дощ, тому ми лишилися вдома.
# Де вид підводить
Якщо названо **завершений проміжок**, беремо perfeito, навіть коли українською недоконаний вид:
= Morei em Lisboa cinco anos. — Я жив у Лісабоні п’ять років.
= Trabalhei todo o dia. — Я працював цілий день.
# Дієслова, що змінюють зміст
|! | imperfeito | perfeito
| saber | **sabia** — знав | **soube** — дізнався
| conhecer | **conhecia** — був знайомий | **conheci** — познайомився
| querer | **queria** — хотів | **quis** — захотів; não quis — відмовився
| poder | **podia** — міг | **pude** — зміг`,
  ex: [
    ['Eu ___ quando ela chegou. (dormir)', 'dormia', 'dormi|durmo|dormiria', 'Я спав, коли вона прийшла.', 'Фон → imperfeito.'],
    ['De repente, a luz ___. (apagar-se)', 'apagou-se', 'apagava-se|apaga-se|apagaria-se', 'Раптом світло згасло.', 'de repente → подія → perfeito.', 'pt'],
    ['Eu ___ em Faro três anos. (morar)', 'morei', 'morava|moro|moraria', 'Я жив у Фару три роки.', 'Закритий проміжок → perfeito.'],
    ['Todos os domingos nós ___ a avó. (visitar)', 'visitávamos', 'visitámos|visitamos|visitemos', 'Щонеділі ми відвідували бабусю.', 'Повторення → imperfeito.'],
    ['Ontem eu ___ o João numa festa. (познайомився)', 'conheci', 'conhecia|conheço|conheceria', 'Учора я познайомився з Жуаном на вечірці.', 'conheci — познайомився.'],
    ['Quando é que ___ da notícia? (tu, дізнався)', 'soubeste', 'sabias|sabes|saberias', 'Коли ти дізнався новину?', 'soube — дізнався.', 'pt'],
    ['___ sol, por isso fomos à praia. (estar)', 'Estava', 'Esteve|Está|Estaria', 'Було сонячно, тому ми пішли на пляж.', 'Обставина, фон → imperfeito.'],
    ['Enquanto ela lia, eu ___ o jantar. (fazer)', 'fazia', 'fiz|faço|faria', 'Поки вона читала, я готував вечерю.', 'Дві паралельні дії → imperfeito.'],
    ['Ela ___ a porta e saiu. (abrir)', 'abriu', 'abria|abre|abriria', 'Вона відчинила двері й вийшла.', 'Послідовні події → perfeito.'],
    ['Eu já ___ esse filme duas vezes. (ver)', 'vi', 'via|vejo|veria', 'Я вже двічі бачив цей фільм.', 'Названа кількість разів → perfeito.'],
    ['Eu dormia quando o telefone tocou', 'Я спав, коли задзвонив телефон'],
    ['Trabalhei todo o dia', 'Я працював цілий день', '', 'pt'],
  ],
},
{
  id: 'refl', title: 'Зворотні дієслова', sub: 'levanto-me, chamas-te',
  theory: `
Українське **-ся** незмінне. Португальський займенник змінюється за особою.
@pt |! | levantar-se — вставати
@pt | eu | levanto-**me**
@pt | tu | levantas-**te**
@pt | ele / você | levanta-**se**
@pt | nós | levantamo-**nos** (без s!)
@pt | eles / vocês | levantam-**se**
@br |! | levantar-se — вставати
@br | eu | **me** levanto
@br | você / ele | **se** levanta
@br | nós | **nos** levantamos
@br | eles / vocês | **se** levantam
= Levanto-me às sete. — Я встаю о сьомій.
= Como te chamas? — Як тебе звати?
Корисні: **chamar-se** (зватися), **sentar-se** (сідати), **deitar-se** (лягати), **vestir-se** (одягатися), **sentir-se** (почуватися), **esquecer-se de** (забувати), **lembrar-se de** (пам’ятати).
# Де стоїть займенник
@pt У Португалії — **після** дієслова через дефіс. Але він перестрибує **вперед**, якщо перед дієсловом стоїть «магніт»:
@pt - заперечення: **Não me** levanto cedo.
@pt - питальне слово: **Como te** chamas?
@pt - сполучник: Quando **me** deito…, porque **se** esqueceu…
@pt - já, ainda, sempre, também, nunca, só: **Já me** vesti.
@br У Бразилії займенник зазвичай стоїть **перед** дієсловом навіть на початку речення: *Me chamo Olena.* У книжній мові можлива й форма після.
! Не всі українські дієслова на -ся зворотні й тут: сміятися — **rir**, вчитися — **estudar**, посміхатися — **sorrir**.`,
  ex: [
    ['Eu levanto-___ às sete.', 'me', 'se|te|mim', 'Я встаю о сьомій.', 'eu → me.', 'pt'],
    ['Como é que ___ chamas?', 'te', 'se|tu|me', 'Як тебе звати?', 'Питання притягує займенник уперед.', 'pt'],
    ['Eles deitam-___ tarde.', 'se', 'os|lhes|nos', 'Вони лягають пізно.', 'eles → se.', 'pt'],
    ['Nós ___ às oito. (levantar-se)', 'levantamo-nos', 'levantamos-nos|nos levantamos|levantam-se', 'Ми встаємо о восьмій.', 'Перед -nos зникає s.', 'pt'],
    ['Eu não ___ cedo. (deitar-se)', 'me deito', 'deito-me|me deita|deito', 'Я не лягаю рано.', 'não → займенник попереду.', 'pt'],
    ['Hoje não ___ bem. (sentir-se, eu)', 'me sinto', 'sinto-me|me sento|se sinto', 'Сьогодні я погано почуваюся.', 'não + me; sentir → sinto.'],
    ['Eu já ___ esqueci do nome.', 'me', 'se|mim|te', 'Я вже забув ім’я.', 'já → займенник попереду.'],
    ['Eu ___ levanto às sete.', 'me', 'se|mim|te', 'Я встаю о сьомій.', 'eu → me.', 'br'],
    ['Como você ___ chama?', 'se', 'te|me|você', 'Як тебе звати?', 'você → se.', 'br'],
    ['Nós ___ deitamos tarde.', 'nos', 'se|nós|me', 'Ми лягаємо пізно.', 'nós → nos, без наголосу.', 'br'],
    ['Eles ___ sentem bem aqui.', 'se', 'os|lhes|nos', 'Вони добре тут почуваються.', 'eles → se.', 'br'],
    ['A que horas te levantas', 'О котрій ти встаєш', '', 'pt'],
    ['Não me lembro do nome', 'Я не пам’ятаю імені'],
  ],
},
{
  id: 'pron', title: 'Його, їй, нам', sub: 'o, a, lhe, me, te',
  theory: `
Займенники-додатки замінюють уже назване.
|! | кого? що? (прямий) | кому? (непрямий)
| мене / мені | **me** | **me**
| тебе / тобі | **te** | **te**
| його, її / йому, їй | **o / a** | **lhe**
| нас / нам | **nos** | **nos**
| їх / їм | **os / as** | **lhes**
@pt = Conheço-o bem. — Я добре його знаю.
@pt = Dei-lhe o livro. — Я дав йому (їй) книжку.
@br = Eu o conheço bem. — Я добре його знаю.
@br = Eu dei o livro para ele. — Я дав йому книжку.
= Não te vejo. — Я тебе не бачу.
@pt Місце — як у зворотних дієслів: **після** через дефіс, а після *não, que, quando, já…* — **попереду**.
@br > У розмові бразильці кажуть **ele / ela** і як додаток: *Eu vi ele.* У тексті правильно *Eu o vi*. Замість lhe частіше **para ele / para ela**.
# Зміни o / a після дієслова
- після **-r, -s, -z** ці літери зникають, а o → **lo**: comprar + o → **comprá-lo**, fazer + a → **fazê-la**
- після носового (**-m, -ão, -õe**) o → **no**: compram + o → **compram-no**
= Quero comprá-lo. — Хочу його купити.
= Vou vê-la amanhã. — Побачу її завтра.
> Орієнтир: якщо українською «кому?» — беріть **lhe**. Dizer, dar, telefonar, perguntar, responder завжди з lhe.
! Після прийменника — інші форми: para **mim**, de **ti**, sem **ele**. *Isto é para mim.*`,
  ex: [
    ['Conheço o João. Conheço-___ há anos.', 'o', 'lhe|a|ele', 'Я знаю Жуана. Знаю його роками.', 'кого? → o.', 'pt'],
    ['Telefonei à Maria e disse-___ tudo.', 'lhe', 'a|ela|la', 'Я подзвонив Марії й усе їй сказав.', 'кому? → lhe.', 'pt'],
    ['Não ___ vejo há meses. (тебе)', 'te', 'ti|tu|lhe', 'Я не бачив тебе місяцями.', 'não → займенник попереду.'],
    ['Isto é para ___. (мене)', 'mim', 'eu|me|meu', 'Це для мене.', 'Після прийменника → mim.'],
    ['Quero comprar o carro. Quero ___.', 'comprá-lo', 'comprar-o|compra-lo|o compro', 'Хочу його купити.', '-r зникає, o → lo.'],
    ['Vou ver a Ana. Vou ___ amanhã.', 'vê-la', 'ver-a|ve-a|ver-lhe', 'Побачу її завтра.', 'ver + a → vê-la.'],
    ['Ela deu-___ um presente. (нам)', 'nos', 'nós|lhes|os', 'Вона подарувала нам подарунок.', 'нам → nos (nós — це «ми»).', 'pt'],
    ['Os livros? Já ___ li. (їх)', 'os', 'lhes|eles|as', 'Книжки? Я вже їх прочитав.', 'що? множина → os; já тягне вперед.'],
    ['Escrevi aos meus pais. Escrevi-___ ontem.', 'lhes', 'os|lhe|eles', 'Я написав батькам. Написав їм учора.', 'кому? множина → lhes.', 'pt'],
    ['Eles compram o pão. Compram-___ aqui.', 'no', 'o|lo|lhe', 'Вони купують його тут.', 'Після -m: o → no.', 'pt'],
    ['Quero vê-lo amanhã', 'Хочу побачити його завтра'],
    ['Ela não me conhece', 'Вона мене не знає'],
  ],
},
{
  id: 'comp', title: 'Порівняння', sub: 'mais… do que, tão… como, o melhor',
  theory: `
# Більше й менше
@pt **mais / menos** + прикметник + **do que**
@br **mais / menos** + прикметник + **(do) que**
= O Porto é mais pequeno do que Lisboa. — Порту менший за Лісабон.
= Este é menos caro. — Цей менш дорогий.
# Так само
@pt **tão** + прикметник + **como**
@br **tão** + прикметник + **quanto / como**
@pt = Sou tão alto como ele. — Я такий самий високий, як він.
@br = Sou tão alto quanto ele. — Я такий самий високий, як він.
З іменником: **tanto / tanta / tantos / tantas**.
@pt = Tenho tantos livros como tu. — У мене стільки ж книжок, як у тебе.
# Винятки
|! | вищий ступінь | найвищий
| bom — добрий | **melhor** | o melhor
| mau — поганий | **pior** | o pior
| grande — великий | **maior** | o maior
@pt | pequeno — малий | **mais pequeno** | o mais pequeno
@br | pequeno — малий | **menor** | o menor
! Ніколи *mais bom* чи *mais grande*.
# Найбільший
Артикль + **mais** + **de**:
= É a cidade mais bonita do país. — Це найгарніше місто в країні.
= O melhor café de Lisboa. — Найкраща кава Лісабона.
# Дуже-дуже: -íssimo
lindo → **lindíssimo**, caro → **caríssimo**, fácil → **facílimo**, bom → **ótimo**.`,
  ex: [
    ['A Ana é mais alta ___ que o João.', 'do', 'de|da|como', 'Аня вища за Жуана.', 'mais… do que.'],
    ['Este vinho é ___ do que o outro. (bom)', 'melhor', 'mais bom|bom|o bom', 'Це вино краще за інше.', 'bom → melhor.'],
    ['A tua casa é ___ do que a minha. (grande)', 'maior', 'mais grande|grande|o maior', 'Твій дім більший за мій.', 'grande → maior.', 'pt'],
    ['Ele é ___ alto como o pai.', 'tão', 'tanto|mais|muito', 'Він такий високий, як тато.', 'tão + прикметник + como.', 'pt'],
    ['Não tenho ___ dinheiro como ele.', 'tanto', 'tão|tantos|mais', 'У мене не стільки грошей, як у нього.', 'tanto + іменник.', 'pt'],
    ['É a praia mais bonita ___ Algarve.', 'do', 'no|de|que', 'Це найгарніший пляж в Алгарве.', 'Найвищий ступінь + de.'],
    ['Hoje o tempo está ___ do que ontem. (mau)', 'pior', 'mais mau|mau|pioro', 'Сьогодні погода гірша, ніж учора.', 'mau → pior.'],
    ['É o ___ restaurante da cidade. (bom)', 'melhor', 'mais bom|bom|melhores', 'Це найкращий ресторан у місті.', 'o melhor.'],
    ['O comboio é ___ rápido do que o autocarro.', 'mais', 'tão|muito|melhor', 'Потяг швидший за автобус.', 'mais + прикметник + do que.', 'pt'],
    ['Este restaurante é caríssimo! = é ___ caro.', 'muito', 'pouco|mais|tão', 'Цей ресторан дуже дорогий.', '-íssimo = muito.'],
    ['Lisboa é maior do que Braga', 'Лісабон більший за Брагу'],
    ['Este é o melhor café da cidade', 'Це найкраща кав’ярня в місті'],
  ],
},
{
  id: 'imper', title: 'Наказовий спосіб', sub: 'Fala! Fale! Não fales!',
  theory: `
@pt |! | tu (ти) | você (Ви) | vocês (ви)
@pt | falar | fal**a**! | fal**e**! | fal**em**!
@pt | comer | com**e**! | com**a**! | com**am**!
@pt | abrir | abr**e**! | abr**a**! | abr**am**!
@br |! | você | vocês
@br | falar | fal**e**! | fal**em**!
@br | comer | com**a**! | com**am**!
@br | abrir | abr**a**! | abr**am**!
Бачите дзеркало? У формі «Ви» голосна міняється: **-ar → e**, **-er / -ir → a**.
@pt = Abre a janela! — Відчини вікно!
= Abra a janela, por favor. — Відчиніть вікно, будь ласка.
= Vire à direita. — Поверніть праворуч.
@pt # Заборона для «ти»
@pt Після **não** «ти» отримує іншу форму: як «Ви», але з **-s**.
@pt |! Роби! | Не роби!
@pt | Fala! | **Não fales!**
@pt | Come! | **Não comas!**
@pt | Abre! | **Não abras!**
@pt = Não te esqueças! — Не забудь!
# Неправильні («Ви»)
|! ser | estar | ir | dar | fazer | dizer | vir | pôr
| **seja** | **esteja** | **vá** | **dê** | **faça** | **diga** | **venha** | **ponha**
@pt Для «ти» — короткі: **sê, faz, diz, vem, põe, vai, dá**.
= Diga! — Слухаю! (так відповідають у крамниці й по телефону)
= Venha cá. — Підійдіть сюди.
@br > У розмові бразильці часто беруть форму tu: *Fala!*, *Vem cá!* — навіть звертаючись на você.
> «Давайте…» — просто **vamos** + інфінітив: *Vamos comer!*`,
  ex: [
    ['João, ___ a porta! (fechar, tu)', 'fecha', 'feche|fechas|fechar', 'Жуане, зачини двері!', 'tu: як третя особа теперішнього.', 'pt'],
    ['___ aqui, por favor. (assinar, Ви)', 'Assine', 'Assina|Assinar|Assinas', 'Підпишіть тут, будь ласка.', 'Ви: -ar → e.'],
    ['Não ___ tão depressa! (falar, tu)', 'fales', 'fala|falas|fale', 'Не говори так швидко!', 'Заборона для tu: -es.', 'pt'],
    ['___ sempre em frente. (seguir, Ви)', 'Siga', 'Segue|Seguir|Sigue', 'Ідіть весь час прямо.', 'sigo → siga.'],
    ['Não ___ isso! (fazer, tu)', 'faças', 'fazes|faz|faça', 'Не роби цього!', 'faço → faças.', 'pt'],
    ['___ bom dia à avó. (dizer, tu)', 'Diz', 'Digas|Dizes|Dizer', 'Скажи бабусі «добрий ранок».', 'Коротка форма: diz.', 'pt'],
    ['___ comigo, senhor Silva. (vir, Ви)', 'Venha', 'Vem|Vinha|Vir', 'Ходіть зі мною, пане Сілво.', 'venho → venha.'],
    ['Meninos, ___ a sopa! (comer, vocês)', 'comam', 'comem|comam-se|comer', 'Дітки, їжте суп!', 'vocês: -er → -am.'],
    ['___ paciência! (ter, Ви)', 'Tenha', 'Tem|Tinha|Ter', 'Майте терпіння!', 'tenho → tenha.'],
    ['Não te ___ da chave! (esquecer, tu)', 'esqueças', 'esquece|esqueces|esqueça', 'Не забудь ключ!', 'c → ç перед a.', 'pt'],
    ['Vire à direita no semáforo', 'Поверніть праворуч на світлофорі'],
    ['Não fales tão alto', 'Не говори так голосно', '', 'pt'],
  ],
},
{
  id: 'porpara', title: 'Por чи para', sub: 'Причина проти мети',
  theory: `
Обидва часом перекладаються як «за» або «для». Ось як не плутати.
|! para → куди, для чого | por ← через що, чому
| мета: Estudo **para** passar. — Вчуся, щоб скласти. | причина: Obrigado **por** tudo. — Дякую за все.
| адресат: É **para** ti. — Це для тебе. | обмін, ціна: Comprei **por** dez euros. — Купив за десять євро.
| напрямок: Vou **para** casa. — Іду додому. | шлях: Passo **pelo** parque. — Іду через парк.
| термін: É **para** amanhã. — Це на завтра. | тривалість: **Por** dois dias. — На два дні.
| на думку: **Para** mim, é bom. | частота: Duas vezes **por** semana. — Двічі на тиждень.
> Образ: **para** — стріла, що летить до цілі. **Por** — дорога, якою йдуть, або причина, що штовхає ззаду.
# Злиття
**por** + артикль → pelo, pela, pelos, pelas. **Para** в письмі не зливається, а в розмові звучить як **p’ra, p’ro**.
# Сталі вирази з por
**por favor** — будь ласка, **por exemplo** — наприклад, **por isso** — тому, **por acaso** — випадково, **pelo menos** — принаймні, **por fim** — нарешті.
! **Para + інфінітив** — це «щоб»: *Vim para ajudar.* — Я прийшов, щоб допомогти.`,
  ex: [
    ['Este presente é ___ ti.', 'para', 'por|pelo|a', 'Цей подарунок для тебе.', 'Адресат → para.'],
    ['Obrigado ___ ajuda! (+ a)', 'pela', 'para a|por|da', 'Дякую за допомогу!', 'Причина подяки: por + a = pela.'],
    ['Estudo ___ ter um bom emprego.', 'para', 'por|pelo|de', 'Вчуся, щоб мати добру роботу.', 'Мета → para + інфінітив.'],
    ['Comprei o casaco ___ vinte euros.', 'por', 'para|a|em', 'Я купив куртку за двадцять євро.', 'Обмін, ціна → por.'],
    ['Vou ao ginásio três vezes ___ semana.', 'por', 'para|na|em', 'Ходжу в спортзал тричі на тиждень.', 'Частота → por.'],
    ['O trabalho é ___ amanhã.', 'para', 'por|pelo|em', 'Робота (здати) на завтра.', 'Термін → para.'],
    ['Entrámos ___ janela. (+ a)', 'pela', 'para a|na|por', 'Ми влізли через вікно.', 'Шлях крізь → por + a.', 'pt'],
    ['Já é tarde, vou ___ casa.', 'para', 'por|em|pela', 'Уже пізно, іду додому.', 'Напрямок, надовго → para.'],
    ['Está doente, ___ isso não veio.', 'por', 'para|em|de', 'Він хворий, тому не прийшов.', 'por isso — тому.'],
    ['___ mim, está tudo bem. (на мою думку)', 'Para', 'Por|Pelo|De', 'Як на мене, усе добре.', 'Погляд → para mim.'],
    ['Obrigado por tudo', 'Дякую за все'],
    ['Vim para falar contigo', 'Я прийшов, щоб поговорити з тобою', '', 'pt'],
  ],
},
{
  id: 'sabcon', title: 'Saber чи conhecer', sub: 'і ще: ficar, dever, poder',
  theory: `
Два «знати» і купа «могти» — дрібниці, на яких тримається природність.
# Saber — інформація або вміння
= Sabes onde ele mora? — Знаєш, де він живе?
= Não sei nadar. — Я не вмію плавати.
# Conhecer — знайомство: люди, місця, речі
= Conheces a Rita? — Ти знайомий із Рітою?
= Não conheço o Porto. — Я не був у Порту.
> Тест: після «знати» йде **іменник-людина чи місце** → conhecer. Йде **що, де, як або дієслово** → saber.
# Три «могти»
|! | |
| **poder** — можна, дозволено, є змога | Posso entrar? — Можна ввійти?
| **conseguir** — вдається, є сили | Não consigo dormir. — Не можу заснути.
| **saber** — вміти, навчений | Sei cozinhar. — Умію готувати.
# Ficar — дієслово-хамелеон
- бути розташованим: O hotel **fica** no centro.
- залишатися: **Fico** em casa.
- стати (зміна стану): **Fiquei** contente.
- личити: Esse vestido **fica-te** bem.
# Dever і ter de
**Dever** — слід або мабуть: *Deves descansar*, *Deve ser tarde*. **Ter de** — мусиш, вибору нема.`,
  ex: [
    ['Eu não ___ o teu irmão. (знаю)', 'conheço', 'sei|consigo|posso', 'Я не знаю твого брата.', 'Людина → conhecer.', 'pt'],
    ['Tu ___ que horas são? (знаєш)', 'sabes', 'conheces|podes|consegues', 'Знаєш, котра година?', 'Інформація → saber.', 'pt'],
    ['Ela ___ falar quatro línguas. (уміє)', 'sabe', 'conhece|deve|fica', 'Вона вміє говорити чотирма мовами.', 'Уміння → saber + інфінітив.'],
    ['Não ___ abrir esta garrafa! (мені не вдається)', 'consigo', 'sei|conheço|devo', 'Не можу відкрити цю пляшку!', 'Не вдається → conseguir.'],
    ['___ fumar aqui? (можна?)', 'Posso', 'Consigo|Sei|Fico', 'Можна тут курити?', 'Дозвіл → poder.'],
    ['Onde ___ a estação?', 'fica', 'sabe|deve|conhece', 'Де розташований вокзал?', 'Розташування → ficar.'],
    ['Eu ___ muito triste com a notícia. (став, perfeito)', 'fiquei', 'fui|soube|conheci', 'Я дуже засмутився через новину.', 'Зміна стану → ficar.'],
    ['Vocês já ___ os Açores? (були на)', 'conhecem', 'sabem|podem|ficam', 'Ви вже були на Азорах?', 'Місце → conhecer.'],
    ['Ele não atende. ___ estar ocupado. (мабуть)', 'Deve', 'Sabe|Conhece|Tem', 'Він не відповідає. Мабуть, зайнятий.', 'Припущення → dever.'],
    ['Não sei onde está a chave', 'Не знаю, де ключ'],
    ['Não consigo dormir', 'Не можу заснути'],
  ],
},
];

export const B1 = [
{
  id: 'cpres', title: 'Кон’юнктив: теперішній', sub: 'quero que venhas',
  theory: `
Кон’юнктив — спосіб для того, що **не факт**: бажання, сумнів, емоція. Українською це зазвичай «щоб».
# Як утворити
Беремо форму **eu** теперішнього часу, відкидаємо **-o**, міняємо голосну: **-ar → e**, **-er / -ir → a**.
|! | falar (falo) | comer (como) | fazer (faço)
| eu | fal**e** | com**a** | faç**a**
| tu | fal**es** | com**as** | faç**as**
| ele / você | fal**e** | com**a** | faç**a**
| nós | fal**emos** | com**amos** | faç**amos**
| eles / vocês | fal**em** | com**am** | faç**am**
Сім неправильних: **ser → seja, estar → esteja, ir → vá, haver → haja, saber → saiba, querer → queira, dar → dê**.
# Коли
- бажання: **Quero que** venhas. — Хочу, щоб ти прийшов.
- емоція: **Espero que** estejas bem. — Сподіваюся, у тебе все добре.
- сумнів: **Não acho que** seja verdade. — Не думаю, що це правда.
- оцінка: **É importante que** durmas. — Важливо, щоб ти спав.
- сполучники: **para que** (щоб), **embora** (хоча), **antes que** (перш ніж), **caso** (у разі якщо)
- **talvez** (може) перед дієсловом: Talvez chova.
- **oxalá / tomara que**: Oxalá não chova! — Хоч би не дощило!
! **Acho que** + звичайний час (я впевнений): *Acho que é tarde.* Але **não acho que** + кон’юнктив.
> Якщо діяч один і той самий — інфінітив: *Quero ir* (я хочу, я й іду). Різні — кон’юнктив: *Quero que vás*.`,
  ex: [
    ['Quero que tu ___ comigo. (vir)', 'venhas', 'vens|vires|venha', 'Хочу, щоб ти пішов зі мною.', 'venho → venhas.', 'pt'],
    ['Espero que ___ bem. (estar, vocês)', 'estejam', 'estão|estejem|estiverem', 'Сподіваюся, у вас усе добре.', 'estar → esteja.'],
    ['Talvez ___ amanhã. (chover)', 'chova', 'chove|chover|choverá', 'Можливо, завтра буде дощ.', 'talvez + кон’юнктив.'],
    ['Não acho que ___ verdade. (ser)', 'seja', 'é|será|fosse', 'Не думаю, що це правда.', 'Сумнів → seja.'],
    ['Acho que ele ___ razão. (ter)', 'tem', 'tenha|tivesse|tiver', 'Думаю, він має рацію.', 'acho que без заперечення → звичайний час.'],
    ['É importante que nós ___ cedo. (chegar)', 'cheguemos', 'chegamos|chegemos|chegarmos', 'Важливо, щоб ми прибули рано.', 'g → gu перед e.'],
    ['Embora ___ caro, vou comprar. (ser)', 'seja', 'é|sendo|fosse', 'Хоч це й дорого, я куплю.', 'embora завжди з кон’юнктивом.'],
    ['Fala devagar para que eu ___. (perceber)', 'perceba', 'percebo|perceber|percebe', 'Говори повільно, щоб я зрозумів.', 'para que + кон’юнктив.', 'pt'],
    ['Quero ___ para casa. (ir, я сам)', 'ir', 'vá|que vá|vou', 'Хочу піти додому.', 'Один діяч → інфінітив.'],
    ['Oxalá ele ___ o emprego! (conseguir)', 'consiga', 'consegue|conseguir|consigue', 'Хоч би він отримав цю роботу!', 'consigo → consiga.'],
    ['Espero que tudo corra bem', 'Сподіваюся, усе пройде добре'],
    ['Quero que me digas a verdade', 'Хочу, щоб ти сказав мені правду', '', 'pt'],
  ],
},
{
  id: 'cfut', title: 'Кон’юнктив: майбутній', sub: 'quando puder, se quiseres',
  theory: `
Час, якого немає майже ніде, крім португальської, — а тут він звучить щодня. Вживаємо його для майбутнього після **se** (якщо) та **quando** (коли).
= Quando chegares, liga-me. — Коли приїдеш, подзвони мені.
= Se puder, vou. — Якщо зможу, піду.
# Як утворити
Форма **eles** у perfeito мінус **-am**, плюс закінчення: **–, es, –, mos, em**.
|! | falar (falaram) | ter (tiveram) | ir / ser (foram)
| eu | falar | tiver | for
| tu | falar**es** | tiver**es** | for**es**
| ele / você | falar | tiver | for
| nós | falar**mos** | tiver**mos** | for**mos**
| eles / vocês | falar**em** | tiver**em** | for**em**
У правильних дієслів форма збігається з інфінітивом. Неправильні видають себе: **fizer, puder, quiser, souber, vier, vir (ver), disser, estiver, der, puser, trouxer**.
! **vier** — від vir (прийти), а **vir** — від ver (побачити)! *Se o vires, diz-lhe olá.* — Якщо побачиш його, передай вітання.
# Після яких слів
**se** (якщо), **quando** (коли), **enquanto** (поки), **assim que / logo que** (щойно), **como** (як), **onde** (де), **quem** (хто).
= Faz como quiseres. — Роби, як хочеш.
= Quem chegar primeiro, espera. — Хто прийде першим, хай чекає.
> Ніколи після «якщо» чи «коли» про майбутнє не ставте *vou* або *-ei*: не *quando eu chegarei*, а **quando eu chegar**.`,
  ex: [
    ['Quando ___ a casa, liga-me. (chegar, tu)', 'chegares', 'chegas|chegarás|chegues', 'Коли приїдеш додому, подзвони мені.', 'quando + майбутнє.', 'pt'],
    ['Se eu ___ tempo, vou contigo. (ter)', 'tiver', 'tenho|terei|ter', 'Якщо матиму час, піду з тобою.', 'tiveram → tiver.', 'pt'],
    ['Se ___ sol, vamos à praia. (estar)', 'estiver', 'está|estará|estar', 'Якщо буде сонячно, підемо на пляж.', 'estiveram → estiver.'],
    ['Faz como ___. (querer, tu)', 'quiseres', 'queres|quererás|queiras', 'Роби, як хочеш.', 'quiseram → quiseres.', 'pt'],
    ['Assim que ele ___, começamos. (vir)', 'vier', 'vem|virá|vir', 'Щойно він прийде, починаємо.', 'vieram → vier.'],
    ['Se nós ___, ajudamos. (poder)', 'pudermos', 'podemos|poderemos|podermos', 'Якщо зможемо, допоможемо.', 'puderam → pudermos.'],
    ['Quando eu ___ grande, quero ser piloto. (ser)', 'for', 'sou|serei|ser', 'Коли виросту, хочу бути пілотом.', 'foram → for.'],
    ['Se ___ o João, diz-lhe olá. (ver, tu)', 'vires', 'vês|veres|vieres', 'Якщо побачиш Жуана, передай вітання.', 'ver: viram → vires.', 'pt'],
    ['Quem ___ a resposta, levante a mão. (saber)', 'souber', 'sabe|saber|saiba', 'Хто знає відповідь, підніміть руку.', 'souberam → souber.'],
    ['Enquanto ___, ficamos aqui. (chover)', 'chover', 'chove|choverá|chova', 'Поки йтиме дощ, лишаємося тут.', 'Правильне: збігається з інфінітивом.'],
    ['Se puder vou contigo', 'Якщо зможу, піду з тобою', '', 'pt'],
    ['Quando ele chegar vamos jantar', 'Коли він прийде, вечерятимемо'],
  ],
},
{
  id: 'cimpf', title: 'Якби та умовний спосіб', sub: 'se eu tivesse… compraria',
  theory: `
Нереальне «якби» складається з двох частин:
**Se** + кон’юнктив минулий, + **condicional** (або imperfeito).
= Se eu tivesse dinheiro, comprava uma casa. — Якби я мав гроші, купив би дім.
= Se fosse rico, viajaria mais. — Якби був багатий, подорожував би більше.
# Кон’юнктив минулий
Форма **eles** у perfeito мінус **-ram**, плюс **-sse**.
|! | falar | ter | ser / ir
| eu | fala**sse** | tive**sse** | fo**sse**
| tu | fala**sses** | tive**sses** | fo**sses**
| ele / você | fala**sse** | tive**sse** | fo**sse**
| nós | falá**ssemos** | tivé**ssemos** | fô**ssemos**
| eles / vocês | fala**ssem** | tive**ssem** | fo**ssem**
# Condicional
Інфінітив + **-ia, -ias, -ia, -íamos, -iam**. Три винятки: fazer → **faria**, dizer → **diria**, trazer → **traria**.
@pt > У живій мові Португалії замість condicional частіше чути **imperfeito**: *comprava* = *compraria*. Обидва варіанти правильні.
# Також
- **como se** (наче): Fala como se soubesse tudo. — Говорить, наче все знає.
- прохання в минулому: Pediu que eu **ficasse**. — Попросив, щоб я лишився.
- мрія: Quem me dera que **estivesses** aqui! — От би ти був тут!
|! Наскільки реально? | |
| можливо | Se **tiver** tempo, **vou**. — Якщо матиму час, піду.
| уявно | Se **tivesse** tempo, **ia**. — Якби мав час, пішов би.`,
  ex: [
    ['Se eu ___ dinheiro, viajava. (ter)', 'tivesse', 'tinha|tiver|teria', 'Якби я мав гроші, подорожував би.', 'Нереальна умова → tivesse.'],
    ['Se ___ verão, íamos à praia. (ser)', 'fosse', 'era|for|seria', 'Якби було літо, ми б пішли на пляж.', 'foram → fosse.'],
    ['Eu ___ o mesmo no teu lugar. (fazer, condicional)', 'faria', 'fazeria|farei|fizesse', 'На твоєму місці я зробив би те саме.', 'fazer → faria.', 'pt'],
    ['Se nós ___ mais cedo, apanhávamos o comboio. (sair)', 'saíssemos', 'saímos|sairmos|sairíamos', 'Якби ми вийшли раніше, встигли б на потяг.', 'saíram → saíssemos.', 'pt'],
    ['Fala como se ___ tudo. (saber)', 'soubesse', 'sabe|sabia|souber', 'Говорить, наче все знає.', 'como se + минулий кон’юнктив.'],
    ['Eu ___ de falar consigo. (gostar, condicional)', 'gostaria', 'gostarei|gostasse|gostei', 'Я хотів би з Вами поговорити.', 'Ввічливе бажання.', 'pt'],
    ['Se ___ aqui, tudo era mais fácil. (estar, tu)', 'estivesses', 'estavas|estiveres|estarias', 'Якби ти був тут, усе було б легше.', 'estiveram → estivesses.', 'pt'],
    ['Ele pediu que nós ___ silêncio. (fazer)', 'fizéssemos', 'fazíamos|fizermos|façamos', 'Він попросив, щоб ми були тихо.', 'Прохання в минулому → минулий кон’юнктив.'],
    ['O que ___ se ganhasses a lotaria? (fazer, tu, condicional)', 'farias', 'fazias que|fizesses|farás', 'Що б ти зробив, якби виграв у лотерею?', 'Наслідок → condicional.', 'pt'],
    ['Se eu ___, ajudava-te. (poder)', 'pudesse', 'podia|puder|poderia', 'Якби я міг, допоміг би тобі.', 'puderam → pudesse.', 'pt'],
    ['Eu ___ de falar com o senhor. (gostar, condicional)', 'gostaria', 'gostarei|gostasse|gostei', 'Я хотів би з Вами поговорити.', 'Ввічливе бажання.', 'br'],
    ['Se você ___ aqui, tudo seria mais fácil. (estar)', 'estivesse', 'estava|estiver|estaria', 'Якби ти був тут, усе було б легше.', 'estiveram → estivesse.', 'br'],
    ['Se eu fosse rico comprava um barco', 'Якби я був багатий, купив би човен', '', 'pt'],
    ['Se eu tivesse tempo estudaria mais', 'Якби я мав час, більше б учився'],
  ],
},
{
  id: 'part', title: 'Дієприкметник і складені часи', sub: 'tinha feito, foi escrito',
  theory: `
**Particípio**: -ar → **-ado**, -er / -ir → **-ido**: falado, comido, partido.
Неправильні: **feito** (fazer), **dito** (dizer), **visto** (ver), **escrito** (escrever), **aberto** (abrir), **posto** (pôr), **vindo** (vir), **pago** (pagar), **ganho** (ganhar), **gasto** (gastar).
# Tinha + particípio — передминулий
Дія, що сталася **ще раніше** за іншу минулу.
= Quando cheguei, ele já tinha saído. — Коли я прийшов, він уже пішов.
# Tenho + particípio — останнім часом
! Це не «я зробив»! Це дія, що **повторюється донині**.
= Tenho trabalhado muito. — Останнім часом я багато працюю.
= Não te tenho visto. — Щось тебе давно не видно.
Одноразове «я зробив» — це perfeito: **fiz**.
# Пасив: ser + particípio
Дієприкметник узгоджується, виконавець — через **por**.
= O livro foi escrito por Saramago. — Книжку написав Сарамаґу.
= As casas foram vendidas. — Будинки продали.
# Результат: estar + particípio
= A porta está aberta. — Двері відчинені.
= O jantar está feito. — Вечеря готова.
# Безособове se
= Vende-se casa. — Продається дім.
= Aqui fala-se português. — Тут говорять португальською.`,
  ex: [
    ['Quando cheguei, eles já tinham ___. (sair)', 'saído', 'sairam|saindo|sido', 'Коли я прийшов, вони вже пішли.', 'sair → saído.'],
    ['Já tinhas ___ este filme? (ver)', 'visto', 'vido|vindo|viste', 'Ти вже бачив цей фільм раніше?', 'ver → visto; vindo — це від vir.', 'pt'],
    ['O bolo foi ___ pela avó. (fazer)', 'feito', 'fazido|fez|feita', 'Торт приготувала бабуся.', 'fazer → feito; bolo — чол. рід.'],
    ['As cartas foram ___ ontem. (escrever)', 'escritas', 'escrevidas|escrito|escritos', 'Листи написали вчора.', 'Узгодження: жіночий, множина.'],
    ['A porta está ___. (abrir)', 'aberta', 'abrida|aberto|abriu', 'Двері відчинені.', 'abrir → aberto/a.'],
    ['Ultimamente ___ trabalhado muito. (eu)', 'tenho', 'tinha|sou|fui', 'Останнім часом я багато працюю.', 'Повторюється донині → tenho + -ado.'],
    ['Ontem eu ___ um bolo. (fazer, один раз)', 'fiz', 'tenho feito|tinha feito|faço', 'Учора я спік торт.', 'Одноразова дія → perfeito.'],
    ['O quadro foi pintado ___ Paula Rego.', 'por', 'para|de|com', 'Картину намалювала Паула Регу.', 'Виконавець пасиву → por.'],
    ['Aqui ___ peixe fresco. (vender, безособове)', 'vende-se', 'vendem-no|vendido|se vendeu', 'Тут продають свіжу рибу.', 'Безособове se.', 'pt'],
    ['A conta já está ___. (pagar)', 'paga', 'pagado|pago|pagou', 'Рахунок уже оплачено.', 'pagar → pago; conta — жін. рід.'],
    ['O livro foi escrito por uma mulher', 'Книжку написала жінка'],
    ['Quando cheguei ele já tinha saído', 'Коли я прийшов, він уже пішов'],
  ],
},
{
  id: 'infp', title: 'Особовий інфінітив', sub: 'para falarmos, ao saíres',
  theory: `
Португальська родзинка: інфінітив, що **змінюється за особами**. Дає змогу обійтися без «щоб» і кон’юнктива.
|! | falar | ter
| eu | falar | ter
| tu | falar**es** | ter**es**
| ele / você | falar | ter
| nós | falar**mos** | ter**mos**
| eles / vocês | falar**em** | ter**em**
Закінчення ті самі, що в майбутнього кон’юнктива, але основа завжди **інфінітив**, без винятків.
# Коли
Після прийменника або безособового виразу, якщо треба показати, **хто** діє:
= É melhor irmos já. — Нам краще йти зараз.
= Trouxe pão para comerem. — Я приніс хліба, щоб ви (вони) поїли.
= Depois de chegares, descansa. — Після того як приїдеш, відпочинь.
= É difícil eles perceberem. — Їм важко зрозуміти.
Прийменники: **para, sem, antes de, depois de, até, por, ao** (коли / щойно).
= Ao saírem, fechem a porta. — Виходячи, зачиніть двері.
|! З інфінітивом | З кон’юнктивом
| Pediu **para ficarmos**. | Pediu **que ficássemos**.
| **antes de saíres** | **antes que saias**
> Лівий стовпчик простіший і звучить природніше. Коли сумніваєтеся щодо кон’юнктива — перебудуйте фразу так.
! **de + o** перед підметом не зливається в письмі: *antes **de o** João chegar*.`,
  ex: [
    ['É melhor nós ___ já. (ir)', 'irmos', 'ir|vamos|formos', 'Нам краще йти вже.', 'nós → -mos; основа — інфінітив.'],
    ['Trouxe água para vocês ___. (beber)', 'beberem', 'bebem|beberam|bebam', 'Я приніс води, щоб ви попили.', 'vocês → -em.'],
    ['Depois de ___, liga-me. (chegar, tu)', 'chegares', 'chegar|chegas|cheguem', 'Після того як приїдеш, подзвони.', 'tu → -es.', 'pt'],
    ['Saíram sem eu ___. (ver)', 'ver', 'veja|vi|vir', 'Вони вийшли так, що я не побачив.', 'eu → без закінчення.'],
    ['Ao ___, fechem a porta. (sair, vocês)', 'saírem', 'saem|sairam|saiam', 'Виходячи, зачиніть двері.', 'sair → saírem, з наголосом.'],
    ['É importante ___ juntos. (estar, nós)', 'estarmos', 'estamos|estivermos|estejamos', 'Важливо, щоб ми були разом.', 'nós → -mos.'],
    ['Antes de ___ dormir, lava os dentes. (ir, tu)', 'ires', 'fores|vais|vás', 'Перш ніж іти спати, почисть зуби.', 'основа ir + es.', 'pt'],
    ['Não há razão para eles ___ medo. (ter)', 'terem', 'têm|tiverem|tenham', 'Їм немає причин боятися.', 'ter + em.'],
    ['Ela pediu para nós ___. (esperar)', 'esperarmos', 'esperamos|esperemos|esperávamos', 'Вона попросила нас зачекати.', 'para + особовий інфінітив.'],
    ['É melhor irmos para casa', 'Нам краще йти додому'],
    ['É difícil eles chegarem cedo', 'Їм важко прийти рано'],
  ],
},
{
  id: 'conn', title: 'Que, quem, cujo та зв’язки', sub: 'Довгі речення без страху',
  theory: `
# Відносні слова
|! | |
| **que** — який, що (універсальне) | O livro **que** li. — Книжка, яку я прочитав.
| **quem** — який (люди, після прийменника) | A pessoa com **quem** falei. — Людина, з якою я говорив.
| **onde** — де | A rua **onde** moro. — Вулиця, де я живу.
| **o que** — те, що | Não sei **o que** dizer. — Не знаю, що сказати.
| **cujo / cuja** — чий | O homem **cuja** filha… — Чоловік, чия донька…
| **o qual / a qual** — який (формально) | A razão pela **qual** saí. — Причина, з якої я пішов.
! Прийменник стоїть **перед** відносним словом: *a cidade **de que** gosto* — місто, яке мені подобається (gostar **de**).
> **Cujo** узгоджується з річчю після нього, а не з власником: *o autor cuj**os livros*** — автор, чиї книжки.
# Сполучники, що роблять мову дорослою
|! | |
| **no entanto, contudo** — однак | É caro; no entanto, vale a pena.
| **portanto, por isso** — отже, тому | Chove, portanto fico.
| **apesar de** + інфінітив / іменник — попри | Apesar da chuva, saímos.
| **embora** + кон’юнктив — хоча | Embora chova, saímos.
| **a não ser que** + кон’юнктив — хіба що | Vou, a não ser que chova.
| **ou seja** — тобто | Às 14h, ou seja, depois do almoço.
| **em vez de** — замість | Bebe água em vez de vinho.
| **quanto mais… mais** — що більше… то | Quanto mais leio, mais aprendo.
= Quanto mais pratico, melhor falo. — Що більше практикуюся, то краще говорю.`,
  ex: [
    ['O filme ___ vi ontem é ótimo.', 'que', 'quem|onde|cujo', 'Фільм, який я бачив учора, чудовий.', 'Універсальне → que.'],
    ['A rapariga com ___ falei é sueca.', 'quem', 'que quem|onde|cuja', 'Дівчина, з якою я говорив, — шведка.', 'Людина після прийменника → quem.', 'pt'],
    ['O bairro ___ moro é calmo.', 'onde', 'que|quem|cujo', 'Район, де я живу, спокійний.', 'Місце → onde.'],
    ['Não percebo ___ dizes. (те, що)', 'o que', 'que o|qual|quem', 'Не розумію, що ти кажеш.', 'те, що = o que.', 'pt'],
    ['O escritor ___ livros adoro nasceu aqui.', 'cujos', 'cujo|cuja|que', 'Письменник, чиї книжки я обожнюю, народився тут.', 'Узгодження з livros.'],
    ['É a cidade ___ que mais gosto.', 'de', 'em|a|para', 'Це місто, яке я люблю найбільше.', 'gostar de → de que.'],
    ['___ da chuva, fomos passear.', 'Apesar', 'Embora|Contudo|Portanto', 'Попри дощ, ми пішли гуляти.', 'apesar de + іменник.'],
    ['___ chova, vamos passear.', 'Embora', 'Apesar|Porque|Se', 'Хоч і дощить, ми йдемо гуляти.', 'embora + кон’юнктив.'],
    ['Bebe chá em ___ de café.', 'vez', 'lugar que|vês|troca', 'Пий чай замість кави.', 'em vez de — замість.'],
    ['Quanto mais estudo, ___ sei.', 'mais', 'muito|tanto|maior', 'Що більше вчуся, то більше знаю.', 'quanto mais… mais.'],
    ['A rua onde moro é calma', 'Вулиця, де я живу, спокійна'],
    ['Quanto mais leio mais aprendo', 'Що більше читаю, то більше вчуся'],
  ],
},
];
