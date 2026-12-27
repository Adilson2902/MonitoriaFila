// Núcleo independente para uso local no navegador ou Node.js.
"use strict";
const laboratorio = (() => {
  const spec = {
    "id": "atendimento",
    "example": "Ana;0;12\nJoão;1;9\nBia;2;5\nCaio;4;7\nNina;5;11\nLuca;6;3\nLia;13;4",
    "params": [
      [
        "desk",
        "Guichês",
        2,
        1,
        30,
        1
      ],
      [
        "cap",
        "Lugares de espera",
        3,
        0,
        500,
        1
      ],
      [
        "goal",
        "Meta em minutos",
        5,
        0,
        1440,
        1
      ],
      [
        "close",
        "Fechamento (min)",
        60,
        1,
        100000,
        1
      ]
    ],
    "measure": 4,
    "max": 200000
  };
  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const sum = list => list.reduce((n,x) => n+x, 0);
  const mean = list => list.length ? sum(list) / list.length : 0;
  const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function number(x, min=-1e9, max=1e9, integer=false) {
    const text=String(x).trim().replace(",",".");
    const n=Number(text);
    check(/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && n>=min && n<=max && (!integer || Number.isInteger(n)),
      "Informe "+(integer?"um inteiro":"um número")+" de "+min+" a "+max+".");
    return n;
  }
  function lines(input, limit=500) {
    const rows=input.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    check(rows.length && rows.length<=limit, "Informe de 1 a "+limit+" linhas não vazias.");
    return rows;
  }
  function fields(line,n,i) {
    const parts=line.split(";").map(x=>x.trim());
    check(parts.length===n && parts.every(Boolean),"Confira os "+n+" campos da linha "+(i+1)+".");
    return parts;
  }
  const pct = (n,d)=>d ? round(n*100/d) : 0;
  const quantile = (list,q)=>list.length ? [...list].sort((a,b)=>a-b)[Math.max(0,Math.ceil(list.length*q)-1)] : 0;

  function compute(input, p) {
    const arrivals=lines(input).map((line,i)=>{
      const [name,t,s]=fields(line,3,i);
      return [name,number(t,0,100000,true),number(s,1,1440,true)];
    }).sort((a,b)=>a[1]-b[1]);
    const free=Array(p.desk).fill(0), waits=[];
    let waiting=[], peak=0, work=0, late=0;
    const rows=arrivals.map(([name,t,s])=>{
      waiting=waiting.filter(start=>start>t);
      const first=Math.min(...free), desk=free.indexOf(first);
      const start=Math.max(t,first), wait=start-t;
      if(t>=p.close || (wait>0 && waiting.length>=p.cap))
        return [name,t,"—","—","—","—",waiting.length,t>=p.close?"Fechado":"Lotado"];
      if(wait) waiting.push(start);
      peak=Math.max(peak,waiting.length);
      free[desk]=start+s;
      waits.push(wait); work+=s;
      if(wait>p.goal) late++;
      return [name,t,desk+1,start,wait,start+s,waiting.length,wait>p.goal?"Atraso":"Na meta"];
    });
    const last=Math.max(...free);
    return {metrics:{"Espera média":round(mean(waits)),"P90 (min)":quantile(waits,.9),"Pico na fila":peak,
      "Recusados":rows.length-waits.length,"Uso (%)":pct(work,last*p.desk),"Hora extra (min)":Math.max(0,last-p.close)},
      cols:["Pessoa","Chegada","Guichê","Início","Espera","Término","Na fila","Estado"],rows,
      note:waits.length+" atendimentos. "+late+" acima da meta de "+p.goal+" minutos. Último término no minuto "+last+"."};
  }

  function run(input=spec.example, options={}) {
    check(typeof input==="string" && input.trim().length>0 && input.length<=spec.max,
      "Informe dados de entrada dentro do limite indicado.");
    const p={};
    for (const [key,label,value,lo,hi,step] of spec.params) {
      const raw=options[key] ?? value;
      if (Array.isArray(lo)) {
        check(lo.includes(raw),"Escolha uma opção para "+label+".");
        p[key]=raw;
      } else if (typeof value==="number") {
        p[key]=number(raw,lo,hi,step===1);
      } else {
        p[key]=String(raw).trim();
        check(p[key].length<=100,"Reduza o campo "+label+".");
      }
    }
    const output=compute(input.trim(),p);
    check(output.rows.length && output.rows.length<=5000,"A análise deve produzir de 1 a 5000 linhas.");
    check(output.rows.every(row=>row.length===output.cols.length),"A tabela tem dimensões inconsistentes.");
    check([...Object.values(output.metrics), ...output.rows.flat()].every(v=>typeof v!=="number" || Number.isFinite(v)),
      "Os valores ultrapassaram a precisão disponível.");
    return output;
  }
  function csv(cols,rows) {
    const cell=v=>{
      let s=String(v);
      if(typeof v==="string" && /^[\s\uFEFF]*[=+@-]/u.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    return "\uFEFF"+[cols,...rows].map(row=>row.map(cell).join(";")).join("\r\n");
  }
  function select(rows,term="",column=-1,direction=1) {
    const wanted=fold(term.trim());
    const filtered=rows.filter(row=>row.some(value=>fold(value).includes(wanted)));
    if(column>=0) filtered.sort((a,b)=>direction * (typeof a[column]==="number" && typeof b[column]==="number"
      ? a[column]-b[column] : String(a[column]).localeCompare(String(b[column]),"pt-BR",{numeric:true})));
    return filtered;
  }
  return {spec,run,csv,select};
})();
if (typeof module !== "undefined") module.exports=laboratorio;
