// Рушій відмінювання: правила + таблиця винятків.
// Форми в порядку: eu, tu, ele/você, nós, eles/vocês
export const PERSONS = ['eu', 'tu', 'ele / ela / você', 'nós', 'eles / vocês'];

export const TENSES = {
  pres: { pt: 'Presente', uk: 'Теперішній', lvl: 'A1', hint: 'falo — я говорю' },
  perf: { pt: 'Pretérito perfeito', uk: 'Минулий доконаний', lvl: 'A2', hint: 'falei — я поговорив' },
  impf: { pt: 'Pretérito imperfeito', uk: 'Минулий тривалий', lvl: 'A2', hint: 'falava — я говорив (зазвичай)' },
  imp: { pt: 'Imperativo', uk: 'Наказовий', lvl: 'A2', hint: 'fala! — говори!' },
  fut: { pt: 'Futuro', uk: 'Майбутній', lvl: 'B1', hint: 'falarei — я говоритиму' },
  cond: { pt: 'Condicional', uk: 'Умовний', lvl: 'B1', hint: 'falaria — я говорив би' },
  cpres: { pt: 'Conjuntivo presente', uk: 'Кон’юнктив теперішній', lvl: 'B1', hint: 'que eu fale — щоб я говорив' },
  cimpf: { pt: 'Conjuntivo imperfeito', uk: 'Кон’юнктив минулий', lvl: 'B1', hint: 'se eu falasse — якби я говорив' },
  cfut: { pt: 'Conjuntivo futuro', uk: 'Кон’юнктив майбутній', lvl: 'B1', hint: 'quando eu falar — коли я поговорю' },
  inf: { pt: 'Infinitivo pessoal', uk: 'Особовий інфінітив', lvl: 'B1', hint: 'para falarmos — щоб ми говорили' },
};
export const tensePt = (t, region) =>
  region === 'br' ? TENSES[t].pt.replace('Conjuntivo', 'Subjuntivo').replace('Condicional', 'Futuro do pretérito') : TENSES[t].pt;

const f = (s) => s.split(' ');
const eu = (e) => ({ eu: e }); // неправильна лише форма eu в Presente (і похідний від неї конʼюнктив)
const IRR = {
  ser: { pres: f('sou és é somos são'), perf: f('fui foste foi fomos foram'), impf: f('era eras era éramos eram'), cpres: f('seja sejas seja sejamos sejam'), tu: 'sê' },
  estar: { pres: f('estou estás está estamos estão'), perf: f('estive estiveste esteve estivemos estiveram'), cpres: f('esteja estejas esteja estejamos estejam') },
  ter: { pres: f('tenho tens tem temos têm'), perf: f('tive tiveste teve tivemos tiveram'), impf: f('tinha tinhas tinha tínhamos tinham') },
  haver: { pres: f('hei hás há havemos hão'), perf: f('houve houveste houve houvemos houveram'), cpres: f('haja hajas haja hajamos hajam') },
  ir: { pres: f('vou vais vai vamos vão'), perf: f('fui foste foi fomos foram'), impf: f('ia ias ia íamos iam'), cpres: f('vá vás vá vamos vão') },
  vir: { pres: f('venho vens vem vimos vêm'), perf: f('vim vieste veio viemos vieram'), impf: f('vinha vinhas vinha vínhamos vinham'), part: 'vindo' },
  ver: { pres: f('vejo vês vê vemos veem'), perf: f('vi viste viu vimos viram'), part: 'visto' },
  dar: { pres: f('dou dás dá damos dão'), perf: f('dei deste deu demos deram'), cpres: f('dê dês dê dêmos deem') },
  fazer: { pres: f('faço fazes faz fazemos fazem'), perf: f('fiz fizeste fez fizemos fizeram'), stem: 'far', part: 'feito' },
  dizer: { pres: f('digo dizes diz dizemos dizem'), perf: f('disse disseste disse dissemos disseram'), stem: 'dir', part: 'dito' },
  trazer: { pres: f('trago trazes traz trazemos trazem'), perf: f('trouxe trouxeste trouxe trouxemos trouxeram'), stem: 'trar' },
  poder: { pres: f('posso podes pode podemos podem'), perf: f('pude pudeste pôde pudemos puderam') },
  querer: { pres: f('quero queres quer queremos querem'), perf: f('quis quiseste quis quisemos quiseram'), cpres: f('queira queiras queira queiramos queiram') },
  saber: { pres: f('sei sabes sabe sabemos sabem'), perf: f('soube soubeste soube soubemos souberam'), cpres: f('saiba saibas saiba saibamos saibam') },
  pôr: { pres: f('ponho pões põe pomos põem'), perf: f('pus puseste pôs pusemos puseram'), impf: f('punha punhas punha púnhamos punham'), stem: 'por', part: 'posto', ger: 'pondo', inf: f('pôr pores pôr pormos porem') },
  ler: { pres: f('leio lês lê lemos leem') },
  perder: eu('perco'), ouvir: eu('ouço'), pedir: eu('peço'), dormir: eu('durmo'), sentir: eu('sinto'), preferir: eu('prefiro'),
  vestir: eu('visto'), servir: eu('sirvo'), seguir: eu('sigo'), conseguir: eu('consigo'), mentir: eu('minto'), repetir: eu('repito'),
  divertir: eu('divirto'),
  subir: { pres: f('subo sobes sobe subimos sobem') },
  fugir: { pres: f('fujo foges foge fugimos fogem') },
  descobrir: { ...eu('descubro'), part: 'descoberto' },
  sair: { pres: f('saio sais sai saímos saem') },
  cair: { pres: f('caio cais cai caímos caem') },
  construir: { pres: f('construo constróis constrói construímos constroem') },
  incluir: { pres: f('incluo incluis inclui incluímos incluem') },
  conduzir: { pres: f('conduzo conduzes conduz conduzimos conduzem') },
  traduzir: { pres: f('traduzo traduzes traduz traduzimos traduzem') },
  odiar: { pres: f('odeio odeias odeia odiamos odeiam'), cpres: f('odeie odeies odeie odiemos odeiem') },
  abrir: { part: 'aberto' }, escrever: { part: 'escrito' }, descrever: { part: 'descrito' },
  ganhar: { part: 'ganho' }, pagar: { part: 'pago' }, gastar: { part: 'gasto' },
};
export const isIrregular = (inf) => { const r = IRR[inf]; return !!r && !!(r.pres || r.eu || r.perf || r.impf || r.cpres || r.stem); };

function parts(inf) {
  const stem = inf.slice(0, -2), v = inf === 'pôr' ? 'e' : inf.slice(-2, -1);
  // са-ir, constru-ir: наголошене i після голосної пишеться í
  const hiatus = v === 'i' && /[aeou]$/.test(stem) && !/[gq]u$/.test(stem);
  return { stem, v, hiatus };
}
const soften = (stem) => stem.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c'); // перед e у дієсловах на -ar

function present(inf) {
  const irr = IRR[inf];
  if (irr?.pres) return irr.pres;
  const { stem, v } = parts(inf);
  if (/ear$/.test(inf)) return ['io', 'ias', 'ia', 'amos', 'iam'].map((e) => stem + e);
  let s1 = stem;
  if (v !== 'a') s1 = /gu$/.test(stem) ? stem.slice(0, -1) : stem.replace(/c$/, 'ç').replace(/g$/, 'j');
  const e = v === 'a' ? ['as', 'a', 'amos', 'am'] : v === 'e' ? ['es', 'e', 'emos', 'em'] : ['es', 'e', 'imos', 'em'];
  return [irr?.eu || s1 + 'o', ...e.map((x) => stem + x)];
}
function perfect(inf, region) {
  if (IRR[inf]?.perf) return IRR[inf].perf;
  const { stem, v, hiatus } = parts(inf);
  if (v === 'a') return [soften(stem) + 'ei', stem + 'aste', stem + 'ou', stem + (region === 'br' ? 'amos' : 'ámos'), stem + 'aram'];
  if (v === 'e') return ['i', 'este', 'eu', 'emos', 'eram'].map((e) => stem + e);
  return (hiatus ? ['í', 'íste', 'iu', 'ímos', 'íram'] : ['i', 'iste', 'iu', 'imos', 'iram']).map((e) => stem + e);
}
function subj(inf) {
  const irr = IRR[inf];
  if (irr?.cpres) return irr.cpres;
  const { stem, v } = parts(inf);
  if (v === 'a') {
    if (/ear$/.test(inf)) return ['ie', 'ies', 'ie', 'emos', 'iem'].map((e) => stem + e);
    return ['e', 'es', 'e', 'emos', 'em'].map((e) => soften(stem) + e);
  }
  const s = present(inf)[0].replace(/o$/, '');
  return ['a', 'as', 'a', 'amos', 'am'].map((e) => s + e);
}

export function conj(inf, tense, region = 'pt') {
  inf = inf.replace(/-se$/, '');
  const irr = IRR[inf] || {};
  const { stem, v, hiatus } = parts(inf);
  switch (tense) {
    case 'pres': return present(inf);
    case 'perf': return perfect(inf, region);
    case 'impf':
      if (irr.impf) return irr.impf;
      if (v === 'a') return ['ava', 'avas', 'ava', 'ávamos', 'avam'].map((e) => stem + e);
      return (hiatus ? ['ía', 'ías', 'ía', 'íamos', 'íam'] : ['ia', 'ias', 'ia', 'íamos', 'iam']).map((e) => stem + e);
    case 'fut': return ['ei', 'ás', 'á', 'emos', 'ão'].map((e) => (irr.stem || inf) + e);
    case 'cond': return ['ia', 'ias', 'ia', 'íamos', 'iam'].map((e) => (irr.stem || inf) + e);
    case 'cpres': return subj(inf);
    case 'cimpf': {
      const b = perfect(inf)[4].slice(0, -3); // fizeram → fize
      const map = { a: 'á', i: 'í', í: 'í', o: 'ô', e: irr.perf ? 'é' : 'ê' };
      const nos = b.slice(0, -1) + map[b.at(-1)] + 'ssemos';
      return [b + 'sse', b + 'sses', b + 'sse', nos, b + 'ssem'];
    }
    case 'cfut': {
      const b = perfect(inf)[4].slice(0, -3), p = b.replace(/í$/, 'i');
      return [p + 'r', b + 'res', p + 'r', p + 'rmos', b + 'rem'];
    }
    case 'inf': {
      if (irr.inf) return irr.inf;
      const b = hiatus ? stem + 'ír' : inf;
      return [inf, b + 'es', inf, inf + 'mos', b + 'em'];
    }
    case 'imp': {
      const c = subj(inf);
      return ['—', irr.tu || present(inf)[2], c[2], c[3], c[4]];
    }
  }
  throw new Error('tense? ' + tense);
}
export const gerund = (inf) => IRR[inf]?.ger || inf.slice(0, -1) + 'ndo';
export function participle(inf) {
  if (IRR[inf]?.part) return IRR[inf].part;
  const { stem, v, hiatus } = parts(inf);
  return stem + (v === 'a' ? 'ado' : hiatus ? 'ído' : 'ido');
}
