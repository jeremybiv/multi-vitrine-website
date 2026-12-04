// Styles du template immersif : une structure commune, trois directions artistiques (.v-panorama, .v-cadre, .v-crepuscule).
export const css = `
.sv{--body:"Manrope Variable","Segoe UI",Arial,sans-serif;font-family:var(--body);line-height:1.6;background:var(--pg);color:var(--ink)}
.sv *{box-sizing:border-box}
.sv h1,.sv h2,.sv h3{font-family:var(--heading);margin:0;font-weight:var(--hw)}
.sv a{color:inherit}
.sv .wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.sv .demo{position:sticky;top:0;z-index:30;background:#FBD95B;color:#17150c;text-align:center;padding:5px 12px;font-size:12px}
.sv .demo b{margin-right:10px}

.v-panorama{--pg:#F5F4EF;--ink:#141517;--card:#fff;--btn:#141517;--btnink:#fff;--heading:"Archivo Variable","Arial Black",sans-serif;--hw:800;--sky:linear-gradient(180deg,#6f93bd,#c9d9e6 62%,#e9e7d8);--far:#58708a;--near:#1f3324;--veil:linear-gradient(180deg,rgba(10,20,30,.28),rgba(10,20,30,.05) 45%,rgba(8,16,8,.62))}
.v-cadre{--pg:#E4E8E8;--ink:#1d1c1a;--card:#fff;--btn:#171614;--btnink:#fff;--heading:"Instrument Serif",Georgia,serif;--hw:400;--sky:linear-gradient(180deg,#b9d0ea,#dbe6f1 50%,#8c6f60);--far:#8ea6c6;--near:#4a3328;--veil:linear-gradient(180deg,rgba(40,25,18,.08),rgba(40,25,18,.42) 55%,rgba(30,20,15,.35))}
.v-crepuscule{--pg:#0F1930;--ink:#F3EEE4;--card:#17233f;--btn:#E9B568;--btnink:#1a1306;--heading:"Bodoni Moda Variable",Didot,Georgia,serif;--hw:400;--sky:linear-gradient(180deg,#162b55,#35548a 55%,#8f86ac);--far:#c3cbe3;--near:#121b33;--veil:linear-gradient(180deg,rgba(9,18,40,.42),rgba(9,18,40,.12) 45%,rgba(9,16,34,.82))}

.sv .hero{position:relative;height:calc(100svh - 29px);min-height:620px;color:#fff;overflow:hidden;display:flex;flex-direction:column;isolation:isolate}
.v-cadre .hero{margin:14px 20px 20px;border-radius:28px;height:calc(100svh - 63px)}
.sv .stage{position:absolute;inset:0;z-index:-1;overflow:hidden;--mx:0;--my:0;--sc:0;perspective:900px}
.sv .layer{position:absolute;inset:-4%;width:108%;height:108%;will-change:transform}
.sv .sky{background:var(--sky)}
.sv .far{fill:var(--far);transform:translate3d(calc(var(--mx)*-10px),calc(var(--sc)*60px + var(--my)*-6px),0)}
.sv .near{fill:var(--near);transform:translate3d(calc(var(--mx)*-24px),calc(var(--sc)*30px + var(--my)*-12px),0)}
.sv .media{background-size:cover;background-position:center;object-fit:cover;translate:calc(var(--mx)*-16px) calc(var(--sc)*90px + var(--my)*-10px)}
.sv .kenburns{animation:kb 18s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1)}to{transform:scale(1.09) translate(-1%,-1%)}}
.sv .mist{background:radial-gradient(38% 14% at 25% 68%,rgba(255,255,255,.34),transparent 70%),radial-gradient(42% 12% at 76% 62%,rgba(255,255,255,.26),transparent 70%);filter:blur(14px);animation:mist 11s ease-in-out infinite alternate}
.sv .m2{animation-duration:17s;animation-direction:alternate-reverse;opacity:.7}
.v-cadre .mist{opacity:1}.v-crepuscule .mist{opacity:.25}
@keyframes mist{from{transform:translateX(-4%)}to{transform:translateX(4%) translateY(-2%)}}
.sv .snow{background-image:radial-gradient(1.5px 1.5px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 130px 90px,#fff,transparent),radial-gradient(2px 2px at 220px 170px,rgba(255,255,255,.8),transparent);background-size:260px 220px;opacity:.5;animation:snow 14s linear infinite}
@keyframes snow{from{background-position:0 0,0 0,0 0}to{background-position:40px 440px,-30px 220px,20px 220px}}
.sv .veil{background:var(--veil)}
.sv .illus{position:absolute;right:16px;bottom:8px;z-index:3;font-size:10px;opacity:.85;color:#fff;text-shadow:0 1px 4px #000}
.sv .relief{perspective:600px;overflow:hidden;translate:calc(var(--mx)*-18px) calc(var(--sc)*70px)}
.sv .halo{position:absolute;left:50%;top:18%;width:70vmax;height:70vmax;translate:-50% 0;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--accent,#E9B568) 75%,transparent),transparent 62%);animation:halo 9s ease-in-out infinite alternate}
@keyframes halo{from{transform:scale(.85);opacity:.55}to{transform:scale(1.1) translateY(-4%);opacity:.95}}
.sv .sol{position:absolute;left:-50%;right:-50%;bottom:-10%;height:55%;transform:rotateX(68deg);transform-origin:50% 100%;background-image:linear-gradient(color-mix(in srgb,var(--accent,#E9B568) 55%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--accent,#E9B568) 55%,transparent) 1px,transparent 1px);background-size:80px 80px;-webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%);animation:sol 6s linear infinite}
@keyframes sol{to{background-position:0 80px,0 0}}

.sv .nav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:22px 40px}
.v-cadre .nav{padding:18px 22px}
.sv .brand{text-decoration:none;line-height:1.15;justify-self:start}
.sv .brand b{font-family:var(--heading);font-size:22px;font-weight:var(--hw)}
.sv .brand small{font-size:11px;opacity:.8}
.v-panorama .brand{grid-column:1;grid-row:1;display:flex;gap:10px;align-items:baseline}
.v-panorama .brand b{text-transform:uppercase;font-stretch:120%}
.v-cadre .brand,.v-crepuscule .brand{grid-column:2;grid-row:1;text-align:center;justify-self:center}
.v-cadre .brand b{font-size:28px}.v-cadre .brand small{display:none}
.v-crepuscule .brand small{display:block;letter-spacing:.28em;text-transform:uppercase;font-size:10px}
.sv .links{display:flex;gap:26px;font-size:13px;grid-row:1;justify-self:start}
.sv .links a{text-decoration:none;opacity:.92}.sv .links a:hover{opacity:1;text-decoration:underline;text-underline-offset:5px}
.v-panorama .links{grid-column:2}
.v-cadre .links,.v-crepuscule .links{grid-column:1}
.v-cadre .links{background:rgba(255,255,255,.82);color:#1d1c1a;border-radius:999px;padding:9px 20px}
.sv .acts{grid-column:3;grid-row:1;justify-self:end;display:flex;gap:10px;align-items:center}
.sv .acts a{text-decoration:none;font-size:13px;font-weight:600;padding:9px 18px;border-radius:999px;white-space:nowrap}
.v-panorama .acts,.v-cadre .acts{background:rgba(255,255,255,.18);backdrop-filter:blur(10px);border-radius:999px;padding:4px;gap:2px}
.v-panorama .acts .cta,.v-cadre .acts .cta{background:#fff;color:#141517}
.v-crepuscule .acts .tel{background:rgba(8,14,32,.65)}
.v-crepuscule .acts .cta{background:var(--btn);color:var(--btnink)}
.sv .burger{display:none;grid-column:3;grid-row:1;justify-self:end}

.sv .lead{flex:1;display:flex;flex-direction:column;padding:0 40px}
.sv .lead h1{text-wrap:balance;text-shadow:0 2px 30px rgba(0,0,0,.22)}
.v-panorama .lead h1{font-size:clamp(46px,8.6vw,122px);line-height:.92;letter-spacing:-.025em;font-stretch:118%;max-width:9.5em;margin-top:6px}
.v-crepuscule .lead h1{font-size:clamp(44px,7.4vw,104px);line-height:.98;letter-spacing:-.015em;max-width:9.5em;margin-top:22px}
.v-cadre .lead{align-items:center;justify-content:center;text-align:center;padding-bottom:30px}
.v-cadre .lead h1{font-size:clamp(50px,8.4vw,116px);line-height:.95;max-width:7.6em}
.sv .breath{display:none}
.v-cadre .breath{display:flex;align-items:center;gap:10px;font-size:12px;margin-bottom:22px}
.sv .breath i{width:12px;height:12px;border-radius:50%;background:#fff;animation:breath 5s ease-in-out infinite}
@keyframes breath{50%{box-shadow:0 0 0 9px rgba(255,255,255,.22)}}
.sv .under{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;margin-top:auto;padding-bottom:26px}
.v-cadre .under{margin-top:14px;padding:0;justify-content:center;flex-direction:column;align-items:center}
.sv .chapo{max-width:400px;margin:0;font-size:15px;line-height:1.55;text-shadow:0 1px 12px rgba(0,0,0,.45)}
.v-cadre .chapo{max-width:480px}
.v-crepuscule .under{justify-content:flex-end}
.v-crepuscule .note{background:rgba(10,18,40,.5);backdrop-filter:blur(8px);border-radius:18px;padding:20px 22px;max-width:360px}
.sv .note .adr{display:none}
.v-crepuscule .note .adr{display:block;font-size:11px;opacity:.75;margin-top:14px}
.sv .stats{display:flex;gap:44px;margin:0}
.sv .stats div{max-width:130px}
.sv .stats dt{font-family:var(--heading);font-weight:var(--hw);font-size:38px;line-height:1.1;white-space:nowrap}
.sv .stats dd{margin:4px 0 0;font-size:11px;opacity:.82;line-height:1.35}
.v-cadre .stats{justify-content:center;text-align:center;margin-top:6px}.v-cadre .stats dt{font-size:30px}

.sv .bar{display:flex;align-items:stretch;margin:0 40px 30px;padding:6px;background:rgba(255,255,255,.97);color:#141517;border-radius:18px;position:relative;z-index:2}
.v-cadre .bar{align-self:center;width:min(660px,calc(100% - 32px));margin:0 0 24px;border-radius:999px;background:rgba(255,255,255,.72);backdrop-filter:blur(14px)}
.v-crepuscule .bar{align-self:center;width:min(760px,calc(100% - 32px));border-radius:999px;background:rgba(10,18,40,.78);color:#fff;backdrop-filter:blur(12px)}
.sv .bar label{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:6px 18px;font-size:10px;opacity:.9;border-right:1px solid rgba(128,128,140,.25)}
.sv .bar label.wide{flex:1.4}
.sv .bar label:last-of-type{border-right:0}
.sv .bar input,.sv .bar select{border:0;background:transparent;color:inherit;font:600 13px var(--body);padding:0;width:100%;min-width:0;text-overflow:ellipsis}
.v-crepuscule .bar select option{color:#141517}
.v-crepuscule .bar input[type=date]{color-scheme:dark}
.sv .bar button,.sv .btn{border:0;cursor:pointer;font:700 13px var(--body);padding:16px 28px;border-radius:12px;background:var(--btn);color:var(--btnink);text-decoration:none;white-space:nowrap;transition:transform .2s,filter .2s}
.v-cadre .bar button,.v-cadre .btn,.v-crepuscule .bar button,.v-crepuscule .btn{border-radius:999px}
.sv .bar button:hover,.sv .btn:hover{transform:translateY(-1px);filter:brightness(1.12)}
.sv .timecode{position:absolute;right:36px;bottom:12px;font-size:10px;opacity:.8;display:flex;align-items:center;gap:10px}
.sv .timecode i{display:block;width:100px;height:2px;background:rgba(255,255,255,.25)}
.sv .timecode b{display:block;height:100%;background:var(--accent)}

.sv section.sec{padding:110px 0}
.sv section.alt{background:color-mix(in srgb,var(--ink) 4%,var(--pg))}
.sv .head{margin-bottom:54px;max-width:760px}
.v-cadre .head{margin-inline:auto;text-align:center}
.sv .head h2{font-size:clamp(34px,5vw,64px);line-height:1.02;margin-bottom:16px;text-wrap:balance}
.v-panorama .head h2{font-stretch:115%;letter-spacing:-.02em}
.sv .head p{font-size:17px;opacity:.72;margin:0}
.sv .story{display:grid;grid-template-columns:1.1fr .9fr;gap:64px}
.sv .screen{position:sticky;top:110px;height:min(68vh,620px);border-radius:28px;overflow:hidden;background:#222}
.sv .shot{position:absolute;inset:0;opacity:0;transition:opacity .7s;background:linear-gradient(145deg,var(--primary),color-mix(in srgb,var(--accent) 70%,#111));color:#fff}
.sv .shot.on{opacity:1}
.sv .shot span{position:absolute;left:30px;bottom:14px;font:var(--hw) 150px/1 var(--heading);opacity:.35}
.sv .shot i{position:absolute;inset:0;background-size:cover;background-position:center;transform:scale(1.12);transition:transform 4s ease-out}
.sv .shot.on i{transform:scale(1)}
.sv .story ol{list-style:none;margin:0;padding:0}
.sv .story li{min-height:52vh;display:flex;flex-direction:column;justify-content:center;opacity:.32;transition:opacity .4s}
.sv .story li.on{opacity:1}
.sv .story h3{font-size:clamp(26px,3vw,40px);line-height:1.1;margin-bottom:14px}
.sv .story p{margin:0;font-size:17px;opacity:.8}
.sv .prods{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:22px}
.sv .prod{position:relative;min-height:380px;border-radius:24px;overflow:hidden;display:flex;align-items:flex-end;color:#fff;background:linear-gradient(155deg,var(--primary),color-mix(in srgb,var(--accent) 60%,#111))}
.sv .prod img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s}
.sv .prod:hover img{transform:scale(1.07)}
.sv .prod div{position:relative;width:100%;padding:70px 24px 24px;background:linear-gradient(transparent,rgba(8,10,16,.86))}
.sv .prod h3{font-size:25px;line-height:1.15;margin-bottom:8px}
.sv .prod p{margin:0;font-size:14px;opacity:.88}
.sv .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}
.sv .card{background:var(--card);border-radius:20px;padding:28px}
.sv .card h3{font-size:24px}.sv .card p{margin:8px 0 0;opacity:.75}
.sv .chips{display:flex;flex-wrap:wrap;gap:10px}
.sv .chips span{background:var(--card);padding:9px 18px;border-radius:999px;font-size:14px}
.sv details{border-bottom:1px solid color-mix(in srgb,var(--ink) 16%,transparent);padding:18px 0;max-width:820px}
.sv summary{cursor:pointer;font:var(--hw) 21px var(--heading)}
.sv .contact{display:grid;grid-template-columns:1fr 1.2fr;gap:48px;align-items:start}
.sv .infos p{margin:0 0 20px}.sv .infos b{display:block;font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.12em}
.sv .form{background:var(--card);border-radius:24px;padding:30px;display:grid;gap:16px}
.sv .form h3{font-size:28px}
.sv .form label{display:grid;gap:6px;font-size:13px;font-weight:600}
.sv .form input,.sv .form select,.sv .form textarea{width:100%;padding:12px 14px;border:1px solid color-mix(in srgb,var(--ink) 18%,transparent);border-radius:12px;font:400 16px var(--body);background:transparent;color:inherit}
.sv .form select option{color:#141517}
.sv .form :focus-visible,.sv .bar :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.sv .row2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sv .rgpd{margin:0;font-size:12px;opacity:.65}
.sv .ok{color:#2FA36B;margin:0}.sv .ko{color:#D9544D;margin:0}
.sv footer{padding:56px 0 30px;border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent);font-size:14px}
.sv footer .giant{font:var(--hw) clamp(40px,9vw,120px)/1 var(--heading);margin:0 0 28px;overflow-wrap:anywhere}
.sv footer .end{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;opacity:.65}

.v-cinema{--pg:#0C111B;--ink:#EEF1F5;--card:#161D2B;--btn:#F1F3F6;--btnink:#0C111B;--heading:"Archivo Variable","Arial Black",sans-serif;--hw:800}
.sv .cine{position:relative;color:#fff;isolation:isolate}
.sv .cstage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;z-index:0;background:#0C111B}
.sv .cine{--p:0}
.sv .cstage>*{position:absolute}
.sv .ciel{inset:0;opacity:0;transition:opacity 1.1s}.sv .ciel.on{opacity:1}
.sv .g0{background:linear-gradient(180deg,#0b1226,#2a3a68 45%,#8a5f7a 68%,#e08a5c)}
.sv .g1{background:linear-gradient(180deg,#1c2b50,#6d5a78 60%,#e09a72)}
.sv .g2{background:linear-gradient(180deg,#3f6d9e,#9cc0d8 65%,#e6e2cf)}
.sv .g3{background:linear-gradient(180deg,#2c4a78,#c68a6a 65%,#f0b978)}
.sv .g4{background:linear-gradient(180deg,#0a1024,#232c52 60%,color-mix(in srgb,var(--accent) 55%,#1a1c30))}
.sv .astre{left:62%;top:30%;width:24vmax;height:24vmax;border-radius:50%;background:radial-gradient(circle,#fff6e2 0 18%,color-mix(in srgb,var(--accent) 70%,transparent) 34%,transparent 68%);transform:translate3d(calc(var(--p)*-26vw),calc(var(--p)*-190vh + var(--p)*var(--p)*150vh),0)}
.sv .crete{left:0;bottom:0;width:100%;height:100%;transform-origin:58% 78%;will-change:transform}
.sv .c1{fill:#46567f;opacity:.95;transform:scale(calc(1 + var(--p)*.22)) translateY(calc(var(--p)*2%))}
.sv .c2{fill:#1d2942;transform:scale(calc(1 + var(--p)*.7)) translateY(calc(var(--p)*7%))}
.sv .c3{fill:#0b101c;transform:scale(calc(1 + var(--p)*1.7)) translateY(calc(var(--p)*16%))}
.sv .film{inset:0;transform:scale(calc(1.04 + var(--p)*.22)) translateY(calc(var(--p)*-2%))}
.sv .vue{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity .9s}.sv .vue.on{opacity:1}
.sv .voile{inset:0;background:linear-gradient(90deg,rgba(6,9,16,.82),rgba(6,9,16,.45) 48%,rgba(6,9,16,.05))}
.sv .marques{right:20px;top:50%;translate:0 -50%;list-style:none;margin:0;padding:0;display:grid;gap:10px}
.sv .marques li{width:3px;height:22px;border-radius:3px;background:rgba(255,255,255,.3);transition:background .3s,height .3s}
.sv .marques li.on{background:#fff;height:38px}
.sv .chapitres{position:relative;z-index:1;margin-top:-100vh;margin-top:-100svh}
.sv .chap{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:90px 56px}
.sv .chap.ouverture{padding-top:0;justify-content:flex-start}
.sv .chap.ouverture .nav{margin:0 -56px;padding-top:44px}
.sv .chap.ouverture .texte{margin:auto 0}
.sv .chap .texte{max-width:620px;text-shadow:0 1px 18px rgba(0,0,0,.55)}
.sv .kicker{display:block;font-size:12px;letter-spacing:.16em;text-transform:uppercase;margin-bottom:14px;opacity:.9}
.sv .chap h1,.sv .chap h2{font-stretch:112%;line-height:.98;letter-spacing:-.015em;text-wrap:balance;margin-bottom:20px}
.sv .chap h1{font-size:clamp(29px,5.4vw,80px)}
.sv .chap.ouverture .texte{max-width:860px}
.v-cinema .brand{min-height:44px}
.sv .chap.final .bar input,.sv .chap.final .bar select{min-height:44px;text-shadow:none}
.sv .chap.final .bar{text-shadow:none}
.sv .chap .btn{min-height:44px}
.sv .chap h2{font-size:clamp(30px,4.6vw,68px)}
.sv .chap p{font-size:17px;max-width:460px;margin:0 0 28px}
.sv .chap .btn{display:inline-block;text-shadow:none}
.sv .suite{display:block;margin-top:34px;font-size:12px;opacity:.75}
.sv .chap.final .bar{margin:6px 0 0;max-width:820px}
.sv .still{display:none;overflow:hidden}.sv .still svg{width:100%;height:100%}
.sv .chap.final .bar button{background:#0C111B;color:#fff}
.v-cinema .acts{background:rgba(255,255,255,.14);backdrop-filter:blur(10px);border-radius:999px;padding:4px}
.v-cinema .acts .cta{background:#fff;color:#0C111B}
.v-cinema .acts a{min-height:44px;display:inline-flex;align-items:center}
.v-cinema .links a{padding:12px 0}
.v-cinema .links{grid-column:2}
.v-cinema .brand{grid-column:1}
.v-cinema .burger button{min-width:44px;min-height:44px}

@media (max-width:900px){
 .sv .nav{grid-template-columns:1fr auto;padding:16px 18px}
 .sv .links,.sv .acts{display:none}
 .sv .brand{grid-column:1!important;justify-self:start!important;text-align:left!important}
 .v-panorama .brand{display:block}.v-panorama .brand small{display:block}
 .sv .burger{display:block;grid-column:2}
 .sv .hero,.v-cadre .hero{height:auto;min-height:calc(100svh - 60px)}
 .v-cadre .hero{margin:8px;border-radius:22px}
 .sv .lead{padding:0 18px}
 .sv .under{flex-direction:column;align-items:flex-start;padding-bottom:18px}
 .v-cadre .under{align-items:center}
 .sv .stats{gap:22px}.sv .stats dt{font-size:28px}
 .sv .bar,.v-cadre .bar,.v-crepuscule .bar{flex-direction:column;width:auto;align-self:stretch;margin:0 12px 24px;border-radius:20px}
 .sv .bar label{border-right:0;border-bottom:1px solid rgba(128,128,140,.25);padding:8px 14px;flex:none}
 .sv .bar button{margin-top:6px}
 .sv .timecode{display:none}
 .sv section.sec{padding:68px 0}
 .sv .story{display:block}
 .sv .screen{top:36px;height:36vh;z-index:1}
 .sv .story li{min-height:46vh;padding-top:30vh}
 .sv .contact,.sv .row2{grid-template-columns:1fr}
 .sv .voile{background:linear-gradient(0deg,rgba(6,9,16,.9),rgba(6,9,16,.55) 55%,rgba(6,9,16,.15))}
 .sv .chap{padding:90px 20px 56px;justify-content:flex-end}
 .sv .chap.ouverture{padding-top:0}
 .sv .chap.ouverture .nav{margin:0 -20px;padding-top:40px}
 .sv .chap.ouverture .texte{margin:auto 0 0}
 .sv .chap.final .bar{margin:6px 0 0}
 .sv .marques{right:8px;top:38%}
}
/* Avec des photos : l'image reste nette à côté du texte, qui repose sur un fond plein. */
.sv .cine.avec{background:#0C111B}
.sv .cine.avec .ciel{display:none}
.sv .cine.avec .film{left:44%;transform:scale(calc(1 + var(--p)*.05))}
.sv .cine .boucle{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:44% center;transition:opacity .9s}
.sv .cine .boucle.cache{opacity:0}
.sv .cine .mentionfilm{display:block;margin-top:14px;font-size:12px;opacity:.75}
.sv .cine .mur{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;transition:opacity .4s}
.sv .cine .mur.cache{opacity:0}
.sv .cine .mur .rang{flex:1;display:flex;width:120%;margin-left:-20%}
.sv .cine .mur .rang:nth-child(even){margin-left:-8%}
.sv .cine .mur i{flex:1;background:#0C111B;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);animation:brique .6s cubic-bezier(.2,.7,.2,1) forwards}
.sv .cine .mur b{position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,196,128,.32) 50%,transparent 65%);transform:translateX(-100%);animation:lumiere 1.4s ease-in-out 2.8s forwards}
.sv .cine .film:has(.mur) .vue:first-child{animation:travelling 4.2s cubic-bezier(.2,.6,.2,1) both}
@keyframes brique{40%{box-shadow:inset 0 0 0 2px var(--accent);opacity:1}to{opacity:0;transform:translateY(-14px)}}
@keyframes lumiere{to{transform:translateX(100%)}}
@keyframes travelling{from{scale:1.14}to{scale:1}}
@media (prefers-reduced-motion: reduce){.sv .cine .mur{display:none}.sv .cine .film:has(.mur) .vue:first-child{animation:none}}
.sv .cine.avec .voile{background:linear-gradient(180deg,rgba(6,9,16,.6),transparent 130px)}
.sv .cine.avec .chap .texte{max-width:calc(44vw - 88px);text-shadow:none}
.sv .cine.avec .chap h1{font-size:clamp(29px,3.4vw,56px)}
.sv .cine.avec .chap h2{font-size:clamp(28px,3vw,48px)}
.sv .cine.avec .chap.final .bar{flex-direction:column;align-items:stretch;border-radius:20px}
.sv .cine.avec .chap.final .bar label{flex:none;border-right:0;border-bottom:1px solid rgba(128,128,140,.25)}
@media (max-width:900px){
 .sv .cine.avec .film{left:0;bottom:38%}
 .sv .cine.avec .chap{padding:90px 12px 16px}
 .sv .cine.avec .chap.ouverture{padding-top:0;min-height:calc(100vh - 56px);min-height:calc(100svh - 56px)}
 .v-cinema .brand small{display:block;margin-left:0}
 .sv .cine.avec .chap.ouverture .nav{margin:0 -12px}
 .sv .cine.avec .chap .texte{max-width:none;background:#0C111B;border-radius:20px;padding:20px 18px}
 .sv .cine.avec .chap .texte p{margin-bottom:18px}
 .sv .cine.avec .chap .suite{display:none}
 .sv .cine.avec .chap.final .bar{margin:10px 0 0}
}
@media (prefers-reduced-motion:reduce){
 .sv .cine.avec .chap .texte{max-width:620px;padding:0;background:none}
}
@media (prefers-reduced-motion:reduce){
 .sv .cstage{display:none}
 .sv .chapitres{margin-top:0}
 .sv .chap{min-height:0;padding-top:32px;padding-bottom:48px;background:#0C111B}
 .sv .chap:nth-child(even){background:#161D2B}
 .sv .chap.ouverture{padding-top:0}
 .sv .chap .still{display:block;height:34svh;border-radius:18px;margin:24px 0;background-size:cover;background-position:center}
 .sv .chap.ouverture .texte{margin:0}
}
@media (prefers-reduced-motion:reduce){.sv *{animation:none!important;transition:none!important}}
`;
