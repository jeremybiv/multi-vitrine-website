// Valeurs reprises du design system de la maquette (src/index.css et tailwind.config.ts, version bleu et orange).
export const css = `
.al{--bg:hsl(0 0% 98%);--fg:hsl(0 0% 20%);--primary:hsl(210 100% 20%);--orange:hsl(28 79% 52%);--accent:hsl(212 72% 59%);--muted:hsl(210 20% 95%);--grey:hsl(0 0% 40%);--line:hsl(210 20% 90%);
 --soft:0 2px 15px -3px rgba(0,0,0,.07),0 10px 20px -2px rgba(0,0,0,.04);--medium:0 4px 25px -5px rgba(0,0,0,.1),0 10px 30px -5px rgba(0,0,0,.04);--xl:0 20px 25px -5px rgb(0 0 0/.1),0 8px 10px -6px rgb(0 0 0/.1);
 --head:Montserrat,system-ui,sans-serif;background:var(--bg);color:var(--fg);font:400 16px/1.5 "Open Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.al *{animation:none!important;transition:none!important}}
:where(.al) *,:where(.al) *:before,:where(.al) *:after{box-sizing:border-box;margin:0;padding:0;border:0 solid var(--line)}
:where(.al) a{color:inherit;text-decoration:none}
:where(.al) button,:where(.al) input,:where(.al) select,:where(.al) textarea{font:inherit;color:inherit;background:none}
:where(.al) button{cursor:pointer}
:where(.al) img,:where(.al) iframe,:where(.al) svg{display:block;max-width:100%}
:where(.al) ul{list-style:none}
.al h1,.al h2,.al h3,.al h4{font-family:var(--head);font-weight:700;letter-spacing:-.025em}
.al .box{max-width:1280px;margin:0 auto}
.al .pad{padding:64px 16px}
.al .muted{background:var(--muted)}.al .white{background:#fff}
.al .head{text-align:center;margin-bottom:48px}
.al .head h2{color:var(--primary);font-size:30px;line-height:36px;margin-bottom:16px}
.al .head p{color:var(--grey);font-size:18px;line-height:28px;max-width:672px;margin:0 auto}
.al .small{font-size:14px;line-height:20px;color:var(--grey);overflow-wrap:anywhere}
.al .card{background:#fff;border-radius:8px;box-shadow:var(--soft)}
.al .lift{transition:all .3s}.al .lift:hover{transform:translateY(-4px);box-shadow:var(--xl)}
.al .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 20px;border-radius:6px;font:600 14px/20px var(--head);white-space:nowrap;transition:all .2s}
.al .btn.orange{background:var(--orange);color:#fff;box-shadow:var(--soft)}
.al .btn.orange:hover{background:hsl(28 79% 52%/.9);box-shadow:var(--medium)}
.al .btn.sm{height:36px;padding:0 16px}
.al .btn.ghost:hover{background:var(--accent);color:#fff}
.al .btn.lg{height:48px;padding:0 32px;font-size:18px;line-height:28px}
.al .btn.outline{border:2px solid #fff;color:#fff}.al .btn.outline:hover{background:rgba(255,255,255,.1)}
.al .btn.full{width:100%}.al .btn:disabled{opacity:.5}
.al :focus-visible{outline:2px solid var(--accent);outline-offset:2px}

.al header.top{position:fixed;top:0;left:0;right:0;z-index:50;transition:all .3s;color:#fff}
.al header.scrolled{background:rgba(255,255,255,.95);backdrop-filter:blur(12px);box-shadow:var(--soft);color:var(--fg)}
.al header .box{position:relative}
.al header nav{display:flex;align-items:center;justify-content:space-between;height:80px;padding:0 16px}
.al .logo{display:flex;align-items:center;gap:8px;min-width:0;font-family:var(--head)}
.al .logo b{font-size:24px;line-height:32px;white-space:nowrap}
.al .logo span{font-size:14px;line-height:20px;opacity:.8}
.al .scrolled .logo b{color:var(--primary)}.al .scrolled .logo span{color:var(--grey);opacity:1}
.al .desk{display:none;align-items:center;gap:32px}
.al .desk .link{font-weight:500;transition:color .2s}.al .desk .link:hover{color:var(--accent)}
.al .burger{padding:8px}
.al .drawer{position:absolute;top:80px;left:0;right:0;background:#fff;color:var(--fg);box-shadow:var(--medium);display:flex;flex-direction:column;gap:16px;padding:16px;animation:alFade .6s ease-out}
.al .drawer a:not(.btn){font-weight:500;padding:8px 0}

.al .hero{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--primary)}
.al .hero .bg{position:absolute;inset:0;background-size:cover;background-position:center}
.al .hero .veil{position:absolute;inset:0;background:linear-gradient(to bottom,hsl(210 100% 20%/.7),hsl(210 100% 20%/.6),hsl(210 100% 20%/.8))}
.al .hero .in{position:relative;z-index:1;text-align:center;color:#fff;padding:80px 16px 0;max-width:928px;width:100%;animation:alUp .6s ease-out both}
.al .hero h1{font-size:36px;line-height:1.25;margin-bottom:24px}
.al .hero p{font-size:18px;line-height:28px;color:rgba(255,255,255,.9);max-width:672px;margin:0 auto 32px}
.al .actions{display:flex;flex-direction:column;gap:16px;justify-content:center}
.al .down{position:absolute;bottom:32px;left:50%;margin-left:-16px;z-index:1;color:rgba(255,255,255,.8);animation:alBounce 1s infinite}

.al .products{display:grid;grid-template-columns:1fr;gap:24px}
.al .product{display:flex;flex-direction:column;text-align:left;overflow:hidden;width:100%}
.al .product .vis{display:block;aspect-ratio:4/3;overflow:hidden;background:linear-gradient(135deg,var(--primary),var(--accent))}
.al .product img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.al .product:hover img{transform:scale(1.1)}
.al .product .tx{display:flex;flex-direction:column;align-items:flex-start;padding:24px}
.al .product .titre{font:700 20px/28px var(--head);letter-spacing:-.025em;color:var(--primary);margin-bottom:8px}
.al .product .desc{font-size:14px;line-height:20px;color:var(--grey);margin-bottom:16px}
.al .product .more{font-size:14px;font-weight:500;color:var(--accent)}
.al .product:hover .more{text-decoration:underline}

.al .modal{position:fixed;inset:0;margin:auto;width:min(672px,100%);max-height:90vh;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:8px;box-shadow:var(--xl);overflow:auto}
.al .modal::backdrop{background:rgba(0,0,0,.8)}
.al .modal .inner{padding:24px}
.al .modal .close{position:absolute;right:16px;top:16px;opacity:.7;padding:2px}
.al .modal h3{color:var(--primary);font-size:24px;line-height:32px;margin-bottom:32px;padding-right:32px}
.al .modal img{width:100%;height:256px;object-fit:cover;border-radius:8px;margin-bottom:24px}
.al .modal p{margin-bottom:24px}
.al .points{margin-bottom:24px}.al .points h4{color:var(--primary);font-weight:600;margin-bottom:12px}
.al .points ul{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.al .points li{display:flex;align-items:center;gap:8px;color:var(--grey)}
.al .points li:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--accent)}

.al .team{display:grid;grid-template-columns:1fr;gap:32px;max-width:1024px;margin:0 auto}
.al .member{text-align:center;padding:32px;background:var(--bg)}
.al .avatar{width:96px;height:96px;margin:0 auto 24px;border-radius:50%;background:linear-gradient(to bottom right,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;color:#fff;font:700 24px var(--head)}
.al .member h3{color:var(--primary);font-size:20px;line-height:28px;margin-bottom:4px}
.al .role{color:var(--accent);font-weight:500;margin-bottom:16px}

.al .contact{display:grid;grid-template-columns:minmax(0,1fr);gap:48px;max-width:1152px;margin:0 auto}
.al .left{display:flex;flex-direction:column;gap:24px;min-width:0}
.al .infos{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.al .info{display:flex;align-items:flex-start;gap:16px;padding:24px;min-width:0}
.al .info>div:last-child{min-width:0}
.al .ico{flex:none;width:48px;height:48px;border-radius:8px;background:hsl(210 100% 20%/.1);color:var(--primary);display:flex;align-items:center;justify-content:center}
.al .info h4{color:var(--primary);font-weight:600;margin-bottom:4px}
.al .map{position:relative;aspect-ratio:16/9;overflow:hidden;background:var(--muted)}
.al .map iframe{position:absolute;inset:0;width:100%;height:100%}
.al .map a{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:all .2s}
.al .map a:hover,.al .map a:focus-visible{opacity:1;background:hsl(210 100% 20%/.1)}
.al .map a span{background:var(--primary);color:#fff;padding:8px 16px;border-radius:6px;font-weight:500}
.al .form{padding:32px;display:flex;flex-direction:column;gap:20px;align-self:start;min-width:0}
.al .form h3{color:var(--primary);font-size:20px;line-height:28px;margin-bottom:4px}
.al .form label{display:flex;flex-direction:column;gap:8px;font-size:14px;font-weight:500;line-height:24px;min-width:0}
.al .form input:not([type=checkbox]),.al .form select,.al .form textarea{width:100%;height:40px;padding:8px 12px;border:1px solid var(--line);border-radius:6px;background:var(--bg);font-size:16px;font-weight:400;line-height:20px}
.al .form textarea{height:auto;min-height:98px;resize:vertical}
.al .form ::placeholder{color:var(--grey)}
.al .two{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.al .form label.consent{flex-direction:row;align-items:flex-start;gap:12px;color:var(--grey);line-height:1.625;font-weight:500}
.al .consent input{appearance:none;flex:none;width:16px;height:16px;margin-top:2px;border:1px solid var(--primary);border-radius:4px;cursor:pointer}
.al .consent input:checked{background:var(--primary) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center/12px no-repeat}
.al .form select{appearance:none;padding-right:36px;background:var(--bg) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") right 12px center/16px no-repeat}
.al .form .trap{position:absolute;left:-9999px}
.al .status{font-size:14px;color:#0B6B33}.al .status:empty{display:none}.al .status.ko{color:#B3261E}

.al footer{background:var(--primary);color:#fff}
.al footer .pad{padding-bottom:32px}
.al footer .cols{display:grid;grid-template-columns:minmax(0,1fr);gap:48px;margin-bottom:48px}
.al .flogo{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:16px;font-family:var(--head)}
.al .flogo b{font-size:24px;line-height:32px}.al .flogo span{font-size:14px;opacity:.8}
.al .about{font-size:14px;line-height:20px;color:rgba(255,255,255,.8);margin-bottom:24px}
.al .social{display:flex;gap:16px}
.al .social a{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;transition:background .2s}
.al .social a:hover{background:var(--accent)}
.al footer h4{font-weight:600;font-size:18px;line-height:28px;margin-bottom:16px}
.al footer ul{display:flex;flex-direction:column;gap:8px;color:rgba(255,255,255,.8)}
.al footer ul a:hover{color:#fff}
.al footer .coord{gap:16px;font-size:14px;line-height:20px}
.al .coord li{display:flex;gap:12px;align-items:flex-start;overflow-wrap:anywhere}
.al .coord svg{flex:none;margin-top:2px;color:var(--accent)}
.al .bar{border-top:1px solid rgba(255,255,255,.2);padding-top:32px;display:flex;flex-direction:column;align-items:center;gap:16px;font-size:14px;color:rgba(255,255,255,.6);text-align:center}
.al .bar div{display:flex;gap:24px;flex-wrap:wrap;justify-content:center}
.al .demo{position:fixed;left:8px;bottom:8px;z-index:60;background:#FEF7E0;color:#6B4300;font-size:11px;line-height:1.4;padding:5px 9px;border-radius:6px;pointer-events:none;max-width:calc(100% - 16px)}

@media (min-width:640px){
 .al .actions{flex-direction:row}
 .al .infos{grid-template-columns:repeat(2,minmax(0,1fr))}
 .al .two{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (min-width:768px){
 .al .pad{padding:96px 32px}.al footer .pad{padding-bottom:32px}
 .al .head h2{font-size:36px;line-height:40px}
 .al .desk{display:flex}.al .burger,.al .drawer{display:none}
 .al header nav{padding:0 24px}
 .al .hero h1{font-size:48px;line-height:1}
 .al .hero p{font-size:20px}
 .al .form input:not([type=checkbox]),.al .form select,.al .form textarea{font-size:14px}
 .al .products,.al footer .cols{grid-template-columns:repeat(2,minmax(0,1fr))}
 .al .team{grid-template-columns:repeat(3,minmax(0,1fr))}
 .al .bar{flex-direction:row;justify-content:space-between}
}
@media (min-width:1024px){
 .al .hero h1{font-size:60px}
 .al .hero p{font-size:24px;line-height:32px}
 .al .products,.al footer .cols{grid-template-columns:repeat(4,minmax(0,1fr))}
 .al .contact{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (min-width:768px) and (max-width:900px){.al .desk{gap:14px}.al .desk .btn.ghost{display:none}.al .logo span{display:none}}
@media (min-width:1312px){.al header nav{padding:0}}
/* Option cinématique (immersif.variante "cinema") */
.al .progres{position:fixed;top:0;left:0;height:3px;width:100%;z-index:70;background:var(--orange);transform-origin:0 50%;transform:scaleX(var(--lu,0))}
.al .hero.cinema .bg{transform:translateY(calc(var(--sc,0)*12%)) scale(calc(1 + var(--sc,0)*.06));animation:alZoom 4s cubic-bezier(.2,.6,.2,1) backwards}
.al .hero.cinema .in{opacity:calc(1 - var(--sc,0)*1.2)}
.al .volets{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.al .volets i{position:absolute;top:0;bottom:0;width:50.5%;background:repeating-linear-gradient(to bottom,hsl(210 100% 17%) 0 26px,hsl(210 100% 11%) 26px 30px,hsl(210 100% 23%) 30px 32px);box-shadow:0 0 40px rgba(0,0,0,.5);animation:alVoletG 1.7s cubic-bezier(.75,0,.2,1) .25s forwards}
.al .volets i:first-child{left:0}
.al .volets i:last-child{right:0;animation-name:alVoletD}
.al .cine{--p:0;background:hsl(210 100% 10%);color:#fff}
.al .cine .plan{position:relative;display:grid;grid-template-columns:minmax(0,1fr);gap:24px;padding:96px 16px;overflow:hidden;isolation:isolate}
.al .cine .ambiance{position:absolute;inset:-40px;z-index:-1;background-size:cover;background-position:center;filter:blur(28px) brightness(.28) saturate(.8)}
.al .cine .cadre{width:100%;max-width:800px;justify-self:center;align-self:center;aspect-ratio:4/3;overflow:hidden;border-radius:8px;box-shadow:0 30px 60px -20px rgba(0,0,0,.7);background:linear-gradient(135deg,var(--primary),var(--accent))}
.al .cine .cadre img{width:100%;height:100%;object-fit:cover}
.al .cine .recit{align-self:center;width:100%;max-width:560px;justify-self:center}
.al .cine .num{display:block;font:700 14px/20px var(--head);color:var(--orange);letter-spacing:.12em;margin-bottom:12px}
.al .cine .num i{font-style:normal;color:rgba(255,255,255,.5)}
.al .cine h2{font-size:34px;line-height:1.1;margin-bottom:16px}
.al .cine .recit p{color:rgba(255,255,255,.88);margin-bottom:20px}
.al .cine ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 16px;margin-bottom:28px}
.al .cine li{display:flex;gap:8px;align-items:baseline;font-size:14px;line-height:20px}
.al .cine li:before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--orange)}
.al .cine.live{height:calc(var(--n)*100vh + 20vh)}
.al .cine.live .scene{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.al .cine.live .plan{position:absolute;inset:0;align-content:center;padding:92px 16px 52px;gap:20px;visibility:hidden;transition:visibility 0s .9s;z-index:0}
.al .cine.live .plan.passe{visibility:visible;z-index:1;transition:none}
.al .cine.live .plan.on{visibility:visible;z-index:2;transition:clip-path .85s cubic-bezier(.75,0,.2,1);clip-path:inset(0 0 0 0)}
.al .cine.live .plan:not(.on):not(.passe){clip-path:inset(100% 0 0 0);transition:clip-path .85s cubic-bezier(.75,0,.2,1),visibility 0s .85s;z-index:3}
.al .cine.live .plan:first-child{clip-path:none}
.al .cine.live .ambiance{background-color:hsl(210 100% 10%)}
.al .cine.live .plan{background:hsl(210 100% 10%)}
.al .cine.live .cadre img{transform:scale(calc(1.01 + clamp(0,var(--p)*var(--n) - var(--i,0),1)*.07))}
.al .cine.live .recit>*{opacity:0;transform:translateY(24px);transition:opacity .5s,transform .5s}
.al .cine.live .plan.on .recit>*{opacity:1;transform:none;transition-delay:.4s}
.al .cine.live .plan.on .recit>:nth-child(3){transition-delay:.48s}
.al .cine.live .plan.on .recit>:nth-child(4){transition-delay:.56s}
.al .cine.live .plan.on .recit>:nth-child(5){transition-delay:.64s}
.al .cine .rail{position:absolute;z-index:4;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:4px}
.al .cine .rail button{width:44px;height:28px;display:flex;align-items:center}
.al .cine .rail button:before{content:"";width:100%;height:3px;border-radius:2px;background:rgba(255,255,255,.3);transition:background .3s}
.al .cine .rail button.on:before{background:var(--orange)}
@media (max-width:1023px){
 .al .cine .rail{bottom:44px}
 .al .cine.live .cadre{max-height:34vh;aspect-ratio:auto;height:34vh}
 .al .cine.live h2{font-size:28px;margin-bottom:10px}
 .al .cine.live .num{margin-bottom:6px}
 .al .cine.live .recit p{font-size:15px;line-height:22px;margin-bottom:14px}
 .al .cine.live ul{margin-bottom:18px}
}
@media (max-height:700px) and (max-width:1023px){
 .al .cine.live ul{display:none}
 .al .cine.live .cadre{height:30vh}
 .al .cine.live .plan{padding-top:84px;gap:14px}
}
@media (min-width:1024px){
 .al .cine .plan{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;padding:96px 48px}
 .al .cine.live .plan{padding:96px 48px 56px;align-content:stretch}
 .al .cine .cadre{order:2;max-height:calc(100svh - 176px);width:min(800px,100%,calc((100svh - 176px)*4/3))}
 .al .cine h2{font-size:52px}
}
@keyframes alVoletG{to{transform:translateX(-101%)}}
@keyframes alVoletD{to{transform:translateX(101%)}}
@keyframes alZoom{from{scale:1.12}to{scale:1}}
@media (prefers-reduced-motion:reduce){.al .volets{display:none}}
@keyframes alUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes alFade{from{opacity:0}to{opacity:1}}
@keyframes alBounce{0%,100%{transform:translateY(-25%);animation-timing-function:cubic-bezier(.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,.2,1)}}
`;
