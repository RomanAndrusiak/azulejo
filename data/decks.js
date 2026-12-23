// Готові набори. Рядок: португальською | українською | приклад із [словом] | переклад | br=бразильський варіант
const D = [];
const deck = (id, lvl, title, sub, text) => D.push({ id, lvl, title, sub, text });

deck('ola', 'A1', 'Вітання і ввічливість', 'Перше, що знадобиться на вулиці', `
olá|привіт|[Olá], tudo bem?|Привіт, усе добре?
bom dia|добрий ранок, добрий день (до обіду)|[Bom dia]! Um café, por favor.|Доброго ранку! Каву, будь ласка.
boa tarde|добрий день (після обіду)|[Boa tarde], posso entrar?|Добрий день, можна увійти?
boa noite|добрий вечір, на добраніч|[Boa noite] e até amanhã.|На добраніч і до завтра.
tudo bem|усе добре|Está [tudo bem] contigo?|У тебе все добре?
por favor|будь ласка (прохання)|A conta, [por favor].|Рахунок, будь ласка.
obrigado|дякую (каже чоловік)|Muito [obrigado] pela ajuda.|Дуже дякую за допомогу.
obrigada|дякую (каже жінка)|Muito [obrigada] pelo café.|Дуже дякую за каву.
de nada|нема за що|— Obrigado! — [De nada].|— Дякую! — Нема за що.
desculpe|вибачте|[Desculpe], onde fica o metro?|Вибачте, де метро?
com licença|дозвольте (пройти)|[Com licença], posso passar?|Дозвольте, можна пройти?
não faz mal|нічого страшного|Chegaste tarde, mas [não faz mal].|Ти запізнився, але нічого страшного.
prazer|приємно познайомитися|Sou a Olena. Muito [prazer]!|Я Олена. Дуже приємно!
chamo-me|мене звати|[Chamo-me] Taras e sou ucraniano.|Мене звати Тарас, я українець.|br=me chamo
até logo|до зустрічі (сьогодні)|Vou trabalhar, [até logo]!|Іду на роботу, до зустрічі!
até amanhã|до завтра|Boa noite, [até amanhã]!|На добраніч, до завтра!
adeus|прощавай, до побачення|Ela disse [adeus] e saiu.|Вона попрощалася й вийшла.
bem-vindo|ласкаво просимо|[Bem-vindo] a Lisboa!|Ласкаво просимо до Лісабона!
saúde|будьмо! / будь здоровий!|[Saúde]! Ao nosso futuro!|Будьмо! За наше майбутнє!
parabéns|вітаю!|[Parabéns] pelo novo trabalho!|Вітаю з новою роботою!
boa sorte|щасти, успіхів|[Boa sorte] no exame!|Успіхів на іспиті!
bom fim de semana|гарних вихідних|Até segunda e [bom fim de semana]!|До понеділка, гарних вихідних!
não percebo|я не розумію|Desculpe, [não percebo] português.|Вибачте, я не розумію португальської.|br=não entendo
pode repetir|можете повторити|[Pode repetir], por favor?|Можете повторити, будь ласка?
mais devagar|повільніше|Fale [mais devagar], por favor.|Говоріть повільніше, будь ласка.
`);

deck('base', 'A1', 'Слова-основа', 'Питання, займенники, найчастіші дрібниці', `
sim|так|[Sim], quero.|Так, хочу.
não|ні, не|Eu [não] sei.|Я не знаю.
talvez|можливо|[Talvez] amanhã.|Можливо, завтра.
quem|хто|[Quem] é ele?|Хто він?
o que|що|[O que] queres comer?|Що ти хочеш їсти?
onde|де|[Onde] está a chave?|Де ключ?
quando|коли|[Quando] chega o comboio?|Коли прибуває потяг?
como|як|[Como] se diz isto?|Як це сказати?
porquê|чому|Não vens? [Porquê]?|Не прийдеш? Чому?|br=por quê
quanto|скільки|[Quanto] custa isto?|Скільки це коштує?
qual|який, котрий|[Qual] é o teu número?|Який у тебе номер?
porque|тому що|Fico em casa [porque] chove.|Я вдома, бо йде дощ.
e|і, та|Pão [e] queijo.|Хліб і сир.
mas|але|É caro, [mas] é bom.|Дорого, але добре.
ou|або, чи|Chá [ou] café?|Чай чи кава?
com|з (кимось, чимось)|Café [com] leite.|Кава з молоком.
sem|без|Água [sem] gás.|Вода без газу.
para|для, до, щоб|Isto é [para] ti.|Це для тебе.
aqui|тут|Moro [aqui] perto.|Я живу тут поруч.
ali|там (видно)|A paragem é [ali].|Зупинка он там.
isto|це (біля мене)|O que é [isto]?|Що це?
muito|дуже, багато|Gosto [muito] de ti.|Ти мені дуже подобаєшся.
pouco|мало|Falo um [pouco] de português.|Я трохи говорю португальською.
mais|більше, ще|Quero [mais] um.|Хочу ще один.
menos|менше|Fala [menos] e ouve.|Менше говори й слухай.
também|також|Eu [também] quero.|Я теж хочу.
já|вже|[Já] comi.|Я вже поїв.
ainda|ще, досі|[Ainda] não sei.|Я ще не знаю.
só|тільки|[Só] tenho cinco euros.|У мене тільки п’ять євро.
tudo|усе|Está [tudo] pronto.|Усе готово.
nada|нічого|Não vejo [nada].|Я нічого не бачу.
alguém|хтось|Está aí [alguém]?|Є тут хтось?
ninguém|ніхто|[Ninguém] sabe.|Ніхто не знає.
sempre|завжди|Ela está [sempre] aqui.|Вона завжди тут.
nunca|ніколи|[Nunca] bebo café à noite.|Я ніколи не п’ю каву ввечері.
`);

deck('verbos1', 'A1', 'Дієслова: топ-36', 'З ними вже можна жити', `
ser|бути (постійно)|Quero [ser] médico.|Хочу бути лікарем.
estar|бути, перебувати|Gosto de [estar] em casa.|Люблю бути вдома.
ter|мати|Vou [ter] um filho.|У мене буде син.
haver|бути, існувати (há)|Vai [haver] uma festa.|Буде свято.
ir|іти, їхати|Quero [ir] à praia.|Хочу на пляж.
vir|приходити, приїжджати|Podes [vir] amanhã?|Можеш прийти завтра?
fazer|робити|O que vais [fazer] hoje?|Що робитимеш сьогодні?
querer|хотіти|É normal [querer] descansar.|Хотіти відпочити — нормально.
poder|могти|Vou [poder] ajudar.|Я зможу допомогти.
dever|мусити, бути винним|Ele parece [dever] dinheiro a todos.|Здається, він усім винен гроші.
saber|знати, вміти|Quero [saber] a verdade.|Хочу знати правду.
conhecer|бути знайомим, знати|Quero [conhecer] o Porto.|Хочу побачити Порту.
dizer|сказати|Posso [dizer] uma coisa?|Можна щось сказати?
falar|говорити|Quero [falar] português.|Хочу говорити португальською.
ouvir|слухати, чути|Gosto de [ouvir] música.|Люблю слухати музику.
ver|бачити, дивитися|Vamos [ver] um filme.|Подивімося фільм.
olhar|дивитися (на)|Para de [olhar] para o telemóvel.|Годі дивитися в телефон.
dar|давати|Vou [dar] um presente à Ana.|Подарую щось Ані.
pôr|класти, ставити|Podes [pôr] a mesa?|Можеш накрити на стіл?
levar|нести, везти (туди)|Vou [levar] o guarda-chuva.|Візьму парасольку.
trazer|приносити (сюди)|Podes [trazer] água?|Можеш принести води?
comer|їсти|Vamos [comer] peixe.|Їстимемо рибу.
beber|пити|Queres [beber] alguma coisa?|Хочеш щось випити?
dormir|спати|Preciso de [dormir].|Мені треба поспати.
morar|мешкати|Quero [morar] perto do mar.|Хочу жити біля моря.
trabalhar|працювати|Não quero [trabalhar] ao domingo.|Не хочу працювати в неділю.
estudar|вчитися|Tenho de [estudar] hoje.|Мушу сьогодні вчитися.
comprar|купувати|Vou [comprar] pão.|Піду куплю хліб.
pagar|платити|Posso [pagar] com cartão?|Можна карткою?
gostar|подобатися, любити (de)|Vais [gostar] deste vinho.|Тобі сподобається це вино.
precisar|потребувати (de)|Vais [precisar] de um casaco.|Тобі знадобиться куртка.
ficar|залишатися, розташовуватися|Quero [ficar] em casa.|Хочу залишитися вдома.
chegar|прибувати|O autocarro está a [chegar].|Автобус під’їжджає.
sair|виходити|Vamos [sair] hoje à noite?|Підемо кудись сьогодні ввечері?
começar|починати|Vamos [começar]!|Починаймо!
acabar|закінчувати|Tenho de [acabar] isto.|Мушу це закінчити.
`);

deck('familia', 'A1', 'Люди і сім’я', 'Хто є хто', `
a pessoa|людина|É uma boa [pessoa].|Це добра людина.
o homem|чоловік|Aquele [homem] é o meu pai.|Той чоловік — мій тато.
a mulher|жінка; дружина|A minha [mulher] é de Kyiv.|Моя дружина з Києва.
o rapaz|хлопець|Este [rapaz] joga bem.|Цей хлопець добре грає.
a rapariga|дівчина|A [rapariga] está à espera.|Дівчина чекає.|br=a moça
a criança|дитина|A [criança] quer brincar.|Дитина хоче гратися.
o bebé|немовля|O [bebé] está a dormir.|Немовля спить.|br=o bebê
a família|сім’я|A minha [família] é grande.|У мене велика сім’я.
a mãe|мама|A minha [mãe] cozinha bem.|Моя мама добре готує.
o pai|тато|O meu [pai] trabalha muito.|Мій тато багато працює.
os pais|батьки|Os meus [pais] vivem na Ucrânia.|Мої батьки живуть в Україні.
o filho|син|O nosso [filho] tem dois anos.|Нашому синові два роки.
a filha|донька|A [filha] deles chama-se Inês.|Їхню доньку звати Інеш.
o irmão|брат|Tenho um [irmão] mais velho.|У мене є старший брат.
a irmã|сестра|A minha [irmã] mora em Braga.|Моя сестра живе в Бразі.
o avô|дідусь|O meu [avô] conta histórias.|Мій дідусь розповідає історії.
a avó|бабуся|A [avó] faz bolos ao domingo.|Бабуся пече торти в неділю.
o neto|онук|Ela tem um [neto].|У неї є онук.
o tio|дядько|O [tio] João vem jantar.|Дядько Жуан прийде на вечерю.
a tia|тітка|A minha [tia] é professora.|Моя тітка — вчителька.
o primo|двоюрідний брат|O meu [primo] vive no Porto.|Мій двоюрідний брат живе в Порту.
o marido|чоловік (у шлюбі)|O [marido] dela é cozinheiro.|Її чоловік — кухар.
o namorado|хлопець (у парі)|O [namorado] dela é português.|Її хлопець — португалець.
o amigo|друг|Ele é o meu melhor [amigo].|Він мій найкращий друг.
a amiga|подруга|Vou sair com uma [amiga].|Іду гуляти з подругою.
o vizinho|сусід|O [vizinho] é simpático.|Сусід приємний.
o nome|ім’я|Qual é o seu [nome]?|Як Вас звати?
o apelido|прізвище|Escreva o [apelido] aqui.|Напишіть тут прізвище.|br=o sobrenome
a idade|вік|Que [idade] tens?|Скільки тобі років?
casado|одружений|O meu irmão é [casado].|Мій брат одружений.
solteiro|неодружений|Ainda sou [solteiro].|Я ще неодружений.
`);

deck('casa', 'A1', 'Дім', 'Кімнати, меблі, побут', `
a casa|дім, будинок|A minha [casa] é pequena.|Мій дім маленький.
o apartamento|квартира|O [apartamento] tem dois quartos.|У квартирі дві спальні.
o quarto|спальня, кімната|O meu [quarto] tem muita luz.|У моїй кімнаті багато світла.
a sala|вітальня|Estamos todos na [sala].|Ми всі у вітальні.
a cozinha|кухня|A [cozinha] é nova.|Кухня нова.
a casa de banho|ванна, туалет|Onde é a [casa de banho]?|Де тут туалет?|br=o banheiro
a porta|двері|Fecha a [porta], por favor.|Зачини двері, будь ласка.
a janela|вікно|Abre a [janela].|Відчини вікно.
a chave|ключ|Perdi a [chave] de casa.|Я загубив ключ від дому.
a mesa|стіл|O livro está em cima da [mesa].|Книга на столі.
a cadeira|стілець|Esta [cadeira] está livre?|Цей стілець вільний?
a cama|ліжко|Ainda estou na [cama].|Я ще в ліжку.
o sofá|диван|O gato dorme no [sofá].|Кіт спить на дивані.
o armário|шафа|As camisas estão no [armário].|Сорочки в шафі.
o chão|підлога|O [chão] está molhado.|Підлога мокра.
a parede|стіна|A [parede] é branca.|Стіна біла.
a escada|сходи|Cuidado com a [escada]!|Обережно зі сходами!
o elevador|ліфт|O [elevador] não funciona.|Ліфт не працює.
o andar|поверх|Moro no terceiro [andar].|Я живу на третьому поверсі.
a luz|світло|Apaga a [luz].|Вимкни світло.
o frigorífico|холодильник|O leite está no [frigorífico].|Молоко в холодильнику.|br=a geladeira
o fogão|плита|O [fogão] está quente.|Плита гаряча.
a panela|каструля|A sopa está na [panela].|Суп у каструлі.
o prato|тарілка; страва|Falta um [prato] na mesa.|На столі бракує тарілки.
o copo|склянка|Um [copo] de água, por favor.|Склянку води, будь ласка.
a faca|ніж|A [faca] não corta.|Ніж не ріже.
o garfo|виделка|Preciso de um [garfo].|Мені потрібна виделка.
a colher|ложка|Uma [colher] de açúcar.|Ложка цукру.
a toalha|рушник|A [toalha] está seca.|Рушник сухий.
o lixo|сміття|Podes levar o [lixo]?|Можеш винести сміття?
a renda|орендна плата|A [renda] é muito cara.|Оренда дуже дорога.|br=o aluguel
limpar|прибирати, чистити|Vou [limpar] a cozinha.|Приберу кухню.
`);

deck('comida', 'A1', 'Їжа', 'Базар, холодильник, сніданок', `
a comida|їжа|A [comida] está pronta.|Їжа готова.
o pão|хліб|Compro [pão] todos os dias.|Щодня купую хліб.
a água|вода|A [água] está fria.|Вода холодна.
o leite|молоко|Não bebo [leite].|Я не п’ю молока.
o queijo|сир|Este [queijo] é dos Açores.|Цей сир з Азорів.
o ovo|яйце|Quero um [ovo] cozido.|Хочу варене яйце.
a manteiga|масло|Pão com [manteiga].|Хліб із маслом.
a carne|м’ясо|Não como [carne].|Я не їм м’яса.
o frango|курка (м’ясо)|O [frango] assado é ótimo.|Курка гриль чудова.
o peixe|риба|O [peixe] é fresco.|Риба свіжа.
o bacalhau|тріска|Os portugueses adoram [bacalhau].|Португальці обожнюють тріску.
o arroz|рис|Queres [arroz] ou batatas?|Хочеш рис чи картоплю?
a massa|макарони, паста|Hoje há [massa] ao jantar.|Сьогодні на вечерю паста.|br=o macarrão
a batata|картопля|A sopa leva [batata].|У суп іде картопля.
a cebola|цибуля|Corta a [cebola].|Поріж цибулю.
o alho|часник|Falta [alho] no molho.|У соусі бракує часнику.
o tomate|помідор|Uma salada de [tomate].|Салат із помідорів.
a cenoura|морква|O coelho come [cenoura].|Кролик їсть моркву.
a alface|салат (листя)|A [alface] está lavada.|Салат помитий.
a fruta|фрукти|Como [fruta] de manhã.|Зранку їм фрукти.
a maçã|яблуко|Uma [maçã] por dia.|Одне яблуко на день.
a laranja|апельсин|Sumo de [laranja] natural.|Свіжий апельсиновий сік.
a banana|банан|A [banana] está madura.|Банан стиглий.
o morango|полуниця|Adoro gelado de [morango].|Обожнюю полуничне морозиво.
a uva|виноград|Esta [uva] é doce.|Цей виноград солодкий.
o limão|лимон|Chá com [limão].|Чай із лимоном.
o açúcar|цукор|Café sem [açúcar].|Кава без цукру.
o sal|сіль|A sopa não tem [sal].|Суп несолоний.
o azeite|оливкова олія|O [azeite] português é famoso.|Португальська оливкова олія славиться.
o bolo|торт, тістечко|Um [bolo] de chocolate.|Шоколадний торт.
o gelado|морозиво|Queres um [gelado]?|Хочеш морозива?|br=o sorvete
o sumo|сік|Um [sumo] de laranja, por favor.|Апельсиновий сік, будь ласка.|br=o suco
`);

deck('restaurante', 'A1', 'Кафе і ресторан', 'Замовити, попросити, заплатити', `
o café|кава; кав’ярня|Vamos tomar um [café]?|Вип’ємо кави?
o chá|чай|Um [chá] de menta.|М’ятний чай.
a cerveja|пиво|Uma [cerveja] fresca.|Холодне пиво.
o vinho|вино|O [vinho] tinto é do Douro.|Червоне вино з Доору.
o pequeno-almoço|сніданок|O [pequeno-almoço] é às oito.|Сніданок о восьмій.|br=o café da manhã
o almoço|обід|O [almoço] está na mesa.|Обід на столі.
o jantar|вечеря|O [jantar] é às oito e meia.|Вечеря о пів на дев’яту.
a ementa|меню|Pode trazer a [ementa]?|Можете принести меню?|br=o cardápio
a conta|рахунок|A [conta], se faz favor.|Рахунок, будь ласка.
o empregado|офіціант|O [empregado] é muito simpático.|Офіціант дуже привітний.|br=o garçom
a gorjeta|чайові|Deixámos uma [gorjeta].|Ми залишили чайові.
a reserva|бронювання|Tenho uma [reserva] para dois.|У мене бронь на двох.
a sobremesa|десерт|Que [sobremesa] há hoje?|Який сьогодні десерт?
a sopa|суп|A [sopa] do dia é caldo verde.|Суп дня — калду верде.
a salada|салат (страва)|Uma [salada] mista, por favor.|Мікс-салат, будь ласка.
a entrada|закуска; вхід|Para [entrada], queremos azeitonas.|На закуску хочемо оливки.
a garrafa|пляшка|Uma [garrafa] de água sem gás.|Пляшку води без газу.
a chávena|чашка|Uma [chávena] de chá.|Чашка чаю.|br=a xícara
o guardanapo|серветка|Falta um [guardanapo].|Бракує серветки.
a fome|голод|Estou com [fome].|Я голодний.
a sede|спрага|Tenho muita [sede].|Дуже хочу пити.
delicioso|смачнющий|O jantar estava [delicioso].|Вечеря була смачнюща.
picante|гострий|Não gosto de comida [picante].|Не люблю гострого.
doce|солодкий|Este vinho é muito [doce].|Це вино дуже солодке.
salgado|солоний|O bacalhau está [salgado].|Тріска солона.
quente|гарячий|Cuidado, o prato está [quente].|Обережно, тарілка гаряча.
frio|холодний|O café já está [frio].|Кава вже холодна.
grelhado|на грилі|Peixe [grelhado] com batatas.|Риба на грилі з картоплею.
pedir|просити, замовляти|Já posso [pedir]?|Можна вже замовляти?
reservar|бронювати|Queria [reservar] uma mesa.|Я хотів би забронювати столик.
`);

deck('tempo', 'A1', 'Час, дні, місяці', 'Домовитися про зустріч', `
hoje|сьогодні|[Hoje] é feriado.|Сьогодні свято.
amanhã|завтра|[Amanhã] trabalho.|Завтра я працюю.
ontem|вчора|[Ontem] choveu.|Учора йшов дощ.
agora|зараз|[Agora] não posso.|Зараз не можу.
depois|потім, після|Falamos [depois].|Поговоримо потім.
antes|раніше, перед|Lava as mãos [antes] de comer.|Мий руки перед їжею.
cedo|рано|Acordo muito [cedo].|Я прокидаюся дуже рано.
tarde|пізно|Já é [tarde].|Уже пізно.
a manhã|ранок|Trabalho de [manhã].|Я працюю зранку.
a noite|ніч, вечір|A [noite] está bonita.|Вечір гарний.
o dia|день|Que [dia] é hoje?|Який сьогодні день?
a semana|тиждень|Uma [semana] tem sete dias.|У тижні сім днів.
o mês|місяць (календарний)|Fico aqui um [mês].|Я тут на місяць.
o ano|рік|Feliz [Ano] Novo!|З Новим роком!
a hora|година|O filme dura uma [hora].|Фільм триває годину.
o minuto|хвилина|Espera um [minuto].|Зачекай хвилинку.
meia hora|пів години|Volto daqui a [meia hora].|Повернуся за пів години.
segunda-feira|понеділок|Começo na [segunda-feira].|Починаю в понеділок.
terça-feira|вівторок|A reunião é na [terça-feira].|Зустріч у вівторок.
quarta-feira|середа|Hoje é [quarta-feira].|Сьогодні середа.
quinta-feira|четвер|Temos aula na [quinta-feira].|У нас заняття в четвер.
sexta-feira|п’ятниця|Finalmente é [sexta-feira]!|Нарешті п’ятниця!
o sábado|субота|No [sábado] vamos à praia.|У суботу їдемо на пляж.
o domingo|неділя|O [domingo] é para descansar.|Неділя — для відпочинку.
janeiro|січень|Em [janeiro] faz frio.|У січні холодно.
fevereiro|лютий|O Carnaval é em [fevereiro].|Карнавал у лютому.
março|березень|A primavera começa em [março].|Весна починається в березні.
abril|квітень|Em [abril], águas mil.|У квітні дощів тисяча (приказка).
maio|травень|Faço anos em [maio].|У мене день народження в травні.
junho|червень|As festas de Lisboa são em [junho].|Свята Лісабона — у червні.
julho|липень|Em [julho] há muitos turistas.|У липні багато туристів.
agosto|серпень|Em [agosto] toda a gente vai de férias.|У серпні всі йдуть у відпустку.
setembro|вересень|A escola começa em [setembro].|Школа починається у вересні.
outubro|жовтень|Em [outubro] ainda faz sol.|У жовтні ще сонячно.
novembro|листопад|Em [novembro] comemos castanhas.|У листопаді ми їмо каштани.
dezembro|грудень|O Natal é em [dezembro].|Різдво в грудні.
o feriado|святковий день|Na sexta é [feriado].|У п’ятницю вихідний (свято).
o fim de semana|вихідні|O que fazes no [fim de semana]?|Що робиш на вихідних?
`);

deck('cidade', 'A1', 'Місто і транспорт', 'Не загубитися й доїхати', `
a rua|вулиця|Moro nesta [rua].|Я живу на цій вулиці.
a cidade|місто|Lisboa é uma [cidade] bonita.|Лісабон — гарне місто.
o centro|центр|O hotel fica no [centro].|Готель у центрі.
a praça|площа|Encontramo-nos na [praça].|Зустрінемося на площі.
o bairro|район|Alfama é um [bairro] antigo.|Алфама — старий район.
a ponte|міст|A [ponte] é muito comprida.|Міст дуже довгий.
a praia|пляж|Vamos à [praia] de metro.|Їдемо на пляж на метро.
o autocarro|автобус|O [autocarro] está atrasado.|Автобус запізнюється.|br=o ônibus
o elétrico|трамвай|O [elétrico] 28 vai para Alfama.|Трамвай 28 іде до Алфами.|br=o bonde
o comboio|потяг|O [comboio] parte às nove.|Потяг вирушає о дев’ятій.|br=o trem
o metro|метро|Vou de [metro] para o trabalho.|Їжджу на роботу на метро.|br=o metrô
o carro|авто|O [carro] é do meu pai.|Авто татове.
o avião|літак|O [avião] já aterrou.|Літак уже приземлився.
o barco|човен, пором|Há um [barco] para Cacilhas.|До Касіляша ходить пором.
a bicicleta|велосипед|Ando de [bicicleta] no parque.|Катаюся в парку на велосипеді.
a paragem|зупинка|Onde é a [paragem] do autocarro?|Де автобусна зупинка?|br=o ponto
a estação|станція, вокзал; пора року|A [estação] fica longe.|Вокзал далеко.
o aeroporto|аеропорт|Um táxi para o [aeroporto].|Таксі до аеропорту.
o bilhete|квиток|Quero um [bilhete] de ida e volta.|Мені квиток туди й назад.|br=a passagem
o mapa|мапа|Tem um [mapa] da cidade?|У вас є мапа міста?
o caminho|шлях|Este é o [caminho] mais curto.|Це найкоротший шлях.
a esquerda|ліва сторона|Vire à [esquerda].|Поверніть ліворуч.
a direita|права сторона|A farmácia fica à [direita].|Аптека праворуч.
em frente|прямо|Siga sempre [em frente].|Ідіть весь час прямо.
perto|близько|O mar fica [perto].|Море близько.
longe|далеко|É muito [longe] a pé.|Пішки дуже далеко.
ao lado de|поруч із|O banco fica [ao lado do] café.|Банк поруч із кав’ярнею.
a esquina|ріг (вулиці)|Há um café na [esquina].|На розі є кав’ярня.
o semáforo|світлофор|Pare no [semáforo].|Зупиніться на світлофорі.
a igreja|церква|A [igreja] é do século XV.|Церква XV століття.
os correios|пошта|Os [correios] fecham às seis.|Пошта зачиняється о шостій.|br=o correio
apanhar|сісти на (транспорт); ловити|Vou [apanhar] o metro.|Сяду на метро.|br=pegar
virar|повертати|Tem de [virar] à direita.|Вам треба повернути праворуч.
`);

deck('compras', 'A1', 'Магазин і гроші', 'Купити й не переплатити', `
a loja|крамниця|A [loja] abre às dez.|Крамниця відчиняється о десятій.
o supermercado|супермаркет|Vou ao [supermercado].|Іду в супермаркет.
o mercado|ринок|O peixe do [mercado] é melhor.|Риба з ринку краща.
a padaria|пекарня|A [padaria] cheira bem.|У пекарні гарно пахне.
o dinheiro|гроші|Não tenho [dinheiro] comigo.|Не маю з собою грошей.
o troco|решта|Aqui tem o [troco].|Ось ваша решта.
o cartão|картка|Aceitam [cartão]?|Картку приймаєте?
o preço|ціна|Qual é o [preço]?|Яка ціна?
o desconto|знижка|Há [desconto] para estudantes?|Є знижка для студентів?
os saldos|розпродаж|Os [saldos] começam em janeiro.|Розпродаж починається в січні.|br=a liquidação
o saco|пакет|Precisa de [saco]?|Пакет потрібен?|br=a sacola
o recibo|чек, квитанція|Queria o [recibo], por favor.|Можна чек, будь ласка?
a fatura|рахунок-фактура|A [fatura] com contribuinte?|Фактура з податковим номером?
a caixa|каса; коробка|Pague na [caixa].|Платіть на касі.
a fila|черга|A [fila] é enorme.|Черга величезна.
o tamanho|розмір|Que [tamanho] usa?|Який розмір носите?
caro|дорогий|É demasiado [caro].|Це занадто дорого.
barato|дешевий|Este vinho é [barato] e bom.|Це вино дешеве й добре.
grátis|безкоштовно|A entrada é [grátis].|Вхід безкоштовний.
aberto|відчинений|O museu está [aberto].|Музей відчинений.
fechado|зачинений|Ao domingo está [fechado].|У неділю зачинено.
novo|новий|Preciso de um telemóvel [novo].|Мені потрібен новий телефон.
usado|вживаний|Comprei um carro [usado].|Я купив уживане авто.
vender|продавати|Quero [vender] a bicicleta.|Хочу продати велосипед.
gastar|витрачати|Não quero [gastar] muito.|Не хочу багато витрачати.
poupar|заощаджувати|Estamos a [poupar] para uma casa.|Ми заощаджуємо на дім.|br=economizar
experimentar|приміряти, пробувати|Posso [experimentar]?|Можна приміряти?
trocar|обміняти|Queria [trocar] esta camisola.|Я хотів би обміняти цей светр.
escolher|обирати|É difícil [escolher].|Важко обрати.
custar|коштувати|Isto deve [custar] muito.|Це, мабуть, дорого коштує.
`);

deck('numeros', 'A1', 'Числа', 'А потім — тренажер чисел у «Граматиці»', `
zero|0, нуль|Estão [zero] graus.|Нуль градусів.
um / uma|1, один / одна|Só quero [um].|Хочу лише один.
dois / duas|2, два / дві|Tenho [dois] gatos.|У мене два коти.
três|3, три|[Três] cafés, por favor.|Три кави, будь ласка.
quatro|4, чотири|Somos [quatro].|Нас четверо.
cinco|5, п’ять|Faltam [cinco] minutos.|Лишилося п’ять хвилин.
seis|6, шість|Acordo às [seis].|Прокидаюся о шостій.
sete|7, сім|Lisboa tem [sete] colinas.|У Лісабоні сім пагорбів.
oito|8, вісім|O jantar é às [oito].|Вечеря о восьмій.
nove|9, дев’ять|São [nove] euros.|Дев’ять євро.
dez|10, десять|Dá-me [dez] minutos.|Дай мені десять хвилин.
onze|11, одинадцять|São [onze] horas.|Одинадцята година.
doze|12, дванадцять|O ano tem [doze] meses.|У році дванадцять місяців.
treze|13, тринадцять|Ela tem [treze] anos.|Їй тринадцять.
catorze|14, чотирнадцять|São [catorze] euros.|Чотирнадцять євро.
quinze|15, п’ятнадцять|Volto em [quinze] minutos.|Повернуся за п’ятнадцять хвилин.
dezasseis|16, шістнадцять|O bilhete custa [dezasseis] euros.|Квиток коштує шістнадцять євро.|br=dezesseis
dezassete|17, сімнадцять|Ele fez [dezassete] anos.|Йому виповнилося сімнадцять.|br=dezessete
dezoito|18, вісімнадцять|Já tenho [dezoito] anos.|Мені вже вісімнадцять.
dezanove|19, дев’ятнадцять|São [dezanove] horas.|Дев’ятнадцята година.|br=dezenove
vinte|20, двадцять|Faltam [vinte] euros.|Бракує двадцяти євро.
trinta|30, тридцять|Junho tem [trinta] dias.|У червні тридцять днів.
quarenta|40, сорок|Estão [quarenta] graus!|Сорок градусів!
cinquenta|50, п’ятдесят|Uma nota de [cinquenta].|Купюра на п’ятдесят.
sessenta|60, шістдесят|Uma hora tem [sessenta] minutos.|У годині шістдесят хвилин.
setenta|70, сімдесят|A avó tem [setenta] anos.|Бабусі сімдесят.
oitenta|80, вісімдесят|Custa [oitenta] cêntimos.|Коштує вісімдесят центів.
noventa|90, дев’яносто|Nasci nos anos [noventa].|Я народився в дев’яностих.
cem|100, сто (рівно)|Tenho [cem] euros.|У мене сто євро.
duzentos|200, двісті|São [duzentos] metros.|Двісті метрів.
quinhentos|500, п’ятсот|A renda é [quinhentos] euros.|Оренда — п’ятсот євро.
mil|1000, тисяча|[Mil] vezes obrigado!|Тисяча подяк!
primeiro|перший|É o meu [primeiro] dia.|Це мій перший день.
segundo|другий; секунда|Moro no [segundo] andar.|Я живу на другому поверсі.
terceiro|третій|Fiquei em [terceiro] lugar.|Я посів третє місце.
`);

deck('adjetivos', 'A1', 'Прикметники', 'Описати що завгодно', `
bom|добрий, хороший|O café é [bom].|Кава добра.
mau|поганий, злий|O tempo está [mau].|Погода погана.
grande|великий|É um país [grande].|Це велика країна.
pequeno|маленький|O apartamento é [pequeno].|Квартира маленька.
bonito|гарний|Que dia [bonito]!|Який гарний день!
feio|негарний|O prédio é [feio].|Будинок негарний.
velho|старий|O meu carro é [velho].|Моє авто старе.
jovem|молодий|Ela é muito [jovem].|Вона дуже молода.
alto|високий; гучний|O meu irmão é [alto].|Мій брат високий.
baixo|низький; тихий|Ele fala muito [baixo].|Він говорить дуже тихо.
gordo|товстий|O gato está [gordo].|Кіт погладшав.
magro|худий|O cão está muito [magro].|Пес дуже худий.
fácil|легкий (не складний)|O exercício é [fácil].|Вправа легка.
difícil|складний|O português não é [difícil].|Португальська не складна.
rápido|швидкий|O comboio é [rápido].|Потяг швидкий.
lento|повільний|O computador está [lento].|Комп’ютер повільний.
forte|сильний, міцний|Quero um café [forte].|Хочу міцну каву.
fraco|слабкий|O sinal está [fraco].|Сигнал слабкий.
cheio|повний|O autocarro está [cheio].|Автобус повний.
vazio|порожній|O frigorífico está [vazio].|Холодильник порожній.
limpo|чистий|O quarto está [limpo].|Кімната чиста.
sujo|брудний|O chão está [sujo].|Підлога брудна.
leve|легкий (вага)|A mala é [leve].|Валіза легка.
pesado|важкий (вага)|Este saco é [pesado].|Цей пакет важкий.
comprido|довгий|Ela tem cabelo [comprido].|У неї довге волосся.
curto|короткий|O caminho é [curto].|Шлях короткий.
simpático|приємний, милий|O teu pai é [simpático].|Твій тато приємний.
inteligente|розумний|É um rapaz [inteligente].|Це розумний хлопець.
importante|важливий|Isto é muito [importante].|Це дуже важливо.
necessário|необхідний|Não é [necessário].|Це не обов’язково.
seguro|безпечний, певний|O bairro é [seguro].|Район безпечний.
perigoso|небезпечний|O mar aqui é [perigoso].|Море тут небезпечне.
próximo|наступний; близький|Saio na [próxima] paragem.|Виходжу на наступній зупинці.
último|останній|Este é o [último] comboio.|Це останній потяг.
`);

deck('corpo', 'A2', 'Тіло і здоров’я', 'У лікаря й в аптеці', `
a cabeça|голова|Dói-me a [cabeça].|У мене болить голова.
o olho|око|Tenho um [olho] vermelho.|У мене червоне око.
a orelha|вухо|O gato tem uma [orelha] branca.|У кота одне вухо біле.
o nariz|ніс|O meu [nariz] está entupido.|У мене закладений ніс.
a boca|рот|Abra a [boca], por favor.|Відкрийте рот, будь ласка.
o dente|зуб|Dói-me um [dente].|У мене болить зуб.
o cabelo|волосся|Vou cortar o [cabelo].|Піду підстрижуся.
o pescoço|шия|Tenho dores no [pescoço].|У мене болить шия.
o braço|рука (до кисті)|Parti o [braço].|Я зламав руку.
a mão|рука (кисть)|Dá-me a [mão].|Дай мені руку.
o dedo|палець|Cortei o [dedo].|Я порізав палець.
as costas|спина|Doem-me as [costas].|У мене болить спина.
a barriga|живіт|Tenho dor de [barriga].|У мене болить живіт.
a perna|нога|A [perna] está inchada.|Нога набрякла.
o pé|стопа|Vou a [pé] para casa.|Іду додому пішки.
o joelho|коліно|Magoei o [joelho].|Я забив коліно.
o coração|серце|O [coração] bate depressa.|Серце б’ється швидко.
a dor|біль|A [dor] já passou.|Біль уже минув.
a febre|гарячка, температура|A criança tem [febre].|У дитини температура.
a tosse|кашель|Esta [tosse] não passa.|Цей кашель не минає.
a constipação|застуда|É só uma [constipação].|Це лише застуда.|br=o resfriado
a gripe|грип|Estou com [gripe].|У мене грип.
o médico|лікар|Preciso de um [médico].|Мені потрібен лікар.
o enfermeiro|медбрат|O [enfermeiro] deu-me uma vacina.|Медбрат зробив мені щеплення.
a consulta|прийом у лікаря|Tenho [consulta] às dez.|У мене прийом о десятій.
o centro de saúde|поліклініка|O [centro de saúde] abre às oito.|Поліклініка відчиняється о восьмій.|br=o posto de saúde
as urgências|невідкладна допомога|Fomos às [urgências].|Ми поїхали в невідкладну.|br=o pronto-socorro
a farmácia|аптека|Há uma [farmácia] aqui perto?|Є поблизу аптека?
o medicamento|ліки|Tome o [medicamento] depois de comer.|Приймайте ліки після їжі.
a receita|рецепт|É preciso [receita]?|Потрібен рецепт?
o comprimido|таблетка|Um [comprimido] de oito em oito horas.|Одна таблетка кожні вісім годин.
doente|хворий|Hoje estou [doente].|Сьогодні я хворий.
grávida|вагітна|A minha mulher está [grávida].|Моя дружина вагітна.
as melhoras|одужуй! / одужуйте!|[As melhoras]!|Одужуйте!
`);

deck('roupa', 'A1', 'Одяг і кольори', 'Гардероб та палітра', `
a roupa|одяг|Preciso de [roupa] nova.|Мені потрібен новий одяг.
a camisa|сорочка|A [camisa] está passada.|Сорочка попрасована.
a camisola|светр|Veste a [camisola], está frio.|Вдягни светр, холодно.|br=o suéter
a t-shirt|футболка|Uma [t-shirt] branca.|Біла футболка.|br=a camiseta
as calças|штани|Estas [calças] são grandes.|Ці штани завеликі.|br=a calça
os calções|шорти|No verão uso [calções].|Улітку ношу шорти.|br=o short
a saia|спідниця|A [saia] é curta.|Спідниця коротка.
o vestido|сукня|Que [vestido] lindo!|Яка чудова сукня!
o casaco|куртка, пальто|Leva o [casaco].|Візьми куртку.
o fato|костюм|Ele usa [fato] e gravata.|Він носить костюм і краватку.|br=o terno
os sapatos|туфлі, взуття|Estes [sapatos] magoam.|Ці туфлі тиснуть.
as sapatilhas|кросівки|Corro com estas [sapatilhas].|Я бігаю в цих кросівках.|br=o tênis
as meias|шкарпетки|Não encontro as [meias].|Не можу знайти шкарпетки.
o chapéu|капелюх|O [chapéu] protege do sol.|Капелюх захищає від сонця.
os óculos|окуляри|Sem [óculos] não vejo nada.|Без окулярів нічого не бачу.
o cinto|ремінь|Põe o [cinto]!|Пристебнися!
a mala|сумка, валіза|A [mala] está no carro.|Валіза в авто.
a carteira|гаманець|Roubaram-me a [carteira].|У мене вкрали гаманець.
o relógio|годинник|O [relógio] está atrasado.|Годинник відстає.
a cor|колір|De que [cor] é?|Якого воно кольору?
branco|білий|Vinho [branco] fresco.|Прохолодне біле вино.
preto|чорний|Um gato [preto].|Чорний кіт.
vermelho|червоний|O sinal está [vermelho].|Світло червоне.
azul|синій, блакитний|O céu está [azul].|Небо синє.
amarelo|жовтий|O elétrico é [amarelo].|Трамвай жовтий.
verde|зелений|Caldo [verde] é uma sopa.|Калду верде — це суп.
castanho|коричневий|Tenho olhos [castanhos].|У мене карі очі.|br=marrom
cinzento|сірий|O dia está [cinzento].|День сірий.|br=cinza
cor de laranja|помаранчевий|Um pôr do sol [cor de laranja].|Помаранчевий захід сонця.|br=laranja
cor-de-rosa|рожевий|A casa é [cor-de-rosa].|Будинок рожевий.
vestir|одягати|Vou [vestir] o casaco.|Одягну куртку.
`);

deck('verbos2', 'A2', 'Дієслова: другий крок', 'Ще 36 щоденних дій', `
abrir|відчиняти, відкривати|Podes [abrir] a janela?|Можеш відчинити вікно?
fechar|зачиняти|Vamos [fechar] a loja.|Зачиняємо крамницю.
ajudar|допомагати|Posso [ajudar]?|Можу допомогти?
perguntar|питати|Quero [perguntar] uma coisa.|Хочу дещо спитати.
responder|відповідати|Tens de [responder] ao e-mail.|Маєш відповісти на лист.
perceber|розуміти|Começo a [perceber].|Починаю розуміти.|br=entender
aprender|вчити, навчатися|Quero [aprender] a nadar.|Хочу навчитися плавати.
ensinar|навчати|Podes [ensinar]-me?|Можеш мене навчити?
ler|читати|Gosto de [ler] na cama.|Люблю читати в ліжку.
escrever|писати|Vou [escrever] uma mensagem.|Напишу повідомлення.
pensar|думати|Preciso de [pensar].|Мені треба подумати.
lembrar-se|пам’ятати, згадувати|Ele não consegue [lembrar-se].|Він не може згадати.|br=lembrar
esquecer|забувати|Não quero [esquecer].|Не хочу забути.
acordar|прокидатися|Custa-me [acordar] cedo.|Мені важко прокидатися рано.
levantar-se|вставати|Ele tem de [levantar-se] às sete.|Він мусить вставати о сьомій.|br=se levantar
deitar-se|лягати спати|Ela costuma [deitar-se] tarde.|Вона зазвичай лягає пізно.|br=se deitar
cozinhar|готувати їжу|Hoje vou [cozinhar] eu.|Сьогодні готую я.
lavar|мити, прати|Vou [lavar] a loiça.|Помию посуд.
procurar|шукати|Estou a [procurar] trabalho.|Я шукаю роботу.
encontrar|знаходити, зустрічати|Não consigo [encontrar] a chave.|Не можу знайти ключ.
perder|губити, програвати|Vamos [perder] o comboio!|Ми пропустимо потяг!
ganhar|вигравати, заробляти|Quero [ganhar] mais.|Хочу більше заробляти.
esperar|чекати, сподіватися|Tens de [esperar] um pouco.|Маєш трохи зачекати.
tentar|намагатися|Vou [tentar] outra vez.|Спробую ще раз.
conseguir|вдаватися, змогти|Vais [conseguir]!|У тебе вийде!
deixar|залишати, дозволяти|Quero [deixar] de fumar.|Хочу кинути курити.
usar|користуватися, носити|Posso [usar] o teu telemóvel?|Можна скористатися твоїм телефоном?
viajar|подорожувати|Adoro [viajar] de comboio.|Обожнюю подорожувати потягом.
conduzir|кермувати|Sabes [conduzir]?|Умієш водити?|br=dirigir
andar|ходити; їздити|Gosto de [andar] a pé.|Люблю ходити пішки.
correr|бігти|Vou [correr] de manhã.|Зранку піду бігати.
nadar|плавати|Aqui é proibido [nadar].|Тут заборонено плавати.
brincar|гратися; жартувати|Os miúdos querem [brincar].|Малі хочуть гратися.
jogar|грати (гра, спорт)|Vamos [jogar] futebol.|Пограймо у футбол.
descansar|відпочивати|Preciso de [descansar].|Мені треба відпочити.
mudar|змінювати, переїжджати|Vamos [mudar] de casa.|Ми переїжджаємо.
`);

deck('natureza', 'A2', 'Погода, природа, тварини', 'Говорити про погоду — теж навичка', `
o tempo|погода; час|Como está o [tempo]?|Яка погода?
o sol|сонце|Hoje há [sol].|Сьогодні сонячно.
a chuva|дощ|A [chuva] não para.|Дощ не вщухає.
o vento|вітер|Está muito [vento].|Дуже вітряно.
a nuvem|хмара|Não há uma única [nuvem].|Жодної хмаринки.
o céu|небо|O [céu] está limpo.|Небо чисте.
a neve|сніг|Há [neve] na Serra da Estrela.|На Серра-да-Ештрела є сніг.
o calor|спека, тепло|Que [calor]!|Яка спека!
a trovoada|гроза|O cão tem medo da [trovoada].|Пес боїться грози.
o nevoeiro|туман|De manhã há [nevoeiro].|Зранку туман.|br=a neblina
o mar|море|O [mar] está calmo.|Море спокійне.
a onda|хвиля|A [onda] era gigante.|Хвиля була велетенська.
o rio|річка|O [rio] Tejo é largo.|Річка Тежу широка.
a montanha|гора|Da [montanha] vê-se o mar.|З гори видно море.
a floresta|ліс|A [floresta] é silenciosa.|У лісі тихо.
a árvore|дерево|Estamos à sombra da [árvore].|Ми в тіні дерева.
a flor|квітка|Uma [flor] para ti.|Квітка для тебе.
a areia|пісок|A [areia] está a queimar!|Пісок аж пече!
a primavera|весна|Na [primavera] tudo floresce.|Навесні все цвіте.
o verão|літо|O [verão] é seco.|Літо сухе.
o outono|осінь|Gosto das cores do [outono].|Люблю барви осені.
o inverno|зима|O [inverno] aqui é chuvoso.|Зима тут дощова.
o cão|собака|O [cão] quer passear.|Собака хоче гуляти.|br=o cachorro
o gato|кіт|O [gato] está à janela.|Кіт на вікні.
o pássaro|пташка|O [pássaro] canta.|Пташка співає.
o cavalo|кінь|Ela tem um [cavalo].|У неї є кінь.
a vaca|корова|As [vacas] dos Açores são felizes.|Корови на Азорах щасливі.
o porco|свиня|O [porco] preto é do Alentejo.|Чорна свиня — з Алентежу.
a gaivota|чайка|A [gaivota] roubou-me o pão!|Чайка вкрала в мене хліб!
o mosquito|комар|Há um [mosquito] no quarto.|У кімнаті комар.
chover|дощити|Vai [chover] amanhã.|Завтра буде дощ.
`);

deck('trabalho', 'A2', 'Робота і навчання', 'Від співбесіди до відпустки', `
o trabalho|робота|O [trabalho] começa às nove.|Робота починається о дев’ятій.
o emprego|посада, місце роботи|Procuro [emprego].|Шукаю роботу.
a empresa|компанія|A [empresa] é portuguesa.|Компанія португальська.
o escritório|офіс|Hoje não vou ao [escritório].|Сьогодні не йду в офіс.
o chefe|начальник|O [chefe] está em reunião.|Начальник на нараді.
o colega|колега|O meu [colega] é brasileiro.|Мій колега — бразилець.
a reunião|нарада, зустріч|A [reunião] foi cancelada.|Нараду скасували.
a entrevista|співбесіда|Amanhã tenho uma [entrevista].|Завтра в мене співбесіда.
o currículo|резюме|Envie-nos o seu [currículo].|Надішліть нам своє резюме.
o ordenado|зарплата|O [ordenado] cai no dia 30.|Зарплата приходить 30-го.|br=o salário
o horário|графік|O meu [horário] é flexível.|У мене гнучкий графік.
as férias|відпустка, канікули|Estou de [férias]!|Я у відпустці!
o turno|зміна|Faço o [turno] da noite.|Працюю в нічну зміну.
a folga|вихідний (за графіком)|Segunda é a minha [folga].|Понеділок — мій вихідний.
a experiência|досвід|Tem [experiência] na área?|Маєте досвід у цій сфері?
a obra|будівництво, ремонт|Ele trabalha na [obra].|Він працює на будівництві.
a limpeza|прибирання|Faço [limpeza] em hotéis.|Я прибираю в готелях.
a escola|школа|A [escola] é perto.|Школа поруч.
a universidade|університет|Estudo na [universidade].|Навчаюся в університеті.
o professor|учитель, викладач|O [professor] fala devagar.|Викладач говорить повільно.
o aluno|учень|O [aluno] fez uma pergunta.|Учень поставив запитання.
a aula|урок, заняття|A [aula] acaba ao meio-dia.|Заняття закінчується опівдні.
o exame|іспит|Passei no [exame]!|Я склав іспит!
o livro|книга|Este [livro] é ótimo.|Ця книга чудова.
o caderno|зошит|Escrevo tudo no [caderno].|Усе записую в зошит.
a caneta|ручка|Emprestas-me a [caneta]?|Позичиш ручку?
a palavra|слово|Não conheço esta [palavra].|Не знаю цього слова.
a frase|речення|Repita a [frase].|Повторіть речення.
a língua|мова; язик|O português é uma [língua] bonita.|Португальська — гарна мова.
o erro|помилка|Aprendemos com cada [erro].|Ми вчимося на кожній помилці.
despedir-se|звільнитися; попрощатися|Ele vai [despedir-se] amanhã.|Він завтра звільняється.|br=se demitir
contratar|наймати|Querem [contratar] mais gente.|Хочуть найняти ще людей.
`);

deck('documentos', 'A2', 'Документи й установи', 'AIMA, банк, фінанси — життя в Португалії', `
o documento|документ|Falta um [documento].|Бракує документа.
o passaporte|паспорт (закордонний)|O [passaporte] está válido.|Паспорт дійсний.
o cartão de cidadão|посвідчення громадянина|Perdi o [cartão de cidadão].|Я загубив посвідчення.|br=a carteira de identidade
a autorização de residência|дозвіл на проживання|Pedi a [autorização de residência].|Я подав на дозвіл на проживання.
o visto|віза|O [visto] é de seis meses.|Віза на шість місяців.
o contribuinte|податковий номер (NIF)|Qual é o número de [contribuinte]?|Який у вас податковий номер?|br=o CPF
a segurança social|соціальне страхування|Vou à [segurança social].|Іду в соцстрах.|br=o INSS
as finanças|податкова|Tenho de ir às [finanças].|Мені треба в податкову.|br=a Receita Federal
o imposto|податок|O [imposto] subiu.|Податок зріс.
a junta de freguesia|місцева рада|A [junta de freguesia] passa o atestado.|Місцева рада видає довідку.|br=a subprefeitura
a morada|адреса|Escreva a [morada] completa.|Напишіть повну адресу.|br=o endereço
o código postal|поштовий індекс|Não sei o [código postal].|Не знаю індексу.|br=o CEP
a assinatura|підпис|Falta a sua [assinatura].|Бракує вашого підпису.
o prazo|термін, дедлайн|O [prazo] termina hoje.|Термін спливає сьогодні.
a marcação|запис (на прийом)|Tem [marcação]?|Ви записані?|br=o agendamento
a senha|талончик у черзі|Tire uma [senha], por favor.|Візьміть талончик, будь ласка.
a palavra-passe|пароль|Esqueci a [palavra-passe].|Я забув пароль.|br=a senha
o contrato|договір|Leia o [contrato] com calma.|Прочитайте договір спокійно.
o senhorio|орендодавець|O [senhorio] mora no prédio.|Орендодавець живе в будинку.|br=o proprietário
o banco|банк; лавка|O [banco] fecha às três.|Банк зачиняється о третій.
a conta bancária|банківський рахунок|Quero abrir uma [conta bancária].|Хочу відкрити рахунок.
a transferência|переказ|Fiz a [transferência] ontem.|Я зробив переказ учора.
levantar dinheiro|знімати гроші|Preciso de [levantar dinheiro].|Мені треба зняти готівку.|br=sacar dinheiro
o seguro|страховка|O [seguro] cobre tudo.|Страховка покриває все.
a multa|штраф|Apanhei uma [multa].|Я отримав штраф.
preencher|заповнювати|Tem de [preencher] o formulário.|Треба заповнити бланк.
assinar|підписувати|Onde devo [assinar]?|Де підписати?
entregar|здавати, доставляти|Vim [entregar] os papéis.|Я прийшов подати папери.
renovar|поновлювати|Preciso de [renovar] o passaporte.|Мені треба поновити паспорт.
tratar de|займатися, владнати|Vou [tratar disso] amanhã.|Завтра цим займуся.
`);

deck('sentimentos', 'A2', 'Почуття і характер', 'Що всередині', `
feliz|щасливий|Estou [feliz] por ti.|Я за тебе щасливий.
triste|сумний|Porque estás [triste]?|Чому ти сумний?
contente|задоволений|Ficou [contente] com a prenda.|Він зрадів подарунку.
cansado|втомлений|Estou muito [cansado].|Я дуже втомлений.
zangado|сердитий|Ele está [zangado] comigo.|Він на мене сердитий.|br=bravo
preocupado|стурбований|Fiquei [preocupado].|Я захвилювався.
nervoso|знервований|Estou [nervoso] com o exame.|Я нервуюся через іспит.
calmo|спокійний|Fica [calmo].|Заспокойся.
surpreendido|здивований|Fiquei [surpreendido].|Я здивувався.|br=surpreso
orgulhoso|гордий|O pai está [orgulhoso].|Тато пишається.
sozinho|самотній, сам|Vivo [sozinho].|Я живу сам.
aborrecido|нудний; знуджений|O filme é [aborrecido].|Фільм нудний.|br=chato
engraçado|кумедний|O teu irmão é [engraçado].|Твій брат кумедний.
tímido|сором’язливий|O menino é [tímido].|Хлопчик сором’язливий.
corajoso|сміливий|Foste muito [corajoso].|Ти був дуже сміливий.
preguiçoso|лінивий|O gato é [preguiçoso].|Кіт лінивий.
trabalhador|працьовитий|É um homem [trabalhador].|Це працьовитий чоловік.
honesto|чесний|Sê [honesto] comigo.|Будь зі мною чесним.
teimoso|впертий|És mesmo [teimoso]!|Ну й упертий же ти!
educado|вихований|É um rapaz [educado].|Він вихований хлопець.
o amor|любов|O [amor] é paciente.|Любов терпляча.
o medo|страх|Tenho [medo] do escuro.|Я боюся темряви.
a saudade|туга за кимось|Que [saudade] da minha terra!|Як же я сумую за рідним краєм!
a alegria|радість|Chorou de [alegria].|Він плакав від радості.
a raiva|лють|Gritou de [raiva].|Він закричав від люті.
a vergonha|сором|Tenho [vergonha] de falar.|Мені соромно говорити.
a esperança|надія|Nunca percas a [esperança].|Ніколи не втрачай надії.
o sonho|мрія, сон|O meu [sonho] é viajar.|Моя мрія — подорожувати.
rir|сміятися|Fazes-me [rir].|Ти мене смішиш.
chorar|плакати|Não vale a pena [chorar].|Не варто плакати.
sentir|відчувати|Estou a [sentir] frio.|Мені холодно.
apaixonar-se|закохуватися|É fácil [apaixonar-se] por Lisboa.|У Лісабон легко закохатися.|br=se apaixonar
`);

deck('conectores', 'A2', 'Прислівники і зв’язки', 'Клей, що тримає мовлення', `
então|тоді, отже|[Então], vamos?|То що, йдемо?
porém|проте|É difícil, [porém] possível.|Складно, проте можливо.
no entanto|однак|Chove; [no entanto], vou sair.|Дощить, однак я вийду.
por isso|тому|Estou doente, [por isso] fico em casa.|Я хворий, тому лишаюся вдома.
além disso|крім того|É caro e, [além disso], feio.|Це дорого і, крім того, негарно.
embora|хоча|[Embora] seja tarde, vou.|Хоч і пізно, я йду.
enquanto|поки|Lê [enquanto] espera.|Він читає, поки чекає.
se|якщо, чи|[Se] puderes, vem.|Якщо зможеш, приходь.
até|до, аж до|Trabalho [até] às seis.|Я працюю до шостої.
desde|від (певного часу)|Moro aqui [desde] 2022.|Живу тут із 2022 року.
durante|протягом|Dormi [durante] a viagem.|Я спав протягом поїздки.
entre|між|Estou [entre] dois amigos.|Я між двома друзями.
sobre|про; на|Um livro [sobre] Portugal.|Книжка про Португалію.
contra|проти|O Porto joga [contra] o Benfica.|«Порту» грає проти «Бенфіки».
dentro de|усередині; за (час)|Está [dentro da] gaveta.|Воно в шухляді.
fora|зовні|Hoje jantamos [fora].|Сьогодні вечеряємо не вдома.
em cima de|на, зверху|Está [em cima da] cama.|Воно на ліжку.
debaixo de|під|O gato está [debaixo da] mesa.|Кіт під столом.
atrás de|позаду|A paragem é [atrás da] igreja.|Зупинка за церквою.
quase|майже|Está [quase] pronto.|Майже готово.
bastante|доволі, чимало|A sopa está [bastante] boa.|Суп доволі добрий.
demasiado|занадто|Falas [demasiado] depressa.|Ти говориш занадто швидко.|br=demais
apenas|лише|São [apenas] dois euros.|Це лише два євро.
sobretudo|передусім|Gosto [sobretudo] de peixe.|Передусім люблю рибу.
logo|одразу; згодом|Ligo-te [logo] à noite.|Подзвоню тобі ввечері.
de repente|раптом|[De repente], a luz apagou-se.|Раптом світло згасло.
às vezes|іноді|[Às vezes] vou a pé.|Іноді ходжу пішки.
normalmente|зазвичай|[Normalmente] almoço ao meio-dia.|Зазвичай я обідаю опівдні.
finalmente|нарешті|[Finalmente] chegaste!|Нарешті ти прийшов!
devagar|повільно|Anda [devagar], há gelo.|Іди повільно, там лід.
depressa|швидко|Vem [depressa]!|Іди швидше!|br=rápido
de propósito|навмисно|Não foi [de propósito].|Це не навмисно.
pelo menos|принаймні|Dorme [pelo menos] sete horas.|Спи принаймні сім годин.
`);

deck('tecnologia', 'A2', 'Телефон та інтернет', 'Цифрове щоденне', `
o telemóvel|мобільний телефон|O meu [telemóvel] não tem bateria.|Мій телефон розрядився.|br=o celular
o computador|комп’ютер|O [computador] é lento.|Комп’ютер повільний.
o ecrã|екран|O [ecrã] está partido.|Екран розбитий.|br=a tela
o carregador|зарядка|Tens um [carregador]?|Маєш зарядку?
a bateria|акумулятор|A [bateria] dura pouco.|Акумулятора вистачає ненадовго.
a rede|мережа|Aqui não há [rede].|Тут немає мережі.
a mensagem|повідомлення|Recebi a tua [mensagem].|Я отримав твоє повідомлення.
a chamada|дзвінок|Perdi a [chamada].|Я пропустив дзвінок.|br=a ligação
o ficheiro|файл|Envia-me o [ficheiro].|Надішли мені файл.|br=o arquivo
a ligação|з’єднання; посилання|A [ligação] caiu.|З’єднання обірвалося.|br=a conexão
o sítio|місце; сайт|Conheço um [sítio] ótimo.|Знаю чудове місце.|br=o site
o utilizador|користувач|Nome de [utilizador] e palavra-passe.|Ім’я користувача й пароль.|br=o usuário
a aplicação|застосунок|Esta [aplicação] é gratuita.|Цей застосунок безкоштовний.|br=o aplicativo
a fotografia|фотографія|Tira-me uma [fotografia].|Сфотографуй мене.
o vídeo|відео|Vi um [vídeo] engraçado.|Я бачив кумедне відео.
a notícia|новина|Tenho uma boa [notícia].|Маю добру новину.
o jornal|газета|Leio o [jornal] ao pequeno-almoço.|Читаю газету за сніданком.
a tomada|розетка|Onde há uma [tomada]?|Де є розетка?
ligar|дзвонити; вмикати|Vou [ligar] à minha mãe.|Подзвоню мамі.
desligar|вимикати; класти слухавку|Podes [desligar] a televisão?|Можеш вимкнути телевізор?
atender|відповідати (на дзвінок)|Ele não quer [atender].|Він не хоче брати слухавку.
enviar|надсилати|Vou [enviar] a morada.|Надішлю адресу.
receber|отримувати|Espero [receber] boas notícias.|Сподіваюся отримати добрі новини.
guardar|зберігати|Não te esqueças de [guardar].|Не забудь зберегти.|br=salvar
apagar|видаляти; гасити|Vou [apagar] a fotografia.|Видалю фото.
partilhar|ділитися|Quero [partilhar] isto contigo.|Хочу цим із тобою поділитися.|br=compartilhar
funcionar|працювати (про річ)|Isto não está a [funcionar].|Це не працює.
arranjar|лагодити; дістати|Consegues [arranjar] isto?|Зможеш це полагодити?|br=consertar
`);

deck('expressoes', 'B1', 'Живі вирази', 'Те, чого не пишуть у підручниках', `
fixe|класно, круто|Que [fixe]!|Як круто!|br=legal
está bem|гаразд, добре|[Está bem], eu vou.|Гаразд, я піду.
pois é|отож, так і є|— Está calor. — [Pois é].|— Спекотно. — Отож.
se calhar|мабуть, може|[Se calhar] vou contigo.|Може, піду з тобою.|br=talvez
estou farto|мені набридло|[Estou farto] de esperar.|Мені набридло чекати.
tanto faz|байдуже, однаково|Peixe ou carne? [Tanto faz].|Риба чи м’ясо? Однаково.
não vale a pena|не варто|[Não vale a pena] discutir.|Не варто сперечатися.
de vez em quando|час від часу|[De vez em quando] fumo.|Час від часу курю.
dar um passeio|прогулятися|Vamos [dar um passeio]?|Прогуляймося?
fazer anos|святкувати день народження|A Ana vai [fazer anos] amanhã.|В Ани завтра день народження.|br=fazer aniversário
ter razão|мати рацію|Acho que deves [ter razão].|Гадаю, ти маєш рацію.
ter jeito para|мати хист до|Diz que não pode [ter jeito para] tudo.|Каже, що не може мати хисту до всього.
dar jeito|бути зручним, стати в пригоді|Isso deve [dar jeito].|Це має стати в пригоді.
fazer falta|бракувати|Um carro vai [fazer falta].|Авто ще знадобиться.
meter-se|втручатися|Não vale a pena [meter-se] nisso.|Не варто в це влазити.|br=se meter
desenrascar-se|викрутитися, дати собі раду|Ele sabe [desenrascar-se].|Він уміє дати собі раду.|br=se virar
estar à vontade|почуватися вільно|Quero que possas [estar à vontade].|Хочу, щоб ти почувався вільно.
não faço ideia|уявлення не маю|[Não faço ideia] onde está.|Уявлення не маю, де воно.
por acaso|випадково; до речі|[Por acaso] viste o João?|Ти часом не бачив Жуана?
já agora|до речі|[Já agora], que horas são?|До речі, котра година?|br=aliás
quer dizer|тобто|É perto, [quer dizer], dez minutos.|Це близько, тобто десять хвилин.
afinal|зрештою, виявляється|[Afinal] ela não vem.|Виявляється, вона не прийде.
ainda bem|от і добре, на щастя|[Ainda bem] que vieste.|Добре, що ти прийшов.
que pena|як шкода|Não podes vir? [Que pena]!|Не можеш прийти? Як шкода!
a sério|серйозно, справді|Estás a falar [a sério]?|Ти серйозно?|br=sério
que seca|яка нудьга|Duas horas na fila, [que seca]!|Дві години в черзі, яка нудьга!|br=que saco
estar com pressa|поспішати|Parece [estar com pressa].|Здається, він поспішає.
dar-se bem|ладнати|É bom [dar-se bem] com os vizinhos.|Добре ладнати із сусідами.|br=se dar bem
custar os olhos da cara|коштувати шалених грошей|Uma casa aqui deve [custar os olhos da cara].|Дім тут, мабуть, коштує шалених грошей.
estar-se nas tintas|начхати|Ele parece [estar-se nas tintas].|Йому, здається, начхати.|br=não estar nem aí
puxar a brasa à sua sardinha|дбати про свій інтерес|Cada um quer [puxar a brasa à sua sardinha].|Кожен хоче загребти жар до своєї сардини.
`);

deck('abstrato', 'B1', 'Думки і суспільство', 'Щоб мати й висловити позицію', `
a opinião|думка|Na minha [opinião], é um erro.|На мою думку, це помилка.
a ideia|ідея|Que boa [ideia]!|Яка добра ідея!
a verdade|правда|Diz-me a [verdade].|Скажи мені правду.
a mentira|брехня|Isso é [mentira]!|Це брехня!
o problema|проблема|Não há [problema].|Немає проблем.
a solução|рішення|Há sempre uma [solução].|Завжди є рішення.
a razão|причина, рація|Qual é a [razão]?|Яка причина?
o exemplo|приклад|Dá-me um [exemplo].|Наведи приклад.
a escolha|вибір|Foi a melhor [escolha].|Це був найкращий вибір.
a vida|життя|A [vida] é bela.|Життя прекрасне.
a morte|смерть|Falámos sobre a [morte].|Ми говорили про смерть.
o mundo|світ|O [mundo] é pequeno.|Світ тісний.
o país|країна|Portugal é um [país] pequeno.|Португалія — маленька країна.
a guerra|війна|A [guerra] tem de acabar.|Війна має закінчитися.
a paz|мир|Queremos [paz].|Ми хочемо миру.
a liberdade|свобода|O 25 de Abril é o Dia da [Liberdade].|25 квітня — День Свободи.
o governo|уряд|O [governo] apresentou uma lei.|Уряд представив закон.
a lei|закон|A [lei] mudou.|Закон змінився.
o direito|право|Tens o [direito] de recusar.|Ти маєш право відмовитися.
a saúde pública|громадське здоров’я|É uma questão de [saúde pública].|Це питання громадського здоров’я.
o meio ambiente|довкілля|Temos de proteger o [meio ambiente].|Ми маємо берегти довкілля.
a cultura|культура|O fado faz parte da [cultura].|Фаду — частина культури.
acreditar|вірити (em)|É difícil [acreditar] nisso.|Важко в це повірити.
concordar|погоджуватися (com)|Não posso [concordar] contigo.|Не можу з тобою погодитися.
discutir|сперечатися, обговорювати|Não quero [discutir].|Не хочу сваритися.
decidir|вирішувати|Temos de [decidir] hoje.|Маємо вирішити сьогодні.
explicar|пояснювати|Podes [explicar] outra vez?|Можеш пояснити ще раз?
evitar|уникати|Tento [evitar] o açúcar.|Намагаюся уникати цукру.
melhorar|покращувати|Quero [melhorar] o meu português.|Хочу поліпшити свою португальську.
crescer|рости|As crianças estão a [crescer].|Діти ростуть.
desenvolver|розвивати|Vamos [desenvolver] o projeto.|Розвиватимемо проєкт.
aproveitar|скористатися, насолоджуватися|Quero [aproveitar] o sol.|Хочу насолодитися сонцем.
sustentável|сталий, екологічний|Um turismo mais [sustentável].|Сталіший туризм.
`);

const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const used = new Set();
function makeId(deck, pt) {
  let id = `w:b:${deck}:${slug(pt)}`;
  while (used.has(id)) id += '-2'; // porque / porquê
  used.add(id);
  return id;
}

export const DECKS = D.map(({ text, ...d }) => ({
  ...d,
  items: text.trim().split('\n').map((line) => {
    const [pt, uk, ex, exUk, br] = line.split('|');
    return { id: makeId(d.id, pt), pt, uk, ex, exUk, br: br?.replace(/^br=/, '') };
  }),
}));

/** Слово з урахуванням варіанта мови */
export function local(it, region) {
  if (region !== 'br' || !it.br) return { pt: it.pt, uk: it.uk, ex: it.ex, exUk: it.exUk };
  return { pt: it.br, uk: it.uk, ex: '', exUk: '' };
}
