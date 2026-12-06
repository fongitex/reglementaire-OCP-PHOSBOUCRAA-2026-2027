var U={
"ACX":{n:"ACX – Atelier de maintenance",p:[28,28,0,3,25,0],l:[19,19,0,11,8,0],lr:"57,89 %",pr:"10,71 %",nl:"8 appareils non conformes : réforme ou réparation.",np:"25 appareils non conformes : actions correctives nécessaires."},
"Labo":{n:"Laboratoire",p:[2,2,0,2,0,0],l:null,pr:"100 %",np:"Aucune non-conformité relevée."},
"Liaison":{n:"Liaison (atelier)",p:[10,9,1,4,5,0],l:[74,60,14,23,37,0],lr:"38,33 %",pr:"44,44 %",nl:"51 écarts : 2 pour réforme, 49 pour réparation/localisation.",np:"5 écarts relevés par les contrôleurs."},
"Magasin":{n:"Magasin",p:null,l:[11,11,0,5,6,0],lr:"45,45 %",nl:"Taux de contrôle de 100 %. 6 appareils à suivre en priorité."},
"Osmose":{n:"Unité d’osmose inverse",p:[4,4,0,4,0,0],l:[22,22,0,13,3,6],lr:"81,25 %",pr:"100 %",nl:"Taux calculé sur 16 appareils en service ; 6 appareils hors service à suivre séparément.",np:"Aucune non-conformité relevée."},
"Usine":{n:"Usine de traitement",p:[5,5,0,5,0,0],l:[68,59,11,11,46,0],lr:"18,64 %",pr:"100 %",nl:"57 écarts, dont 11 pour réforme et 35 pour réparation/localisation.",np:"Aucun écart relevé."},
"Wharf":{n:"Wharf",p:[4,2,2,1,3,0],l:[4,4,0,1,3,0],lr:"25,00 %",pr:"50 %",nl:"3 appareils non conformes : suivi et actions correctives.",np:"3 écarts relevés par les contrôleurs."}};
function box(t,a,rate,msg){
 if(!a)return '<div class="card"><b>'+t+'</b><p class="l">Aucun appareil de cette famille recensé dans la présentation.</p></div>';
 var c=a[1],pg=c?a[3]/c*100:0,pr=c?a[4]/c*100:0;
 return '<div class="card big"><b>'+t+'</b><div class="k">'+rate+'</div><div class="l">taux de conformité (sur contrôlés)</div>'+
 '<div class="bar"><i style="width:'+pg+'%;background:var(--green)"></i><i style="width:'+pr+'%;background:var(--red)"></i></div>'+
 '<span class="pill">'+a[0]+' installés</span><span class="pill">'+a[1]+' contrôlés</span><span class="pill g">'+a[3]+' conformes</span><span class="pill r">'+a[4]+' non conformes</span>'+
 (a[2]?'<span class="pill a">'+a[2]+' non contrôlés</span>':'')+(a[5]?'<span class="pill">'+a[5]+' hors service</span>':'')+
 '<p class="l" style="margin:8px 0 0">'+msg+'</p></div>';
}
function show(k){
 var u=U[k];
 document.querySelectorAll('#tabs button').forEach(function(b){b.className=b.dataset.k===k?'on':''});
 document.getElementById('unit').innerHTML='<h3 style="margin:0 0 8px">'+u.n+'</h3><div class="two">'+
 box('Appareils sous pression',u.p,u.pr,u.np||'')+box('Levage et manutention',u.l,u.lr,u.nl||'')+'</div>';
}
var t=document.getElementById('tabs');
Object.keys(U).forEach(function(k){var b=document.createElement('button');b.textContent=k;b.dataset.k=k;b.onclick=function(){show(k)};t.appendChild(b)});
show("Osmose");
function rk(id,rows){document.getElementById(id).innerHTML='<tr><th>Rang</th><th>Unité</th><th>Taux</th><th>Résultat</th></tr>'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td><b>'+r[2]+'</b></td><td>'+r[3]+'</td></tr>'}).join('')}
rk('rl',[[1,'Osmose','81,25 %','13 / 16'],[2,'ACX','57,89 %','11 / 19'],[3,'Magasin','45,45 %','5 / 11'],[4,'Liaison','38,33 %','23 / 60'],[5,'Wharf','25,00 %','1 / 4'],[6,'Usine de traitement','18,64 %','11 / 59']]);
rk('rp',[['1 ex æquo','Usine de traitement','100 %','5 / 5'],['1 ex æquo','Labo','100 %','2 / 2'],['1 ex æquo','Osmose','100 %','4 / 4'],[4,'Wharf','50 %','1 / 2'],[5,'Liaison','44,44 %','4 / 9'],[6,'ACX','10,71 %','3 / 28']]);
