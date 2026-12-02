:root{
  --bg:#03040c;
  --navy:#0a1030;
  --blue:#2b3fd6;
  --blue-glow:#3b4fe0;
  --text:#f4f6ff;
  --muted:#c9cdea;
  --gold-1:#f3d9a8;
  --gold-2:#c98f5a;
  --radius:28px;
  --max:1080px;
}
*,*::before,*::after{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{
  font-family:'Inter',system-ui,sans-serif;
  color:var(--text);
  background:var(--bg);
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
img{display:block;max-width:100%}
:focus-visible{outline:2px solid var(--gold-1);outline-offset:3px}

/* ---------- espaços para imagens ---------- */
.slot{position:relative;overflow:hidden}
.slot img{width:100%;height:100%;object-fit:cover}
/* quando a imagem não existe, mostra o aviso de onde anexar */
.slot.is-empty{background:rgba(255,255,255,.06);border:1.5px dashed rgba(255,255,255,.35)}
.slot.is-empty img{display:none}
.slot.is-empty::after{
  content:"anexe: " attr(data-label);
  position:absolute;inset:0;display:grid;place-items:center;text-align:center;
  padding:12px;font-size:.8rem;color:var(--muted);
}
.slot--logo img{object-fit:contain}

/* ---------- capa ---------- */
.hero{
  position:relative;margin:clamp(8px,2vw,24px);
  border-radius:var(--radius);overflow:hidden;
  min-height:min(78vh,640px);
  display:grid;place-items:center;
  background:radial-gradient(circle at 50% 30%,#1b2a66,#070a1f 70%);
  isolation:isolate;
}
.hero__bg{position:absolute;inset:0;z-index:-1;border-radius:inherit}
.hero__bg.is-empty{border:0;background:none}
.hero__bg.is-empty::after{content:"anexe: " attr(data-label);inset:auto 0 12px;display:block;opacity:.5;place-items:unset}
.hero__content{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;padding:40px 20px;gap:10px}
.hero__logo{width:clamp(110px,16vw,170px);height:48px}

.title{font-family:'Jost',sans-serif;line-height:.92;display:flex;flex-direction:column;align-items:center}
.title__top{
  font-weight:500;font-size:clamp(3.6rem,13vw,8.5rem);letter-spacing:.04em;color:#fff;
}
.title__bottom{
  font-weight:300;font-size:clamp(3.2rem,12.2vw,8rem);letter-spacing:.02em;
  background:linear-gradient(180deg,var(--gold-1),var(--gold-2));
  -webkit-background-clip:text;background-clip:text;color:transparent;
  /* entrada única da capa */
  animation:rise 1.2s .2s both cubic-bezier(.2,.7,.2,1);
}
.date{letter-spacing:.28em;font-size:clamp(.8rem,2vw,1rem);margin-top:14px}
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}

/* ---------- página ---------- */
.page{
  background:
    radial-gradient(60% 420px at 0% 22%,rgba(59,79,224,.55),transparent 70%),
    linear-gradient(180deg,var(--bg) 0%,var(--bg) 55%,var(--navy) 80%,var(--blue) 140%);
  padding:56px 20px 0;
  display:flex;flex-direction:column;align-items:center;
}
.pill{
  display:block;width:min(100%,var(--max));text-align:center;text-decoration:none;color:var(--text);
  border:1.5px solid rgba(255,255,255,.4);border-radius:999px;
  padding:16px 24px;font-weight:700;font-size:clamp(1rem,2.6vw,1.35rem);letter-spacing:.02em;
  background:rgba(255,255,255,.04);transition:background .25s,border-color .25s;
}
.pill:hover{background:rgba(255,255,255,.1);border-color:#fff}

.about{
  width:min(100%,var(--max));margin-top:72px;
  display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(28px,6vw,72px);align-items:center;
}
.about__photo{aspect-ratio:4/5;perspective:1200px}
/* imagem de página: giro 360° em 3D */
.flip{
  position:relative;width:100%;height:100%;transform-style:preserve-3d;
  animation:turn360 9s infinite;
}
.flip__face{
  position:absolute;inset:0;border-radius:var(--radius);
  backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:0 24px 60px -20px rgba(59,79,224,.55);
}
.flip__face--back{transform:rotateY(180deg)}
/* gira 360° suave (3s) e descansa de frente (6s); altere o 9s para ajustar o ciclo */
@keyframes turn360{
  0%{transform:rotateY(0deg);animation-timing-function:cubic-bezier(.45,.05,.2,1)}
  33%{transform:rotateY(360deg)}
  100%{transform:rotateY(360deg)}
}
.about__logo{width:min(100%,420px);height:56px;margin-bottom:22px}
.about__text p{color:var(--text);font-size:.95rem;max-width:46ch}
.about__text p + p{margin-top:1.1em}

/* ---------- carrossel (gira sozinho) ---------- */
.carousel{width:100%;margin-top:96px;overflow:hidden;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);
  mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.carousel__track{
  --card:clamp(150px,22vw,250px);
  display:flex;align-items:center;gap:clamp(12px,2vw,24px);
  width:max-content;padding:40px 0;will-change:transform;
}
.card{
  flex:0 0 var(--card);aspect-ratio:3/4;border-radius:var(--radius);
  transform:scale(.8);opacity:.7; /* o JS ajusta conforme a distância do centro */
}

/* ---------- chamada final ---------- */
.cta{display:flex;flex-direction:column;align-items:center;gap:10px;padding:96px 20px 120px;text-align:center}
.cta__text{font-size:clamp(.95rem,2.4vw,1.1rem);letter-spacing:.08em;color:var(--text)}
.cta__text--strong{font-weight:700;font-size:clamp(1.3rem,4vw,2rem);letter-spacing:.04em}

/* ---------- mobile ---------- */
@media (max-width:760px){
  .about{grid-template-columns:1fr;margin-top:48px}
  .about__photo{max-width:340px;margin-inline:auto;width:100%}
  .about__text{display:flex;flex-direction:column;align-items:flex-start}
  .carousel{margin-top:64px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .title__bottom,.flip{animation:none}
}
