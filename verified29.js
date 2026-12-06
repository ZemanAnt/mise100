'use strict';
const verified29=(()=>{
 const items=[], source='Autorské parametrické úlohy – nikoli originální CERMAT';
 const add=(id,t,req,q,a,h,why,verify)=>{if(!Number.isFinite(a)||!verify(a))throw Error('Kontrola '+id);items.push({id:'v29-'+id,s:'m',t,req,q,answer:String(a),options:null,hint:h,why,passage:'',level:3,source,verification:'arithmetic',family:id.replace(/-\d+$/,'')})};
 for(let i=1;i<=30;i++){
 let b=1000+200*i,p=5*(1+i%6),r=10+5*(i%4),end=b*(100-p)*(100-r)/10000;
 add('discount-'+i,'frac','M4',`Cena ${b} Kč se sníží o ${p} % a potom o ${r} % z nové ceny. Jaká je konečná cena v Kč?`,end,'Slevy počítej postupně.',`${b} × ${(100-p)/100} × ${(100-r)/100} = ${end} Kč.`,x=>Math.abs(x-(b-b*p/100)-( -(b-b*p/100)*r/100))<1e-8);
 let x=i-15,k=3+i%5,l=i+7,m=k-1,n=x+l;
 add('equation-'+i,'eq','M6',`Vyřeš rovnici ${k}x + ${l} = ${m}x ${n<0?'− '+Math.abs(n):'+ '+n}.`,x,'Odečti členy s x na jedné straně.',`(${k} − ${m})x = ${n<0?'('+n+')':n} − ${l}; x = ${x}.`,v=>k*v+l===m*v+n);
 let a=i+3,c=2*i+5,s=a+c,total=2*a+3*c;
 add('system-'+i,'eq','M7',`Platí x + y = ${s} a 2x + 3y = ${total}. Urči y.`,c,'Odečti dvojnásobek první rovnice.',`y = ${total} − 2 × ${s} = ${c}.`,v=>2*(s-v)+3*v===total);
 let f=i+2,g=i+5;
 add('triangle-'+i,'geo','M10',`Pravoúhlý trojúhelník má odvěsny ${3*f} cm a ${4*f} cm. Urči délku přepony v cm.`,5*f,'Použij Pythagorovu větu.',`c² = ${3*f}² + ${4*f}²; c = ${5*f} cm.`,v=>v*v===(3*f)**2+(4*f)**2);
 let hours=2+i%5,workers=i+3,more=2*workers;
 add('work-'+i,'word','M9',`${workers} pracovníků zvládne práci za ${2*hours} hodin. Za kolik hodin ji zvládne ${more} stejně výkonných pracovníků?`,hours,'Celkový počet člověkohodin zůstává stejný.',`${workers} × ${2*hours} / ${more} = ${hours} hodin.`,v=>v*more===workers*2*hours);
 let mean=i+10,u=mean-3,v=mean+1,w=mean+5;
 add('mean-'+i,'data','M8',`Průměr čtyř čísel je ${mean}. Tři čísla jsou ${u}, ${v}, ${w}. Urči čtvrté číslo.`,mean-3,'Celkový součet je čtyřnásobek průměru.',`4 × ${mean} − ${u} − ${v} − ${w} = ${mean-3}.`,z=>(u+v+w+z)/4===mean);
 }
 const unique=new Set();for(const q of items){if(unique.has(q.id)||!q.why||!q.hint)throw Error('Neplatná úloha');unique.add(q.id)}
 return {items,source};
})();
BANK.push(...verified29.items);
