const WA="5531990957555", MAIL="agape.travelscomercial@gmail.com";
const S=[
 ["Passagens aéreas","Voos nacionais e internacionais com as melhores tarifas e condições."],
 ["Hotelaria","Hotéis e pousadas em todo o Brasil e no exterior, para cada perfil e orçamento."],
 ["Pacotes completos","Aéreo, hospedagem e traslados organizados em um só roteiro."],
 ["Cruzeiros","Roteiros marítimos nacionais e internacionais, com cabine e itinerário à sua escolha."],
 ["Resorts","Hospedagem com estrutura completa para descansar ou viajar em família."],
 ["Aluguel de carros","Carro reservado no destino para você explorar com liberdade."],
 ["Passeios","Tours, ingressos e experiências para aproveitar cada dia da viagem."],
 ["Seguro viagem","Proteção para imprevistos médicos, bagagem e cancelamentos."],
 ["Disney e Universal","Pacotes e ingressos para os parques de Orlando, com planejamento detalhado."]
];
const $=id=>document.getElementById(id);
const opts=S.map(s=>`<option>${s[0]}</option>`).join("");
$("services").innerHTML=S.map(s=>`<article class="svc"><h3>${s[0]}</h3><p>${s[1]}</p><button type="button" data-s="${s[0]}">Pedir orçamento</button></article>`).join("");
$("serv").innerHTML=opts; $("qs").innerHTML=opts;
$("yr").textContent=new Date().getFullYear();

function goQuote(service,dest,ida){
  if(service)$("serv").value=service;
  if(dest)$("dest").value=dest;
  if(ida)$("ida").value=ida;
  $("orcamento").scrollIntoView({behavior:"smooth"});
  setTimeout(()=>$("nome").focus({preventScroll:true}),500);
}
$("services").addEventListener("click",e=>{const b=e.target.closest("button");if(b)goQuote(b.dataset.s)});
$("quick").addEventListener("submit",e=>{e.preventDefault();goQuote($("qs").value,$("qd").value.trim(),$("qi").value)});

const menu=$("menu"),nav=$("nav");
menu.addEventListener("click",()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o)});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}});

const fmt=d=>d?d.split("-").reverse().join("/"):"";
function build(){
  const v=id=>$(id).value.trim();
  const L=[
    "Olá! Gostaria de solicitar um orçamento.","",
    "Nome: "+v("nome"),"WhatsApp: "+v("zap")];
  if(v("mail"))L.push("E-mail: "+v("mail"));
  L.push("Serviço: "+v("serv"));
  if(v("orig"))L.push("Saindo de: "+v("orig"));
  L.push("Destino: "+v("dest"));
  if(v("ida"))L.push("Ida: "+fmt(v("ida")));
  if(v("volta"))L.push("Volta: "+fmt(v("volta")));
  L.push("Adultos: "+v("adu")+" | Crianças: "+v("cri")+" | Bebês: "+v("beb"));
  if(v("orc"))L.push("Orçamento aproximado: "+v("orc"));
  if(v("obs"))L.push("","Observações: "+v("obs"));
  return L.join("\n");
}
function valid(){
  const m=$("msg");m.className="msg";
  for(const id of ["nome","zap","serv","dest"]){
    if(!$(id).value.trim()){m.className="msg err";m.textContent="Preencha os campos obrigatórios (*).";$(id).focus();return false}
  }
  if($("ida").value&&$("volta").value&&$("volta").value<$("ida").value){m.className="msg err";m.textContent="A data de volta precisa ser depois da ida.";$("volta").focus();return false}
  return true;
}
$("sendWa").addEventListener("click",()=>{
  if(!valid())return;
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(build()),"_blank","noopener");
  $("msg").textContent="Abrimos o WhatsApp com seu pedido. É só enviar a mensagem.";
});
$("sendMail").addEventListener("click",()=>{
  if(!valid())return;
  location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Orçamento de viagem: "+$("serv").value)+"&body="+encodeURIComponent(build());
  $("msg").textContent="Abrimos seu e-mail com o pedido pronto para enviar.";
});
