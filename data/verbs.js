// Дієслова для таблиць і тренажера: інфінітив | переклад
export const VERBS = `
ser|бути (постійно)
estar|бути, перебувати
ter|мати
haver|існувати, бути (há)
ir|іти, їхати
vir|приходити
fazer|робити
dizer|сказати
trazer|приносити
poder|могти
querer|хотіти
saber|знати, вміти
ver|бачити
dar|давати
pôr|класти, ставити
ler|читати
falar|говорити
morar|мешкати
trabalhar|працювати
estudar|вчитися
gostar|подобатися (de)
comprar|купувати
andar|ходити, їздити
ajudar|допомагати
cozinhar|готувати їжу
levar|нести, везти
deixar|залишати, дозволяти
esperar|чекати
encontrar|знаходити
olhar|дивитися
pensar|думати
perguntar|питати
precisar|потребувати (de)
usar|користуватися
viajar|подорожувати
mudar|змінювати
acabar|закінчувати
ganhar|вигравати, заробляти
gastar|витрачати
tentar|намагатися
ensinar|навчати
lavar|мити
nadar|плавати
acordar|прокидатися
descansar|відпочивати
ficar|залишатися
começar|починати
pagar|платити
chegar|прибувати
brincar|гратися
jogar|грати
tocar|торкатися; грати (на)
procurar|шукати
ligar|дзвонити; вмикати
almoçar|обідати
explicar|пояснювати
passear|гуляти
odiar|ненавидіти
comer|їсти
beber|пити
viver|жити
aprender|вчити
vender|продавати
correr|бігти
escrever|писати
responder|відповідати
receber|отримувати
perceber|розуміти
entender|розуміти
conhecer|бути знайомим
esquecer|забувати
aparecer|з’являтися
parecer|здаватися
descer|спускатися
proteger|захищати
dever|мусити
perder|губити
abrir|відчиняти
partir|вирушати; ламати
decidir|вирішувати
assistir|бути присутнім (a)
desistir|здаватися, кидати
ouvir|чути, слухати
pedir|просити
dormir|спати
sentir|відчувати
preferir|віддавати перевагу
vestir|одягати
servir|подавати, служити
seguir|іти слідом, продовжувати
conseguir|вдаватися, змогти
mentir|брехати
repetir|повторювати
subir|підніматися
fugir|тікати
descobrir|відкривати, дізнаватися
sair|виходити
cair|падати
construir|будувати
conduzir|кермувати
traduzir|перекладати
`.trim().split('\n').map((l) => { const [inf, uk] = l.split('|'); return { inf, uk }; });
