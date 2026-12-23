// Тексти для читання: пари «речення | переклад»
const T = [
['cafe', 'A1', 'No café', 'У кав’ярні', `
Bom dia! O que deseja?|Доброго ранку! Чого бажаєте?
Bom dia. Queria um café e um pastel de nata, por favor.|Доброго ранку. Я хотів би каву й паштел-де-ната, будь ласка.
Com certeza. Quer canela no pastel?|Звісно. Бажаєте корицю на тістечко?
Sim, um pouco. Obrigado.|Так, трохи. Дякую.
É para comer aqui ou para levar?|Їстимете тут чи з собою?
É para comer aqui. Posso sentar-me lá fora?|Тут. Можна сісти надворі?
Claro que pode. Está um dia lindo!|Звичайно можна. Сьогодні чудовий день!
Pois está. Quanto é?|Так і є. Скільки з мене?
São dois euros e trinta cêntimos.|Два євро тридцять центів.
Aqui tem. Pode ficar com o troco.|Прошу. Решту залиште собі.
`],
['eu', 'A1', 'Eu sou a Olena', 'Я — Олена', `
Olá! Eu sou a Olena e tenho trinta e dois anos.|Привіт! Я Олена, мені тридцять два роки.
Sou ucraniana, mas agora moro em Portugal.|Я українка, але тепер живу в Португалії.
Moro no Porto com o meu marido e a nossa filha.|Живу в Порту з чоловіком і нашою донькою.
A minha filha chama-se Sofia e tem seis anos.|Мою доньку звати Софія, їй шість років.
Trabalho num escritório perto do rio.|Я працюю в офісі біля річки.
De manhã, bebo café e leio as notícias.|Зранку п’ю каву й читаю новини.
Depois, levo a Sofia à escola.|Потім веду Софію до школи.
Ao fim de semana, gostamos de ir à praia.|На вихідних ми любимо їздити на пляж.
Ainda não falo bem português, mas aprendo todos os dias.|Я ще не дуже добре говорю португальською, але вчуся щодня.
`],
['elétrico', 'A1', 'O elétrico 28', 'Трамвай 28', `
O elétrico 28 é muito famoso em Lisboa.|Трамвай 28 дуже відомий у Лісабоні.
É amarelo, pequeno e bastante antigo.|Він жовтий, маленький і доволі старий.
Sobe e desce as ruas estreitas da cidade.|Він підіймається й спускається вузькими вулицями міста.
Passa por Alfama, pela Graça e pela Estrela.|Проїжджає через Алфаму, Грасу та Ештрелу.
Os turistas adoram tirar fotografias.|Туристи обожнюють фотографувати.
Mas os lisboetas também precisam dele para ir trabalhar.|Але й лісабонцям він потрібен, щоб їздити на роботу.
Às vezes, um carro mal estacionado bloqueia a linha.|Іноді погано припарковане авто перекриває колію.
Então, toda a gente sai e espera com paciência.|Тоді всі виходять і терпляче чекають.
`],
['casa', 'A1', 'À procura de casa', 'У пошуках житла', `
Bom dia, estou a ligar por causa do apartamento.|Добрий день, телефоную щодо квартири.
Ainda está disponível?|Вона ще вільна?
Está, sim. Tem dois quartos, uma sala e uma cozinha pequena.|Так. Має дві спальні, вітальню й маленьку кухню.
Em que andar fica?|На якому вона поверсі?
Fica no terceiro andar, mas não há elevador.|На третьому, але ліфта немає.
Não faz mal. E quanto é a renda?|Нічого страшного. А скільки коштує оренда?
São oitocentos euros por mês, com água incluída.|Вісімсот євро на місяць, вода включена.
Posso ver o apartamento amanhã à tarde?|Можна подивитися квартиру завтра після обіду?
Pode. Encontramo-nos à porta do prédio às cinco.|Можна. Зустрінемося біля входу в будинок о п’ятій.
`],
['médico', 'A2', 'No médico', 'У лікаря', `
Boa tarde. Então, o que se passa?|Добрий день. То що трапилося?
Dói-me a garganta e tenho febre desde ontem.|У мене болить горло і температура від учора.
Também tem tosse?|Кашель теж є?
Tenho, sobretudo à noite. Quase não dormi.|Є, особливо вночі. Я майже не спав.
Abra a boca, por favor. Pois, a garganta está muito vermelha.|Відкрийте рот, будь ласка. Так, горло дуже червоне.
É grave, senhor doutor?|Це серйозно, лікарю?
Não, é só uma gripe. Vou passar-lhe uma receita.|Ні, це лише грип. Випишу вам рецепт.
Tome um comprimido de oito em oito horas e beba muita água.|Приймайте по таблетці кожні вісім годин і пийте багато води.
E fique em casa pelo menos três dias.|І побудьте вдома принаймні три дні.
Muito obrigado. As melhoras!, disse o médico.|Дуже дякую. «Одужуйте!» — сказав лікар.
`],
['férias', 'A2', 'As férias no Algarve', 'Відпустка в Алгарве', `
No verão passado, fomos de férias para o Algarve.|Минулого літа ми їздили у відпустку в Алгарве.
Alugámos uma casa pequena perto da praia.|Ми винайняли маленький будинок біля пляжу.
Todos os dias acordávamos cedo e íamos nadar.|Щодня ми прокидалися рано й ішли плавати.
A água estava fria, mas o sol era forte.|Вода була холодна, але сонце припікало.
À noite, jantávamos peixe grelhado num restaurante da aldeia.|Увечері ми вечеряли рибою на грилі в сільському ресторані.
Um dia, fizemos um passeio de barco e vimos golfinhos.|Одного дня ми каталися човном і бачили дельфінів.
A minha filha ficou tão contente que quis voltar no dia seguinte.|Моя донька так зраділа, що захотіла повернутися наступного дня.
Foram as melhores férias da nossa vida.|Це була найкраща відпустка в нашому житті.
`],
['aima', 'A2', 'A marcação', 'Запис на прийом', `
A Iryna tinha uma marcação às nove da manhã.|Ірина мала запис на дев’яту ранку.
Chegou às oito e meia, mas já havia uma fila enorme.|Вона прийшла о пів на дев’яту, але вже була величезна черга.
Tirou uma senha e sentou-se numa cadeira.|Узяла талончик і сіла на стілець.
Ao lado dela, estava um senhor do Brasil.|Поруч із нею сидів пан із Бразилії.
Conversaram durante uma hora sobre a vida em Portugal.|Вони годину розмовляли про життя в Португалії.
Finalmente, apareceu o número dela no ecrã.|Нарешті на екрані з’явився її номер.
A funcionária perguntou-lhe se tinha todos os documentos.|Працівниця запитала, чи має вона всі документи.
Faltava só uma fotocópia do passaporte.|Бракувало лише копії паспорта.
Felizmente, havia uma papelaria mesmo em frente.|На щастя, просто навпроти була канцелярська крамниця.
Dez minutos depois, estava tudo tratado.|За десять хвилин усе було владнано.
`],
['bacalhau', 'A2', 'Bacalhau à Brás', 'Тріска по-брашськи', `
Hoje vou ensinar-te a fazer bacalhau à Brás.|Сьогодні навчу тебе готувати тріску по-брашськи.
Primeiro, corta uma cebola e dois dentes de alho.|Спершу поріж цибулину та два зубчики часнику.
Aquece o azeite numa frigideira grande.|Розігрій оливкову олію у великій пательні.
Junta a cebola e deixa-a ficar dourada.|Додай цибулю й дай їй зарум’янитися.
Depois, põe o bacalhau desfiado e mexe bem.|Потім поклади розібрану на волокна тріску й добре перемішай.
Acrescenta a batata palha e quatro ovos batidos.|Додай картоплю соломкою та чотири збиті яйця.
Não deixes os ovos secar: devem ficar cremosos.|Не дай яйцям пересохнути: вони мають лишитися кремовими.
No fim, põe salsa e azeitonas pretas por cima.|Наприкінці посип петрушкою й поклади чорні оливки.
Bom apetite!|Смачного!
`],
['saudade', 'B1', 'O que é a saudade?', 'Що таке saudade?', `
Dizem que a palavra «saudade» não tem tradução.|Кажуть, що слово saudade не має перекладу.
Não é bem verdade, mas é difícil explicá-la.|Це не зовсім правда, але пояснити його важко.
É a falta que sentimos de alguém que está longe.|Це брак когось, хто далеко.
É também a vontade de voltar a um tempo que já passou.|Це й бажання повернутися в час, що вже минув.
Há quem tenha saudades da comida da avó ou do cheiro do mar.|Хтось сумує за бабусиною їжею чи запахом моря.
Quando os marinheiros partiam, as famílias ficavam em terra à espera.|Коли моряки вирушали, їхні родини лишалися чекати на березі.
Talvez seja por isso que o fado fale tanto de saudade.|Може, саме тому фаду так багато говорить про saudade.
Embora doa, é um sentimento bonito.|Хоч воно й болить, це гарне почуття.
Só temos saudades daquilo que amámos.|Ми сумуємо лише за тим, що любили.
`],
['cravos', 'B1', 'A Revolução dos Cravos', 'Революція гвоздик', `
Na madrugada de 25 de abril de 1974, os militares saíram à rua.|Удосвіта 25 квітня 1974 року військові вийшли на вулиці.
Portugal vivia em ditadura há mais de quarenta anos.|Португалія жила за диктатури понад сорок років.
O sinal para começar foi uma canção transmitida na rádio.|Сигналом до початку стала пісня, що пролунала на радіо.
Os militares pediram às pessoas que ficassem em casa.|Військові просили людей лишатися вдома.
Mas o povo encheu as ruas de Lisboa para os apoiar.|Але народ заповнив вулиці Лісабона, щоб їх підтримати.
Uma mulher chamada Celeste Caeiro oferecia cravos vermelhos aos soldados.|Жінка на ім’я Селеште Каейру роздавала солдатам червоні гвоздики.
Eles puseram as flores nos canos das espingardas.|Вони встромили квіти в дула рушниць.
A ditadura caiu quase sem sangue.|Диктатура впала майже без крові.
Se não fosse esse dia, o país seria muito diferente.|Якби не той день, країна була б зовсім іншою.
Hoje, o 25 de Abril é o Dia da Liberdade.|Нині 25 квітня — День Свободи.
`],
];
export const TEXTS = T.map(([id, lvl, pt, uk, body]) => ({
  id: 'b-' + id.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), lvl, pt, uk,
  lines: body.trim().split('\n').map((l) => l.split('|')),
}));
