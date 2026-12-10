'use strict';
const samples = [
  ['Grego','Ω'],['Cirílico','Ж'],['Armênio','Ա'],['Hebraico','א'],['Árabe','ب'],['Siríaco','ܐ'],['Thaana','ހ'],['Devanágari','क'],['Bengali','ক'],['Gurmukhi','ਕ'],['Gujarati','ક'],['Odia','କ'],['Tâmil','க'],['Telugu','క'],['Canarês','ಕ'],['Malaiala','ക'],['Sinhala','ක'],['Tailandês','ก'],['Laosiano','ກ'],['Tibetano','ཀ'],['Myanmar','က'],['Georgiano','ა'],['Etíope','ሀ'],['Cherokee','Ꭰ'],['Canadense','ᐁ'],['Ogham','ᚁ'],['Rúnico','ᚠ'],['Khmer','ក'],['Mongol','ᠠ'],['Hiragana','あ'],['Katakana','ア'],['Hangul','가'],['Deseret','𐐰'],['Albanês caucasiano','𐔰'],['Kawi','𑼄'],['Nag Mundari','𞓐'],['Garay','𐵀']
];
const input = document.getElementById('inputText');
const results = document.getElementById('results');
const summary = document.getElementById('summary');
const counter = document.getElementById('counter');
const status = document.getElementById('status');
const sampleGrid = document.getElementById('sampleGrid');
let lastSample = '';
function hex(cp){return 'U+'+cp.toString(16).toUpperCase().padStart(4,'0');}
function isVariation(cp){return (cp>=0xFE00&&cp<=0xFE0F)||(cp>=0xE0100&&cp<=0xE01EF);}
function isCombining(cp){const ch=String.fromCodePoint(cp);try{if(!isCombining.re)isCombining.re=new RegExp('\\p{M}','u');return isCombining.re.test(ch);}catch(e){return (cp>=0x0300&&cp<=0x036F)||(cp>=0x0483&&cp<=0x0489)||(cp>=0x0591&&cp<=0x05BD)||cp===0x05BF||(cp>=0x05C1&&cp<=0x05C2)||(cp>=0x0610&&cp<=0x061A)||(cp>=0x064B&&cp<=0x065F)||(cp>=0x0900&&cp<=0x0903)||(cp>=0x093A&&cp<=0x094F)||(cp>=0x1AB0&&cp<=0x1AFF)||(cp>=0x1DC0&&cp<=0x1DFF)||(cp>=0x20D0&&cp<=0x20FF)||(cp>=0xFE20&&cp<=0xFE2F);}}
function invisibleLabel(cp){if(cp===0x200D)return 'Juntor de largura zero (ZWJ)';if(cp===0x200C)return 'Não juntor de largura zero (ZWNJ)';if(isVariation(cp))return 'Seletor de variação';if(cp===0x0020)return 'Espaço';if(cp===0x00AD)return 'Hífen condicional';if(cp===0x00A0)return 'Espaço não separável';if(cp===0x000A)return 'Quebra de linha';if(cp===0x000D)return 'Retorno de carro';if(cp===0x0009)return 'Tabulação';if(cp<0x20||(cp>=0x7F&&cp<=0x9F))return 'Caractere de controle';if(cp===0x061C||cp===0x180E||cp===0xFEFF||(cp>=0x200B&&cp<=0x200F)||(cp>=0x202A&&cp<=0x202E)||(cp>=0x2060&&cp<=0x206F)||(cp>=0xFFF9&&cp<=0xFFFB)||cp===0xE0001||(cp>=0xE0020&&cp<=0xE007F))return 'Caractere de formatação/invisível';return '';}
function graphemeCount(text){if(!text)return {count:0,accurate:true};try{if(typeof Intl!=='undefined'&&Intl.Segmenter){return {count:Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text)).length,accurate:true};}}catch(e){}return {count:Array.from(text).length,accurate:false};}
function node(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
function render(){const text=input.value;const chars=Array.from(text);const graphemes=graphemeCount(text);counter.textContent=chars.length+' '+(chars.length===1?'codepoint':'codepoints');summary.replaceChildren();const p1=node('span','pill',chars.length+' '+(chars.length===1?'codepoint':'codepoints'));const p2=node('span','pill',graphemes.count+' '+(graphemes.accurate?'grafema(s) estimado(s)':'segmentos aproximados'));summary.append(p1,p2);
  if(!chars.length){results.replaceChildren(node('div','result-empty','Texto vazio. Digite algo ou escolha uma amostra.'));return;}
  const list=node('div','cp-list');chars.forEach((char,index)=>{const cp=char.codePointAt(0);const label=invisibleLabel(cp);const row=node('article','cp');row.setAttribute('aria-label','Ponto de código '+(index+1)+': '+hex(cp));const code=node('div','cp-code',hex(cp));const glyph=node('div','cp-glyph');glyph.setAttribute('aria-hidden','true');let desc;
    if(label){glyph.textContent='◌';desc=label;}
    else if(isCombining(cp)){glyph.append(node('span','comb','◌'+char));desc='Marca combinante (exibição aproximada sobre ◌)';}
    else {glyph.textContent=char;desc='Caractere visível';}
    const meta=node('div','cp-meta');meta.append(node('div','cp-desc','Ponto '+(index+1)+' · '+desc),node('div','cp-name','Nome Unicode: indisponível nesta versão'));row.append(code,glyph,meta);list.append(row);
  });results.replaceChildren(list);
}
