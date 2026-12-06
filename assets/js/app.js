(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.createElement("div");bar.className="pbar";document.body.appendChild(bar);
  var bands=$$(".band img");
  function onScroll(){
    var h=document.documentElement,y=h.scrollTop;
    bar.style.width=(y/(h.scrollHeight-h.clientHeight)*100)+"%";
    if(!reduce) bands.forEach(function(im){
      var r=im.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) return;
      var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      im.style.transform="translate3d(0,"+(p*30).toFixed(1)+"px,0)";
    });
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  if("IntersectionObserver" in window&&!reduce){
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ob.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.05});
    $$(".r").forEach(function(el){ob.observe(el)});
  } else $$(".r").forEach(function(el){el.classList.add("in")});

  // диагностика: симптом -> работы
  var D={
    "stuk":{"t":"Стук и удары на неровностях","p":"Начинаем с ходовой: смотрим амортизаторы, сайлентблоки, крепления. Стук чаще всего даёт изношенный амортизатор или разбитый шарнир.",
      "w":["Диагностика подвески","Замена амортизаторов","Ремонт подвески"]},
    "rul":{"t":"Уводит руль, люфт в рулевом","p":"Проверяем рулевую рейку, тяги и шкворни. Люфт в рулевом — это не только дискомфорт, с ним грузовик опасно ведёт.",
      "w":["Ремонт рулевых реек","Проверка и замена шкворней","Осмотр тяг"]},
    "tormoz":{"t":"Скрип и слабое торможение","p":"Смотрим колодки и тормозные механизмы. Изношенные колодки меняем — на грузовике это вопрос безопасности, а не комфорта.",
      "w":["Замена тормозных колодок","Осмотр тормозной системы"]},
    "ressor":{"t":"Просела или лопнула рессора","p":"Рессоры держат вес. Если лист лопнул или просел, меняем рессору — иначе нагрузка уходит на раму и остальную подвеску.",
      "w":["Замена рессор","Осмотр креплений и стремянок"]},
    "shkvoren":{"t":"Стук в повороте, люфт колеса","p":"Классический признак износа шкворней. Проверяем и меняем — с люфтом в шкворне колесо гуляет на ходу.",
      "w":["Замена шкворней","Проверка поворотного кулака"]},
    "rama":{"t":"Трещина рамы или кронштейна","p":"Это к сварочным работам: зачищаем, разделываем и провариваем. Смотрим, не пошла ли трещина дальше по раме.",
      "w":["Сварочные работы","Зачистка и подготовка металла"]}
  };
  var btns=$$("[data-sym]"),out=$("#diagOut");
  function setSym(k){
    var d=D[k]; if(!d||!out) return;
    out.innerHTML='<h3>'+d.t+'</h3><p>'+d.p+'</p><div class="mono" style="color:var(--dim);margin-bottom:10px">Что делаем</div><ul>'+d.w.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>';
    btns.forEach(function(b){b.classList.toggle("on",b.getAttribute("data-sym")===k)});
  }
  btns.forEach(function(b){b.addEventListener("click",function(){setSym(b.getAttribute("data-sym"))})});
  if(btns.length) setSym(btns[0].getAttribute("data-sym"));

  var bg=$(".burger"),nv=$(".nav");
  if(bg&&nv) bg.addEventListener("click",function(){nv.classList.toggle("open")});

  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.elements[n];return el&&el.value?el.value.trim():""};
      var txt=["Заявка с сайта АлвисГруз:","Имя: "+(g("name")||"—"),"Телефон: "+(g("phone")||"—"),
        "Машина: "+(g("auto")||"—"),"Работа: "+(g("work")||"—"),"Симптом: "+(g("sym")||"—"),
        "Нужен выезд: "+(g("trip")||"—"),"Комментарий: "+(g("note")||"—")].join("\n");
      window.open(f.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank","noopener");
    });
  });
})();
