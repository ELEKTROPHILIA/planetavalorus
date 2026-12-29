const $=id=>document.getElementById(id);
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const safe=u=>typeof u==="string"&&u.startsWith("https://");
const db=window.supabase&&SB_URL.startsWith("https://")?window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,storageKey:"publico"}}):null;
const listar=async t=>(await db.from("contenido").select("*").eq("tipo",t).order("created_at")).data||[];
function foto(x){const i=el("img");i.src=x.imagen;i.alt=x.titulo;i.loading="lazy";return i}
function tarjeta(x){
  const k=el("article",null,x.imagen?"c":"c sin"),d=el("div");
  if(x.imagen){const a=el("a");a.href=x.imagen;a.target="_blank";a.append(foto(x));k.append(a)}
  d.append(el("h3",x.titulo));if(x.fecha)d.append(el("b",x.fecha));if(x.detalle)d.append(el("p",x.detalle));
  if(safe(x.enlace)){const b=el("a",x.boton||"Contactar","btn");b.href=x.enlace;b.target="_blank";b.rel="noopener";d.append(b)}
  k.append(d);return k;
}
