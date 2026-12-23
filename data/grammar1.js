// Граматика A1. Розмітка theory:
//  # підзаголовок | "|! шапка таблиці" і "| рядок" | "= португальською — українською" | "> порада" | "! увага" | "- список"
//  @pt / @br на початку рядка — лише для відповідного варіанта мови
// ex: [речення з ___, відповідь, 'хибні|варіанти', переклад, пояснення, регіон?]  або  [речення, переклад] — скласти зі слів
export const A1 = [
{
  id: 'som', title: 'Звуки й наголос', sub: 'Читати вголос без страху',
  theory: `
Португальська читається майже за правилами. Вивчіть десяток сполучень — і зможете прочитати будь-яку вивіску.
# Літери, що звучать не так, як здається
|! Пишемо | Звучить | Приклад
| **ç** | с | a praça — площа
| **ch** | ш | a chave — ключ
| **lh** | ль | o filho — син
| **nh** | нь | o vinho — вино
| **j**, **ge**, **gi** | ж | hoje — сьогодні
| **h** на початку | мовчить | a hora — година
| **qu** перед e, i | к | quem — хто
| **gu** перед e, i | ґ | a guerra — війна
| **s** між голосними | з | a casa — дім
| **ss** | с | a passagem — прохід
| **rr**, **r** на початку | гортанне «р» | o carro — авто
| **x** | найчастіше ш | o peixe — риба
# Носові звуки
Тильда та **m** / **n** в кінці складу означають: повітря йде через ніс, а сама «м» майже не чутна.
= o pão — хліб
= a mãe — мама
= bom — добрий
= as lições — уроки
# Наголос: три правила
- Слово на **-a, -e, -o** (також + s, m) → наголос на передостанньому складі: **ca**sa, **fa**lam.
- Слово на **-r, -l, -z, -i, -u** → на останньому: fa**lar**, pa**pel**.
- Є значок (**á, ê, ó…**) → наголос саме там: ca**fé**, **mé**dico.
@pt > У Португалії ненаголошені **e** та **o** майже зникають: *telefone* звучить як «тлфон», а кінцеве **s** — як «ш». Тому слухайте кожне слово: очима ви впізнаєте його раніше, ніж вухом.
@br > У Бразилії **de** й **te** в ненаголошеній позиції звучать як «джі» і «чі», а голосні вимовляють відкрито й повністю.
! **avó** (бабуся, відкрите «о») і **avô** (дідусь, закрите «о») відрізняє лише якість голосного.`,
  ex: [
    ['Perdi a ___ de casa. (ключ)', 'chave', 'xave|shave|jave', 'Я загубив ключ від дому.', 'Звук «ш» на початку слова тут пишемо як ch.'],
    ['O meu ___ chama-se Tiago. (син)', 'filho', 'filio|filo|fillo', 'Мого сина звати Тіаґу.', 'Звук «ль» пишемо як lh.'],
    ['Um copo de ___ tinto. (вино)', 'vinho', 'vino|viño|vinio', 'Келих червоного вина.', 'Звук «нь» — це nh.'],
    ['Compro ___ na padaria. (хліб)', 'pão', 'pao|pam|pãu', 'Купую хліб у пекарні.', 'Носовий дифтонг ão пишемо з тильдою.'],
    ['A ___ é grande. (площа)', 'praça', 'praca|prassa|prasa', 'Площа велика.', 'ç дає звук «с» перед a, o, u.'],
    ['A minha ___ faz bolos. (бабуся)', 'avó', 'avô|avo|avõ', 'Моя бабуся пече торти.', 'avó — бабуся, avô — дідусь.'],
    ['O meu ___ é pescador. (дідусь)', 'avô', 'avó|avo|avão', 'Мій дідусь — рибалка.', 'Циркумфлекс ô — закритий звук, дідусь.'],
    ['Vou ao ___. (лікар)', 'médico', 'medico|medíco|medicó', 'Йду до лікаря.', 'Наголос на третьому складі з кінця завжди позначають.'],
    ['Quero um ___, por favor. (кава)', 'café', 'cafe|cafê|cáfe', 'Каву, будь ласка.', 'Відкрите наголошене e в кінці → é.'],
  ],
},
{
  id: 'artigos', title: 'Рід і артиклі', sub: 'o, a, um, uma',
  theory: `
Іменник буває або чоловічого, або жіночого роду. Середнього немає. Артикль — це «ярлик» роду, тож вчіть слово **одразу з ним**: не *mesa*, а **a mesa**.
|! | Чоловічий | Жіночий
| означений | **o** livro | **a** mesa
| означений, множина | **os** livros | **as** mesas
| неозначений | **um** livro | **uma** mesa
| неозначений, множина | **uns** livros | **umas** mesas
**O / a** — конкретна, відома річ. **Um / uma** — якась, одна з багатьох.
= Há um café na esquina. — На розі є (якась) кав’ярня.
= O café fecha às oito. — (Та сама) кав’ярня зачиняється о восьмій.
# Як вгадати рід
- **-o** → чоловічий: o carro, o vinho
- **-a** → жіночий: a casa, a rua
- **-ção, -dade, -gem** → жіночий: a estação, a cidade, a viagem
- **-or, -l, -ume** → зазвичай чоловічий: o calor, o hotel
! Винятки, які трапляються щодня: **o dia, o mapa, o problema, o sistema, o programa** — чоловічі. **a mão, a tribo, a foto** — жіночі.
> Рід часто не збігається з українським: книга — **o livro**, риба — **o peixe**, вода — **a água**, ніс — **o nariz**.
# Артикль перед ім’ям
@pt У Португалії перед іменем людини майже завжди стоїть артикль: **o** João, **a** Maria.
@br У Бразилії артикль перед іменем залежить від регіону; можна й без нього.
= A Ana é a minha irmã. — Аня — моя сестра.`,
  ex: [
    ['___ mesa é nova.', 'A', 'O|Os|Um', 'Стіл новий.', 'mesa закінчується на -a → жіночий рід.'],
    ['___ problema é simples.', 'O', 'A|As|Uma', 'Проблема проста.', 'Слова грецького походження на -ma — чоловічі.'],
    ['Hoje é ___ dia especial.', 'um', 'uma|a|umas', 'Сьогодні особливий день.', 'dia — чоловічого роду, хоч і на -a.'],
    ['___ cidade é antiga.', 'A', 'O|Um|Os', 'Місто старе.', '-dade → жіночий рід.'],
    ['Há ___ farmácia aqui perto?', 'uma', 'um|o|uns', 'Тут поруч є аптека?', 'Якась аптека, невідомо яка → неозначений артикль.'],
    ['___ livros estão na mesa.', 'Os', 'As|O|Umas', 'Книжки на столі.', 'livro чоловічого роду, множина → os.'],
    ['Tenho ___ mão fria.', 'uma', 'um|o|uns', 'У мене одна рука холодна.', 'mão — жіночого роду, хоч і на -o.'],
    ['___ estação fica longe.', 'A', 'O|Um|Os', 'Вокзал далеко.', '-ção → жіночий рід.'],
    ['Preciso de ___ mapa.', 'um', 'uma|a|umas', 'Мені потрібна мапа.', 'o mapa — виняток, чоловічий рід.'],
    ['___ viagem foi longa.', 'A', 'O|Um|Os', 'Подорож була довга.', '-gem → жіночий рід.'],
    ['A água está fria', 'Вода холодна'],
    ['Há um café na esquina', 'На розі є кав’ярня'],
  ],
},
{
  id: 'plural', title: 'Множина', sub: '-s, -es, -ões, -ais',
  theory: `
Основне правило просте: додаємо **-s**. Решта залежить від кінцівки.
|! Кінцівка | Множина | Приклад
| голосна | **+ s** | a casa → as casas
| **-r, -z, -s** | **+ es** | a mulher → as mulheres
| **-m** | **-ns** | o homem → os homens
| **-al, -ol, -ul** | **-ais, -óis, -uis** | o hotel → os hotéis
| **-el** | **-éis** | o papel → os papéis
| **-il** (наголос) | **-is** | o barril → os barris
| **-ão** (більшість) | **-ões** | a estação → as estações
# Три долі -ão
- найчастіше **-ões**: o avião → os aviões, a lição → as lições
- інколи **-ães**: o pão → os pães, o cão → os cães, o alemão → os alemães
- інколи **-ãos**: a mão → as mãos, o irmão → os irmãos
> Не певні щодо -ão? Ставте **-ões**: це правильно у переважній більшості випадків.
! Слова на **-s** з ненаголошеним останнім складом не змінюються: o lápis → os lápis.
Артикль, прикметник і займенник теж стають у множину:
= Os meus amigos são simpáticos. — Мої друзі приємні.`,
  ex: [
    ['Os ___ chegam às nove. (avião)', 'aviões', 'aviãos|aviães|avions', 'Літаки прибувають о дев’ятій.', '-ão → -ões — найчастіший варіант.'],
    ['Compro dois ___. (pão)', 'pães', 'pões|pãos|pãoes', 'Купую дві хлібини.', 'pão → pães — запам’ятайте окремо.'],
    ['Lava as ___! (mão)', 'mãos', 'mões|mães|mãoes', 'Помий руки!', 'mão → mãos.'],
    ['Os ___ são caros. (hotel)', 'hotéis', 'hotels|hoteles|hotéles', 'Готелі дорогі.', '-el → -éis.'],
    ['Estas ___ trabalham aqui. (mulher)', 'mulheres', 'mulhers|mulheris|mulherões', 'Ці жінки працюють тут.', '-r → + es.'],
    ['Os ___ jogam futebol. (homem)', 'homens', 'homems|homemes|homes', 'Чоловіки грають у футбол.', '-m → -ns.'],
    ['Tenho três ___. (irmão)', 'irmãos', 'irmões|irmães|irmãoes', 'Маю трьох братів.', 'irmão → irmãos.'],
    ['Faltam alguns ___. (papel)', 'papéis', 'papels|papeles|papeis', 'Бракує деяких паперів.', '-el → -éis, з наголосом.'],
    ['Há dois ___ no jardim. (cão)', 'cães', 'cões|cãos|cãoes', 'У саду дві собаки.', 'cão → cães.', 'pt'],
    ['As ___ são fáceis. (lição)', 'lições', 'liçãos|liçães|liçãoes', 'Уроки легкі.', '-ção → завжди -ções.'],
    ['Os meus irmãos são altos', 'Мої брати високі'],
    ['As estações estão cheias', 'Вокзали переповнені'],
  ],
},
{
  id: 'ser', title: 'Займенники та ser', sub: 'Хто я і звідки',
  theory: `
|! Займенник | ser |
| eu — я | **sou** |
| tu — ти | **és** |
| ele / ela / você — він / вона / Ви | **é** |
| nós — ми | **somos** |
| eles / elas / vocês — вони / ви | **são** |
В українській дієслова «є» зазвичай не видно: «Я — Тарас». У португальській воно **обов’язкове**.
= Eu sou o Taras. — Я Тарас.
= Somos de Lviv. — Ми зі Львова.
= Ela é professora. — Вона вчителька.
# Займенник можна опустити
Форма дієслова вже показує особу, тож **Sou ucraniano** звучить природніше, ніж *Eu sou ucraniano*.
# Коли вживаємо ser
- хто це: É o meu irmão.
- походження: Sou da Ucrânia.
- професія: É médica. (без артикля!)
- постійна риса: O João é alto.
- час і дата: São três horas.
@pt ! «Ти» — **tu** з друзями й родиною. До незнайомих — **o senhor / a senhora** або просто форма третьої особи: *Quer um saco?* Слово *você* в Португалії багатьом здається різкуватим, тож краще його не вимовляти.
@br ! У Бразилії «ти» — це здебільшого **você** з дієсловом у третій особі: *Você é daqui?* **Tu** чути в деяких регіонах.
> Національність пишемо з малої літери: **ucraniano / ucraniana**.`,
  ex: [
    ['Eu ___ ucraniano.', 'sou', 'és|é|somos', 'Я українець.', 'eu → sou.'],
    ['Nós ___ de Kyiv.', 'somos', 'são|sou|é', 'Ми з Києва.', 'nós → somos.'],
    ['Tu ___ muito simpática.', 'és', 'é|são|sou', 'Ти дуже мила.', 'tu → és.', 'pt'],
    ['Você ___ muito simpática.', 'é', 'és|são|sou', 'Ти дуже мила.', 'você → форма третьої особи é.', 'br'],
    ['A Marta ___ médica.', 'é', 'és|são|está', 'Марта — лікарка.', 'Професія → ser; без артикля.'],
    ['Eles ___ meus amigos.', 'são', 'é|somos|sou', 'Вони мої друзі.', 'eles → são.'],
    ['___ três horas.', 'São', 'É|Estão|Somos', 'Третя година.', 'Години від двох і більше — множина: são.'],
    ['O senhor ___ português?', 'é', 'és|são|está', 'Ви португалець?', 'Ввічливе «Ви» — третя особа однини.'],
    ['Eu e a Ana ___ colegas.', 'somos', 'são|sou|é', 'Ми з Анею колеги.', 'eu e a Ana = nós.'],
    ['Sou da Ucrânia', 'Я з України'],
    ['O meu pai é médico', 'Мій тато — лікар'],
    ['Eles são muito simpáticos', 'Вони дуже приємні'],
  ],
},
{
  id: 'estar', title: 'Estar проти ser', sub: 'Стан чи сутність',
  theory: `
Обидва дієслова перекладаються як «бути», але португальці чітко їх розрізняють.
|! | estar
| eu | **estou**
| tu | **estás**
| ele / você | **está**
| nós | **estamos**
| eles / vocês | **estão**
|! ser — яким є | estar — у якому стані зараз
| É simpático. Він приємний (характер). | Está cansado. Він утомлений (зараз).
| A sopa é boa. Суп — смачна страва. | A sopa está boa. Цей суп удався.
| É aborrecido. Він нудний. | Está aborrecido. Він знудився.
# Де що розташоване
- люди й рухомі речі → **estar**: O João está em casa.
- будівлі, міста → **ser** або **ficar**: O banco é ali. Braga fica no norte.
= A chave está na mesa. — Ключ на столі.
= Onde é a casa de banho? — Де тут туалет?
# Відчуття: estar com
Де ми кажемо «мені холодно», португальці «є з холодом».
= Estou com fome. — Я голодний.
= Estás com frio? — Тобі холодно?
> Підказка: якщо подумки можна додати «зараз» — швидше за все, це **estar**.
! «Одружений» — переважно **ser**: Sou casado. А «мертвий», хоч це й назавжди, — **estar**: Está morto. Тут важить результат зміни, а не тривалість.`,
  ex: [
    ['Hoje eu ___ cansado.', 'estou', 'sou|está|é', 'Сьогодні я втомлений.', 'Тимчасовий стан → estar.'],
    ['Lisboa ___ a capital de Portugal.', 'é', 'está|são|estão', 'Лісабон — столиця Португалії.', 'Сутність, визначення → ser.'],
    ['O João ___ em casa.', 'está', 'é|estou|são', 'Жуан удома.', 'Де перебуває людина → estar.'],
    ['Nós ___ com fome.', 'estamos', 'somos|temos|são', 'Ми голодні.', 'estar com + відчуття.'],
    ['Ela ___ alta e loira.', 'é', 'está|és|estão', 'Вона висока й білява.', 'Постійна зовнішність → ser.'],
    ['O café ___ frio!', 'está', 'é|estás|são', 'Кава холодна (вистигла)!', 'Стан саме цієї кави → estar.'],
    ['As chaves ___ na mesa.', 'estão', 'são|está|é', 'Ключі на столі.', 'Розташування речей → estar.'],
    ['Hoje ___ sexta-feira.', 'é', 'está|estão|são', 'Сьогодні п’ятниця.', 'Дні й дати → ser.'],
    ['Porque ___ tristes, meninos? (vocês)', 'estão', 'são|está|estamos', 'Чому ви сумні, дітки?', 'Настрій зараз → estar.'],
    ['Eu ___ de Odesa, mas agora moro em Faro.', 'sou', 'estou|é|está', 'Я з Одеси, але зараз живу у Фару.', 'Походження → ser.'],
    ['A chave está na mesa', 'Ключ на столі'],
    ['Hoje estou muito cansado', 'Сьогодні я дуже втомлений'],
  ],
},
{
  id: 'ter', title: 'Ter і há', sub: 'У мене є / існує',
  theory: `
«У мене є» португальською — «я маю»: дієслово **ter**.
|! | ter
| eu | **tenho**
| tu | **tens**
| ele / você | **tem**
| nós | **temos**
| eles / vocês | **têm**
= Tenho dois filhos. — У мене двоє дітей.
= Não temos tempo. — У нас немає часу.
# Вік — теж ter
= Quantos anos tens? — Скільки тобі років?
= Tenho trinta anos. — Мені тридцять.
# Мусити: ter de
@pt **Ter de** + інфінітив = мусити.
@br **Ter que** (або ter de) + інфінітив = мусити.
= Tenho de trabalhar. — Мушу працювати.
# Há — «є, існує»
**Há** (від haver) не змінюється: однина й множина однакові.
= Há um problema. — Є проблема.
= Há muitos turistas. — Є багато туристів.
@br > У розмовній бразильській замість **há** зазвичай кажуть **tem**: *Tem um problema.*
! Різниця: **está** — де саме відома річ, **há** — чи існує така взагалі. *Há um banco aqui?* — Тут є банк? *Onde está o meu cartão?* — Де моя картка?
> **Há** також означає «тому» в часі: **há dois anos** — два роки тому.`,
  ex: [
    ['Eu ___ um irmão.', 'tenho', 'tem|tens|sou', 'У мене є брат.', 'eu → tenho.'],
    ['Eles ___ três filhos.', 'têm', 'tem|temos|há', 'У них троє дітей.', 'Множина têm — з циркумфлексом.'],
    ['Quantos anos ___ a Sofia?', 'tem', 'é|está|têm', 'Скільки років Софії?', 'Вік виражаємо через ter.'],
    ['___ muitos cafés nesta rua.', 'Há', 'Hão|São|Estão', 'На цій вулиці багато кав’ярень.', 'há не має множини.'],
    ['Nós ___ de sair já.', 'temos', 'há|somos|têm', 'Ми мусимо вже йти.', 'ter de + інфінітив = мусити.'],
    ['Cheguei a Portugal ___ dois anos.', 'há', 'a|tem|é', 'Я приїхав до Португалії два роки тому.', 'há + час = тому.'],
    ['Tu ___ tempo amanhã?', 'tens', 'tem|tenho|és', 'Маєш час завтра?', 'tu → tens.', 'pt'],
    ['Aqui não ___ rede.', 'há', 'está|é|têm', 'Тут немає мережі.', 'Існування → há.'],
    ['Eu ___ trinta e cinco anos.', 'tenho', 'sou|estou|há', 'Мені тридцять п’ять.', 'Вік → ter.'],
    ['Não tenho tempo hoje', 'Сьогодні я не маю часу'],
    ['Há um banco aqui perto', 'Тут поруч є банк'],
    ['Tenho de comprar pão', 'Мушу купити хліб'],
  ],
},
{
  id: 'ar', title: 'Дієслова на -ar', sub: 'falar, morar, trabalhar',
  theory: `
Найбільша й найслухняніша група. Відкидаємо **-ar**, додаємо закінчення.
|! | falar — говорити
| eu | fal**o**
| tu | fal**as**
| ele / você | fal**a**
| nós | fal**amos**
| eles / vocês | fal**am**
= Falo um pouco de português. — Я трохи говорю португальською.
= Onde moras? — Де ти живеш?
= Eles trabalham muito. — Вони багато працюють.
Так само: **morar** (мешкати), **trabalhar** (працювати), **comprar** (купувати), **estudar** (вчитися), **pagar** (платити), **chegar** (прибувати), **ficar** (залишатися).
# Що означає цей час
Звичку, факт або те, що станеться зовсім скоро.
= Trabalho num hotel. — Працюю в готелі.
= Amanhã falo contigo. — Завтра з тобою поговорю.
> **-am** в кінці — ненаголошене, звучить як «-ау(н)»: *falam* → «фáлау».
! Дія просто зараз — інша конструкція: ви вивчите її в темі «Дія просто зараз».`,
  ex: [
    ['Eu ___ em Lisboa. (morar)', 'moro', 'mora|moras|moram', 'Я живу в Лісабоні.', 'eu → -o.'],
    ['Nós ___ português. (falar)', 'falamos', 'falam|falemos|falimos', 'Ми говоримо португальською.', 'nós → -amos.'],
    ['Eles ___ num restaurante. (trabalhar)', 'trabalham', 'trabalha|trabalhamos|trabalhem', 'Вони працюють у ресторані.', 'eles → -am.'],
    ['O comboio ___ às dez. (chegar)', 'chega', 'chego|chegam|chegas', 'Потяг прибуває о десятій.', 'ele → -a.', 'pt'],
    ['Tu ___ muito rápido. (falar)', 'falas', 'fala|falo|falam', 'Ти говориш дуже швидко.', 'tu → -as.', 'pt'],
    ['Você ___ muito rápido. (falar)', 'fala', 'falas|falo|falam', 'Ти говориш дуже швидко.', 'você → -a.', 'br'],
    ['A minha mãe ___ muito bem. (cozinhar)', 'cozinha', 'cozinho|cozinham|cozinhas', 'Моя мама дуже добре готує.', 'ela → -a.'],
    ['Quem ___ a conta? (pagar)', 'paga', 'pago|pagam|pague', 'Хто платить за рахунком?', 'quem → третя особа однини.'],
    ['Eu ___ pão todos os dias. (comprar)', 'compro', 'compra|compras|comprar', 'Я купую хліб щодня.', 'eu → -o.'],
    ['Vocês ___ à noite? (estudar)', 'estudam', 'estudais|estuda|estudamos', 'Ви вчитеся ввечері?', 'vocês → -am.'],
    ['Nós moramos perto da praia', 'Ми живемо поруч із пляжем'],
    ['Ela trabalha num hospital', 'Вона працює в лікарні'],
  ],
},
{
  id: 'erir', title: 'Дієслова на -er та -ir', sub: 'comer, viver, abrir',
  theory: `
Дві групи різняться лише формою **nós**.
|! | comer — їсти | abrir — відчиняти
| eu | com**o** | abr**o**
| tu | com**es** | abr**es**
| ele / você | com**e** | abr**e**
| nós | com**emos** | abr**imos**
| eles / vocês | com**em** | abr**em**
= Não como carne. — Я не їм м’яса.
= A loja abre às dez. — Крамниця відчиняється о десятій.
# Зміни в першій особі
Орфографія зберігає звук: conhe**ç**o (conhecer), prote**j**o (proteger).
Частина дієслів на **-ir** змінює голосну тільки в **eu**:
|! Інфінітив | eu | ele
| dormir — спати | d**u**rmo | dorme
| sentir — відчувати | s**i**nto | sente
| vestir — одягати | v**i**sto | veste
| servir — подавати | s**i**rvo | serve
| preferir — воліти | pref**i**ro | prefere
І зовсім своєрідні: **peço** (pedir), **ouço** (ouvir), **perco** (perder).
= Durmo sete horas. — Я сплю сім годин.
= Prefiro chá. — Я волію чай.`,
  ex: [
    ['Eu ___ muita água. (beber)', 'bebo', 'bebe|bebes|beba', 'Я п’ю багато води.', 'eu → -o.'],
    ['Nós ___ em Braga. (viver)', 'vivemos', 'vivimos|vivem|vivamos', 'Ми живемо в Бразі.', '-er: nós → -emos.'],
    ['Nós ___ a loja às nove. (abrir)', 'abrimos', 'abremos|abrem|abramos', 'Ми відчиняємо крамницю о дев’ятій.', '-ir: nós → -imos.'],
    ['Eu ___ mal quando está calor. (dormir)', 'durmo', 'dormo|dorme|durmi', 'Я погано сплю, коли спекотно.', 'o → u у першій особі.'],
    ['Eu ___ um café, por favor. (preferir)', 'prefiro', 'prefero|prefere|preferio', 'Я волію каву, будь ласка.', 'e → i у першій особі.'],
    ['Eles ___ peixe à sexta. (comer)', 'comem', 'comam|come|comemos', 'Вони їдять рибу щоп’ятниці.', 'eles → -em.'],
    ['Eu não ___ essa pessoa. (conhecer)', 'conheço', 'conheco|conhece|conhejo', 'Я не знаю цієї людини.', 'c → ç перед o, щоб зберегти «с».'],
    ['Eu ___ desculpa. (pedir)', 'peço', 'pedo|pido|pede', 'Прошу вибачення.', 'pedir → peço — запам’ятайте.'],
    ['Não ___ nada! (ouvir, eu)', 'ouço', 'ouvo|ouve|ouvio', 'Нічого не чую!', 'ouvir → ouço.'],
    ['Os museus ___ às dez. (abrir)', 'abrem', 'abram|abre|abrimos', 'Музеї відчиняються о десятій.', 'eles → -em.'],
    ['A loja abre às dez', 'Крамниця відчиняється о десятій'],
    ['Eu durmo sete horas', 'Я сплю сім годин'],
  ],
},
{
  id: 'neg', title: 'Заперечення й питання', sub: 'não, nunca, o que, onde',
  theory: `
# Ні
Просто ставимо **não** перед дієсловом.
= Não falo francês. — Я не говорю французькою.
= Não, não quero. — Ні, не хочу.
Подвійне заперечення — норма, як і в українській:
= Não vejo nada. — Я нічого не бачу.
= Não conheço ninguém. — Я нікого не знаю.
Але якщо заперечне слово **попереду**, *não* зникає: **Nunca** bebo. **Ninguém** sabe.
# Питання «так чи ні»
Порядок слів не змінюється, працює лише інтонація.
= Falas português? — Ти говориш португальською?
# Відповідаємо дієсловом
Замість «так» португальці повторюють дієслово:
= — Tens tempo? — Tenho. — — Маєш час? — Маю.
# Питальні слова
|! | |
| **o que** — що | O que queres?
| **quem** — хто | Quem é?
| **onde** — де | Onde moras?
| **aonde / para onde** — куди | Para onde vais?
| **quando** — коли | Quando chegas?
| **como** — як | Como estás?
| **quanto / quantos / quanta / quantas** — скільки | Quantos anos tens?
| **qual / quais** — котрий | Qual é o teu nome?
> Питання часто підсилюють вставкою **é que**, яка не перекладається: *Onde é que moras?* = *Onde moras?* Це найуживаніша форма в розмові.
@pt ! **Porque** — «чому» і «бо». Окремо, наприкінці фрази, — **porquê**: *Não vens? Porquê?*
@br ! «Чому» — **por que**, «бо» — **porque**, наприкінці питання — **por quê**.`,
  ex: [
    ['Eu ___ falo francês.', 'não', 'nada|nunca não|nem não', 'Я не говорю французькою.', 'não стоїть перед дієсловом.'],
    ['Não quero ___.', 'nada', 'tudo|algo não|sempre', 'Я нічого не хочу.', 'Подвійне заперечення: não… nada.'],
    ['___ sabe a resposta.', 'Ninguém', 'Nada|Alguém não|Não ninguém', 'Ніхто не знає відповіді.', 'Ninguém попереду → не потребує não.'],
    ['___ moras? — Em Faro.', 'Onde', 'Quando|Quem|Como', 'Де ти живеш? — У Фару.', 'onde — де.'],
    ['___ custa este livro?', 'Quanto', 'Quantos|Qual|Quando', 'Скільки коштує ця книжка?', 'Ціна → quanto.'],
    ['___ irmãs tens?', 'Quantas', 'Quantos|Quanto|Quais', 'Скільки в тебе сестер?', 'Узгоджуємо з irmãs: жіночий, множина.'],
    ['___ é que chega o autocarro?', 'Quando', 'Quem|Qual|Quanto', 'Коли прибуває автобус?', 'quando — коли; é que лише підсилює.'],
    ['___ é o teu número?', 'Qual', 'O que|Quem|Quanto', 'Який твій номер?', 'Вибір з-поміж варіантів → qual.'],
    ['— Tens frio? — Sim, ___.', 'tenho', 'sou|estou|tens', '— Тобі холодно? — Так.', 'Відповідаємо тим самим дієсловом у першій особі.'],
    ['Ela ___ bebe café à noite. (ніколи)', 'nunca', 'nada|ninguém|sempre', 'Вона ніколи не п’є каву ввечері.', 'nunca перед дієсловом замінює não.'],
    ['Não conheço ninguém aqui', 'Я нікого тут не знаю'],
    ['Onde é que fica o hotel', 'Де розташований готель'],
  ],
},
{
  id: 'poss', title: 'Мій, твій, його', sub: 'o meu, a tua, dele',
  theory: `
Присвійний займенник узгоджується з **річчю**, а не з власником, і має артикль.
|! Чий | o (ч.) | a (ж.) | os | as
| мій | o **meu** | a **minha** | os **meus** | as **minhas**
| твій | o **teu** | a **tua** | os **teus** | as **tuas**
| Ваш (ввічливо) | o **seu** | a **sua** | os **seus** | as **suas**
| наш | o **nosso** | a **nossa** | os **nossos** | as **nossas**
= O meu irmão e a minha irmã. — Мій брат і моя сестра.
= Onde está a tua mala? — Де твоя валіза?
# Його, її, їхній
Кажемо «дім **від нього**»: ставимо після іменника.
|! | |
| його | **dele**
| її | **dela**
| їхній | **deles / delas**
= A casa dele é grande. — Його дім великий.
= Os filhos dela são simpáticos. — Її діти приємні.
! **Seu / sua** зазвичай означає «Ваш». Щоб сказати «його / її» однозначно, беріть **dele / dela**.
@br > У Бразилії артикль перед присвійним часто опускають: *meu irmão*. А **seu** означає «твій», бо звертаються на você.
> Після *ser* артикль можна опустити: *Este livro é meu.* — Ця книжка моя.`,
  ex: [
    ['___ casa é pequena. (моя)', 'A minha', 'O meu|A meu|Minhas', 'Мій дім маленький.', 'casa — жіночого роду → a minha.', 'pt'],
    ['O ___ pai é médico. (твій)', 'teu', 'tua|seus|tu', 'Твій тато — лікар.', 'pai — чоловічого роду → teu.', 'pt'],
    ['Os ___ amigos são portugueses. (мої)', 'meus', 'meu|minhas|minha', 'Мої друзі — португальці.', 'amigos — чоловічий, множина → meus.'],
    ['A ___ filha tem seis anos. (наша)', 'nossa', 'nosso|nossas|nos', 'Нашій доньці шість років.', 'filha → nossa.'],
    ['O carro ___ é azul. (його)', 'dele', 'dela|seu dele|ele', 'Його авто синє.', 'його = dele, після іменника.'],
    ['A mãe ___ vive em Kyiv. (її)', 'dela', 'dele|sua dela|ela', 'Її мама живе в Києві.', 'Рід за власницею: ela → dela.'],
    ['As ___ chaves estão aqui. (мої)', 'minhas', 'minha|meus|mias', 'Мої ключі тут.', 'chaves — жіночий, множина.'],
    ['Os pais ___ são da Madeira. (їхні)', 'deles', 'dele|seus deles|eles', 'Їхні батьки з Мадейри.', 'eles → deles.'],
    ['Este livro é ___. (мій)', 'meu', 'minha|o de mim|meus', 'Ця книжка моя.', 'Після ser можна без артикля.'],
    ['A minha irmã mora no Porto', 'Моя сестра живе в Порту'],
    ['O carro dele é novo', 'Його авто нове'],
  ],
},
{
  id: 'prep', title: 'Прийменники та злиття', sub: 'no, da, ao, pelo',
  theory: `
Прийменник + артикль **зливаються** в одне слово. Це не розмовне скорочення, а обов’язкова норма.
|! | o | a | os | as
| **em** — в, на | **no** | **na** | **nos** | **nas**
| **de** — з, від, (чий) | **do** | **da** | **dos** | **das**
| **a** — до, о | **ao** | **à** | **aos** | **às**
| **por** — через, за | **pelo** | **pela** | **pelos** | **pelas**
= Moro no Porto. — Живу в Порту.
= Sou da Ucrânia. — Я з України.
= Vou à praia. — Іду на пляж.
= Passo pela farmácia. — Проходжу повз аптеку.
Також **em + um** → num, numa: *Trabalho num café.*
# Що з чим
- **em** — місце (де?): em casa, no trabalho
- **a** — коротка поїздка (куди?), час: ao café, às oito
- **para** — напрямок надовго або призначення: para casa, para Portugal
- **de** — звідки, чий, з чого, транспорт: de Lviv, da Ana, de carro
- **com** — з кимось. З «я» та «ти»: **comigo**, **contigo**
# Міста й країни
Більшість міст — без артикля: **em** Lisboa, **de** Braga. Винятки: **o Porto, o Rio de Janeiro**. Країни — з артиклем: **a** Ucrânia, **o** Brasil. Але **Portugal** — без: em Portugal.
! **à** (з наголосом-ґравісом) = a + a. **á** саме по собі не існує, а **há** — це «є».
@br > У Бразилії до міст і місць «ідуть» із **para** або навіть **em**: *vou na praia* — розмовне, в тексті пишіть *vou à praia*.`,
  ex: [
    ['Moro ___ Porto.', 'no', 'em|na|ao', 'Живу в Порту.', 'em + o = no. Porto — рідкісне місто з артиклем.'],
    ['Moro ___ Lisboa.', 'em', 'na|no|à', 'Живу в Лісабоні.', 'Lisboa — без артикля.'],
    ['Sou ___ Ucrânia.', 'da', 'de|do|na', 'Я з України.', 'de + a = da.'],
    ['Vou ___ praia.', 'à', 'a|ao|na a', 'Іду на пляж.', 'a + a = à.', 'pt'],
    ['A aula começa ___ nove.', 'às', 'nas|as|aos', 'Заняття починається о дев’ятій.', 'a + as (horas) = às.'],
    ['O carro ___ meu pai.', 'do', 'de|da|no', 'Авто мого тата.', 'de + o = do.', 'pt'],
    ['Vou ___ carro.', 'de', 'em|do|no', 'Їду автомобілем.', 'Вид транспорту → de без артикля.'],
    ['Trabalho ___ restaurante. (em + um)', 'num', 'no um|numa|em', 'Працюю в (одному) ресторані.', 'em + um = num.', 'pt'],
    ['Queres vir ___? (зі мною)', 'comigo', 'com eu|com mim|contigo', 'Хочеш піти зі мною?', 'com + eu → comigo.'],
    ['Passamos ___ centro. (por + o)', 'pelo', 'por|pela|para o', 'Проїжджаємо через центр.', 'por + o = pelo.'],
    ['Vivo ___ Portugal.', 'em', 'no|na|a', 'Живу в Португалії.', 'Portugal — без артикля.'],
    ['Vou ao supermercado de carro', 'Їду в супермаркет автомобілем'],
    ['O gato está na cozinha', 'Кіт на кухні'],
  ],
},
{
  id: 'dem', title: 'Цей, той', sub: 'este, esse, aquele',
  theory: `
Українська ділить світ на «цей» і «той». Португальська — на **три** зони.
|! Де | ч. рід | ж. рід | «це» (не змінюється)
| біля мене — aqui | **este / estes** | **esta / estas** | **isto**
| біля тебе — aí | **esse / esses** | **essa / essas** | **isso**
| далеко від обох — ali, lá | **aquele / aqueles** | **aquela / aquelas** | **aquilo**
= Este café é bom. — Ця кава добра. (я її п’ю)
= Essa camisa fica-te bem. — Ця сорочка тобі личить. (вона на тобі)
= Aquele prédio é antigo. — Той будинок старий.
# Isto, isso, aquilo
Про річ, яку не називаємо:
= O que é isto? — Що це?
= Isso é verdade. — Це правда. (те, що ти сказав)
# Знову злиття
|! | este | esse | aquele
| em + | **neste** | **nesse** | **naquele**
| de + | **deste** | **desse** | **daquele**
| a + | a este | a esse | **àquele**
= Moro nesta rua. — Живу на цій вулиці.
@br > У розмові бразильці майже завжди кажуть **esse / essa** і про близьке до себе.`,
  ex: [
    ['___ livro aqui é meu.', 'Este', 'Esse|Aquele|Isto', 'Ця книжка (тут) моя.', 'aqui → este.'],
    ['___ casa ali é bonita.', 'Aquela', 'Esta|Aquele|Aquilo', 'Он той дім гарний.', 'ali + жіночий рід → aquela.'],
    ['O que é ___ aqui?', 'isto', 'este|esta|aquilo', 'Що це тут?', 'Невідома річ → isto.'],
    ['Moro ___ rua. (em + esta)', 'nesta', 'em esta|desta|neste', 'Живу на цій вулиці.', 'em + esta = nesta.'],
    ['Gosto ___ vinho. (de + este)', 'deste', 'de este|neste|desse o', 'Мені подобається це вино.', 'de + este = deste.'],
    ['___ é verdade! (те, що ти кажеш)', 'Isso', 'Este|Aquele|Essa', 'Це правда!', 'Слова співрозмовника → isso.'],
    ['___ sapatos aqui são caros.', 'Estes', 'Estas|Este|Isto', 'Ці туфлі тут дорогі.', 'Чоловічий, множина → estes.'],
    ['Lembras-te ___ dia? (de + aquele)', 'daquele', 'de aquele|naquele|daquilo', 'Пам’ятаєш той день?', 'de + aquele = daquele.', 'pt'],
    ['Aquele senhor é meu vizinho', 'Той пан — мій сусід'],
    ['O que é isto', 'Що це'],
  ],
},
{
  id: 'irreg', title: 'Неправильні: теперішній', sub: 'ir, vir, fazer, poder, querer…',
  theory: `
Найуживаніші дієслова — найнеправильніші. Зате чуєте ви їх щохвилини, тож вони швидко осідають.
|! | ir іти | vir прийти | fazer робити | poder могти
| eu | **vou** | **venho** | **faço** | **posso**
| tu | **vais** | **vens** | **fazes** | **podes**
| ele | **vai** | **vem** | **faz** | **pode**
| nós | **vamos** | **vimos** | **fazemos** | **podemos**
| eles | **vão** | **vêm** | **fazem** | **podem**
|! | querer хотіти | dizer сказати | ver бачити | saber знати
| eu | **quero** | **digo** | **vejo** | **sei**
| tu | **queres** | **dizes** | **vês** | **sabes**
| ele | **quer** | **diz** | **vê** | **sabe**
| nós | **queremos** | **dizemos** | **vemos** | **sabemos**
| eles | **querem** | **dizem** | **veem** | **sabem**
|! | trazer принести | pôr класти | dar дати | sair вийти
| eu | **trago** | **ponho** | **dou** | **saio**
| ele | **traz** | **põe** | **dá** | **sai**
| eles | **trazem** | **põem** | **dão** | **saem**
> Помічаєте? «Дивна» зазвичай лише форма **eu**: faço, digo, trago, posso, venho. Запам’ятайте її — решта майже правильна.
# Майбутнє без зусиль: ir + інфінітив
= Vou comprar pão. — Куплю хліба.
= Vamos viajar em maio. — Ми поїдемо в травні.
= O que vais fazer? — Що ти робитимеш?
Це основний спосіб говорити про майбутнє. **Vamos!** саме по собі — «Ходімо!».
! Ніколи не кажіть *vou ir* — просто **vou**: Amanhã vou ao Porto.`,
  ex: [
    ['Amanhã eu ___ ao Porto. (ir)', 'vou', 'vai|irei ir|venho', 'Завтра їду до Порту.', 'ir → vou.'],
    ['O que é que tu ___? (fazer)', 'fazes', 'faz|faço|fazem', 'Що ти робиш?', 'tu → fazes.', 'pt'],
    ['Eu não ___ ir hoje. (poder)', 'posso', 'podo|pode|puedo', 'Я не можу піти сьогодні.', 'poder → posso.'],
    ['Eles ___ de autocarro. (vir)', 'vêm', 'vem|veem|vão', 'Вони приїжджають автобусом.', 'vêm (vir) ≠ veem (ver).', 'pt'],
    ['Eu ___ a verdade. (dizer)', 'digo', 'dizo|diz|digue', 'Я кажу правду.', 'dizer → digo.'],
    ['Nós ___ comprar uma casa. (ir)', 'vamos', 'imos|vão|vai', 'Ми купимо дім.', 'ir + інфінітив = майбутнє.'],
    ['Ela ___ um chá. (querer)', 'quer', 'quere|quero|queres', 'Вона хоче чаю.', 'ele/ela → quer, без -e.'],
    ['Eu não ___ onde está. (saber)', 'sei', 'sabo|sabe|sou', 'Я не знаю, де це.', 'saber → sei.'],
    ['Eu ___ o vinho e tu o pão. (trazer)', 'trago', 'trazo|traz|trajo', 'Я принесу вино, а ти хліб.', 'trazer → trago.', 'pt'],
    ['Eu ___ de casa às oito. (sair)', 'saio', 'sao|sai|saiu', 'Я виходжу з дому о восьмій.', 'sair → saio.'],
    ['Eu ___ a mesa. (pôr)', 'ponho', 'poro|põe|pono', 'Я накриваю на стіл.', 'pôr → ponho.'],
    ['Vamos comer fora hoje', 'Поїмо сьогодні не вдома'],
    ['Não sei o que fazer', 'Не знаю, що робити'],
  ],
},
{
  id: 'horas', title: 'Час і дати', sub: 'Que horas são?',
  theory: `
# Котра година
= Que horas são? — Котра година?
= É uma hora. — Перша година.
= São três horas. — Третя година.
= São três e um quarto. — Чверть на четверту (3:15).
= São três e meia. — Пів на четверту (3:30).
@pt = São quatro menos um quarto. — За чверть четверта (3:45).
@br = São quinze para as quatro. — За чверть четверта (3:45).
= É meio-dia. — Полудень.
= É meia-noite. — Північ.
! Українське «пів на **четверту**» — це португальське **três e meia**. Рахуємо від години, яка вже настала.
# О котрій: às
= A que horas abre? — О котрій відчиняється?
= Às oito e meia. — О пів на дев’яту.
= À uma. — О першій.
= Das nove às seis. — З дев’ятої до шостої.
# Дні тижня
Португальці рахують дні: **segunda** (другий), **terça** (третій), **quarta**, **quinta**, **sexta**. Перший — неділя.
- **na** segunda — цього понеділка
- **à** segunda / **às** segundas — щопонеділка
# Дати
Число + **de** + місяць. Тільки перше буває порядковим: *1 (primeiro) de maio*.
= Hoje é dia 25 de abril. — Сьогодні 25 квітня.
= Nasci em 1990. — Я народився 1990 року.
> Частини доби: **de manhã**, **à tarde**, **à noite**. Сьогодні вранці — **hoje de manhã**.`,
  ex: [
    ['Que horas ___?', 'são', 'é|estão|há', 'Котра година?', 'Запитуємо завжди в множині.'],
    ['___ uma hora.', 'É', 'São|Está|Há', 'Перша година.', 'uma — однина → é.'],
    ['(3:30) São três e ___.', 'meia', 'meio|metade|trinta e', 'Пів на четверту.', 'meia (hora) — жіночий рід.'],
    ['O filme começa ___ nove.', 'às', 'nas|as|em', 'Фільм починається о дев’ятій.', 'О котрій → às.'],
    ['Almoço ___ uma.', 'à', 'às|a|na', 'Обідаю о першій.', 'uma — однина → à.'],
    ['Trabalho das nove ___ cinco.', 'às', 'até a|para|a', 'Працюю з дев’ятої до п’ятої.', 'das… às…'],
    ['Hoje é dia dez ___ junho.', 'de', 'do|em|a', 'Сьогодні десяте червня.', 'число + de + місяць.'],
    ['Faço anos ___ maio.', 'em', 'no|a|de', 'У мене день народження в травні.', 'Місяці — em, без артикля.', 'pt'],
    ['A reunião é ___ quinta-feira. (цього четверга)', 'na', 'à|no|em', 'Зустріч у четвер.', 'Конкретний день → em + a = na.'],
    ['Acordo cedo e corro ___ manhã.', 'de', 'na|à|em', 'Прокидаюся рано й зранку бігаю.', 'de manhã, але à tarde, à noite.'],
    ['São oito e meia da noite', 'Пів на дев’яту вечора'],
    ['A que horas abre a farmácia', 'О котрій відчиняється аптека'],
  ],
},
{
  id: 'adj', title: 'Прикметники та gostar de', sub: 'Узгодження й смаки',
  theory: `
Прикметник зазвичай стоїть **після** іменника й узгоджується з ним у роді та числі.
|! | Однина | Множина
| ч. рід | um carro nov**o** | carros nov**os**
| ж. рід | uma casa nov**a** | casas nov**as**
- на **-o** → ж. рід на **-a**: bonito → bonita
- на **-e**, **-l**, **-z**, **-ar** → рід не змінюється: grande, fácil, feliz
- на **-ês** → **-esa**: português → portuguesa
- на **-or** → **-ora**: trabalhador → trabalhadora
- особливі: **bom → boa**, **mau → má**
= Uma cidade bonita. — Гарне місто.
= Comida portuguesa. — Португальська їжа.
> **Bom, mau, grande** часто стоять перед іменником: *um bom vinho*. **Grande** перед іменником — «видатний»: *um grande homem*.
# Muito
Перед прикметником **muito** — «дуже» й не змінюється. Перед іменником — «багато» й узгоджується.
= Ela é muito alta. — Вона дуже висока.
= Tenho muitas amigas. — У мене багато подруг.
# Gostar de
«Подобається» португальською — «я люблю **від** чогось». **De** обов’язкове й зливається з артиклем.
= Gosto de café. — Люблю каву.
= Gosto do Porto. — Мені подобається Порту.
= Gostas de dançar? — Любиш танцювати?
! *Eu gosto café* — найтиповіша помилка. Завжди **de**.`,
  ex: [
    ['A casa é muito ___. (bonito)', 'bonita', 'bonito|bonitas|bonite', 'Дім дуже гарний.', 'casa — жіночий рід → -a.'],
    ['Gosto ___ café.', 'de', 'a|do o|em', 'Люблю каву.', 'gostar de.'],
    ['Gosto ___ praia. (de + a)', 'da', 'de a|a|na', 'Мені подобається пляж.', 'de + a = da.'],
    ['As laranjas são ___. (bom)', 'boas', 'bons|boms|bonas', 'Апельсини смачні.', 'bom → boa → boas.'],
    ['Ela é ___. (português)', 'portuguesa', 'português|portuguêsa|portugueses', 'Вона португалка.', '-ês → -esa, без циркумфлекса.'],
    ['Tenho ___ amigas aqui.', 'muitas', 'muito|muita|muitos', 'У мене тут багато подруг.', 'Перед іменником muito узгоджується.'],
    ['Eles são ___ simpáticos.', 'muito', 'muitos|muita|muitas', 'Вони дуже приємні.', 'Перед прикметником muito незмінне.'],
    ['Os exercícios são ___. (fácil)', 'fáceis', 'fácils|fáciles|facis', 'Вправи легкі.', 'Ненаголошене -il → -eis.'],
    ['A ideia não é ___. (mau)', 'má', 'mau|maua|mal', 'Ідея непогана.', 'mau → má.'],
    ['Nós ___ muito deste bairro. (gostar)', 'gostamos', 'gostam|gostemos|gosto', 'Нам дуже подобається цей район.', 'nós → -amos.'],
    ['Gosto muito de comida portuguesa', 'Я дуже люблю португальську їжу'],
    ['As ruas são muito estreitas', 'Вулиці дуже вузькі'],
  ],
},
];
