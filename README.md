# test-01

<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Cao Nguyên Chậm — Cẩm nang Bảo Lộc & Đà Lạt</title>
<meta name="description" content="Cẩm nang du lịch, ẩm thực và cà phê tại Bảo Lộc và Đà Lạt (Lâm Đồng): quán ăn ngon, cà phê view đẹp, giờ mở cửa, địa chỉ và chỉ đường." />
<meta name="theme-color" content="#FAF7F2" />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>☕</text></svg>" />

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

<style>
/* ===================== DESIGN TOKENS ===================== */
:root{
  --bg:          #FAF7F2;
  --bg-soft:     #F3EDE4;
  --card:        #FFFFFF;
  --line:        #E6DFD3;
  --line-soft:   #F0E9DF;
  --coffee:      #5C4033;
  --coffee-dark: #432E25;
  --terra:       #C86D51;
  --terra-soft:  #FBEDE7;
  --ink:         #2C2623;
  --muted:       #6E655F;
  --gold:        #C9922B;

  --shadow-sm: 0 1px 2px rgba(44,38,35,.04), 0 2px 8px rgba(44,38,35,.05);
  --shadow-md: 0 2px 4px rgba(44,38,35,.05), 0 12px 28px -8px rgba(44,38,35,.14);
  --shadow-lg: 0 24px 60px -24px rgba(67,46,37,.35);

  --r-sm: 10px;
  --r-md: 16px;
  --r-lg: 22px;
  --r-pill: 999px;

  --ff-display: "Playfair Display", Georgia, "Times New Roman", serif;
  --ff-body: "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  --maxw: 1180px;
  --header-h: 68px;
}

/* ===================== RESET ===================== */
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%; scroll-behavior:smooth; scroll-padding-top:calc(var(--header-h) + 16px)}
body{
  margin:0;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--ff-body);
  font-size:16px;
  line-height:1.65;
  font-weight:400;
  -webkit-font-smoothing:antialiased;
  text-rendering:optimizeLegibility;
}
img{max-width:100%; display:block}
a{color:inherit; text-decoration:none}
button{font:inherit; color:inherit; cursor:pointer}
h1,h2,h3,h4{font-family:var(--ff-display); font-weight:600; line-height:1.18; letter-spacing:-.01em; margin:0}
p{margin:0}
:focus-visible{outline:2px solid var(--terra); outline-offset:3px; border-radius:6px}

.wrap{width:100%; max-width:var(--maxw); margin-inline:auto; padding-inline:22px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}

/* ===================== HEADER ===================== */
.site-header{
  position:sticky; top:0; z-index:50;
  height:var(--header-h);
  display:flex; align-items:center;
  background:rgba(250,247,242,.82);
  backdrop-filter:saturate(180%) blur(14px);
  -webkit-backdrop-filter:saturate(180%) blur(14px);
  border-bottom:1px solid transparent;
  transition:border-color .25s ease, box-shadow .25s ease;
}
.site-header.is-stuck{border-bottom-color:var(--line); box-shadow:0 1px 14px rgba(44,38,35,.04)}
.header-inner{display:flex; align-items:center; justify-content:space-between; gap:18px; width:100%}

.brand{display:flex; align-items:center; gap:11px; flex-shrink:0}
.brand-mark{
  width:36px; height:36px; border-radius:11px; flex-shrink:0;
  display:grid; place-items:center;
  background:linear-gradient(145deg,var(--coffee),var(--terra));
  color:#fff; font-size:17px; box-shadow:var(--shadow-sm);
}
.brand-text{display:flex; flex-direction:column; line-height:1.1}
.brand-name{font-family:var(--ff-display); font-size:18px; font-weight:700; letter-spacing:-.015em}
.brand-sub{font-size:10.5px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); font-weight:500}

.nav{display:flex; align-items:center; gap:4px}
.nav a{
  padding:8px 14px; border-radius:var(--r-pill);
  font-size:14.5px; font-weight:500; color:var(--muted);
  transition:color .2s ease, background .2s ease;
}
.nav a:hover{color:var(--coffee); background:var(--bg-soft)}
.nav .nav-cta{
  margin-left:6px; background:var(--coffee); color:#fff; font-weight:600;
  box-shadow:var(--shadow-sm);
}
.nav .nav-cta:hover{background:var(--coffee-dark); color:#fff}

.nav-toggle{
  display:none; width:40px; height:40px; border:1px solid var(--line);
  background:var(--card); border-radius:12px; place-items:center;
}
.nav-toggle span{display:block; width:17px; height:1.6px; background:var(--ink); border-radius:2px; position:relative}
.nav-toggle span::before,.nav-toggle span::after{
  content:""; position:absolute; left:0; width:17px; height:1.6px; background:var(--ink); border-radius:2px;
  transition:transform .25s ease, opacity .2s ease;
}
.nav-toggle span::before{top:-5.5px}
.nav-toggle span::after{top:5.5px}
.nav-toggle[aria-expanded="true"] span{background:transparent}
.nav-toggle[aria-expanded="true"] span::before{transform:translateY(5.5px) rotate(45deg)}
.nav-toggle[aria-expanded="true"] span::after{transform:translateY(-5.5px) rotate(-45deg)}

/* ===================== HERO ===================== */
.hero{padding:clamp(48px,7vw,86px) 0 clamp(36px,5vw,56px); position:relative; overflow:hidden}
.hero::before{
  content:""; position:absolute; inset:-30% -10% auto -10%; height:70%;
  background:radial-gradient(60% 70% at 25% 30%, rgba(200,109,81,.10), transparent 70%),
             radial-gradient(50% 60% at 80% 10%, rgba(92,64,51,.09), transparent 70%);
  pointer-events:none;
}
.hero-grid{display:grid; grid-template-columns:1.08fr .92fr; gap:clamp(28px,5vw,64px); align-items:center; position:relative}
.eyebrow{
  display:inline-flex; align-items:center; gap:8px;
  padding:6px 14px 6px 10px; border-radius:var(--r-pill);
  background:var(--terra-soft); color:#A4503A;
  font-size:12.5px; font-weight:600; letter-spacing:.03em;
  border:1px solid rgba(200,109,81,.18);
}
.eyebrow i{width:6px; height:6px; border-radius:50%; background:var(--terra); display:block}
.hero h1{
  font-size:clamp(38px,5.6vw,62px);
  margin:20px 0 0;
  letter-spacing:-.025em;
}
.hero h1 em{font-style:italic; color:var(--terra); font-weight:500}
.hero-lead{
  margin-top:20px; max-width:50ch;
  font-size:clamp(16px,1.3vw,17.5px); color:var(--muted); font-weight:300;
}
.hero-actions{display:flex; flex-wrap:wrap; gap:12px; margin-top:30px}
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:9px;
  padding:13px 24px; border-radius:var(--r-pill);
  font-size:15px; font-weight:600; border:1px solid transparent;
  transition:transform .18s ease, background .2s ease, box-shadow .2s ease, border-color .2s ease;
}
.btn:active{transform:translateY(1px)}
.btn-primary{background:var(--coffee); color:#fff; box-shadow:var(--shadow-md)}
.btn-primary:hover{background:var(--coffee-dark); box-shadow:var(--shadow-lg)}
.btn-ghost{background:var(--card); border-color:var(--line); color:var(--ink); box-shadow:var(--shadow-sm)}
.btn-ghost:hover{border-color:var(--coffee); color:var(--coffee)}

.hero-stats{display:flex; gap:30px; margin-top:38px; flex-wrap:wrap}
.hero-stats div{display:flex; flex-direction:column}
.hero-stats b{font-family:var(--ff-display); font-size:27px; font-weight:700; color:var(--coffee); line-height:1.1}
.hero-stats span{font-size:12.5px; color:var(--muted); letter-spacing:.06em; text-transform:uppercase; margin-top:4px}

.hero-art{position:relative; display:grid; grid-template-columns:1fr 1fr; gap:14px}
.hero-art figure{margin:0; border-radius:var(--r-lg); overflow:hidden; background:var(--bg-soft); box-shadow:var(--shadow-md); border:1px solid var(--line-soft)}
.hero-art figure img{width:100%; height:100%; object-fit:cover}
.hero-art .tall{grid-row:span 2; aspect-ratio:3/4.6}
.hero-art .short{aspect-ratio:4/3.2}
.hero-badge{
  position:absolute; left:-14px; bottom:26px;
  background:var(--card); border:1px solid var(--line); border-radius:var(--r-md);
  padding:12px 16px; box-shadow:var(--shadow-lg);
  display:flex; align-items:center; gap:11px;
}
.hero-badge .dot{width:9px;height:9px;border-radius:50%;background:#49A078;box-shadow:0 0 0 4px rgba(73,160,120,.16)}
.hero-badge small{display:block; font-size:11.5px; color:var(--muted); letter-spacing:.05em; text-transform:uppercase}
.hero-badge strong{font-size:14px; font-weight:600}

/* ===================== SECTION HEADS ===================== */
.section{padding:clamp(44px,6vw,78px) 0}
.section-head{max-width:62ch}
.section-head .kicker{
  font-size:12px; font-weight:600; letter-spacing:.18em; text-transform:uppercase;
  color:var(--terra); display:block; margin-bottom:12px;
}
.section-head h2{font-size:clamp(27px,3.4vw,38px); letter-spacing:-.02em}
.section-head p{margin-top:14px; color:var(--muted); font-weight:300; font-size:16.5px}

/* ===================== FILTER BAR ===================== */
.filters{
  position:sticky; top:var(--header-h); z-index:30;
  margin:28px 0 30px; padding:16px;
  background:rgba(255,255,255,.9);
  backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px);
  border:1px solid var(--line); border-radius:var(--r-lg);
  box-shadow:var(--shadow-sm);
}
.filter-row{display:flex; flex-wrap:wrap; align-items:center; gap:14px 20px}
.filter-group{display:flex; align-items:center; gap:10px; flex-wrap:wrap}
.filter-label{font-size:11.5px; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); font-weight:600}
.chips{display:flex; gap:8px; flex-wrap:wrap}
.chip{
  display:inline-flex; align-items:center; gap:7px;
  padding:8.5px 16px; border-radius:var(--r-pill);
  border:1px solid var(--line); background:var(--bg);
  font-size:14px; font-weight:500; color:var(--muted);
  transition:all .2s ease; white-space:nowrap;
}
.chip:hover{border-color:var(--coffee); color:var(--coffee); background:var(--card)}
.chip[aria-pressed="true"]{
  background:var(--coffee); border-color:var(--coffee); color:#fff; font-weight:600;
  box-shadow:0 6px 16px -8px rgba(92,64,51,.7);
}
.chip .count{
  font-size:11.5px; font-weight:600; padding:1px 7px; border-radius:var(--r-pill);
  background:rgba(44,38,35,.07); color:inherit;
}
.chip[aria-pressed="true"] .count{background:rgba(255,255,255,.22)}

.filter-divider{width:1px; align-self:stretch; background:var(--line); margin-inline:2px}
.search{position:relative; flex:1 1 220px; min-width:200px}
.search input{
  width:100%; padding:10px 14px 10px 40px;
  border:1px solid var(--line); border-radius:var(--r-pill);
  background:var(--bg); font-family:inherit; font-size:14.5px; color:var(--ink);
  transition:border-color .2s ease, background .2s ease;
}
.search input::placeholder{color:#9C938C}
.search input:focus{outline:none; border-color:var(--coffee); background:var(--card)}
.search svg{position:absolute; left:14px; top:50%; transform:translateY(-50%); color:var(--muted)}

.result-bar{display:flex; justify-content:space-between; align-items:baseline; gap:14px; flex-wrap:wrap; margin-bottom:22px}
.result-count{font-size:14.5px; color:var(--muted)}
.result-count b{color:var(--ink); font-weight:600}
.reset-btn{
  background:none; border:none; padding:0; font-size:14px; color:var(--terra); font-weight:600;
  border-bottom:1px solid transparent;
}
.reset-btn:hover{border-bottom-color:var(--terra)}

/* ===================== CARD GRID ===================== */
.grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(305px,1fr)); gap:26px}

.card{
  background:var(--card); border:1px solid var(--line); border-radius:var(--r-lg);
  box-shadow:var(--shadow-sm);
  display:flex; flex-direction:column; overflow:hidden;
  transition:transform .3s cubic-bezier(.2,.8,.3,1), box-shadow .3s ease, border-color .3s ease;
}
.card:hover{transform:translateY(-5px); box-shadow:var(--shadow-md); border-color:#DCD2C2}

.card-media{position:relative; aspect-ratio:16/11; background:linear-gradient(135deg,var(--bg-soft),#E9DFD1); overflow:hidden}
.card-media img{width:100%; height:100%; object-fit:cover; transition:transform .6s cubic-bezier(.2,.8,.3,1)}
.card:hover .card-media img{transform:scale(1.055)}
.card-media .fallback{
  position:absolute; inset:0; display:none; place-items:center; font-size:34px; opacity:.5;
}
.card-media.img-failed img{display:none}
.card-media.img-failed .fallback{display:grid}

.badge-row{position:absolute; left:14px; top:14px; display:flex; gap:7px; z-index:2}
.badge{
  display:inline-flex; align-items:center; gap:6px;
  padding:5.5px 11px; border-radius:var(--r-pill);
  background:rgba(255,255,255,.94); backdrop-filter:blur(6px);
  font-size:11.5px; font-weight:600; letter-spacing:.02em; color:var(--coffee);
  box-shadow:0 2px 10px rgba(44,38,35,.14);
}
.badge.cat-cafe{color:#8A5A3B}
.badge.cat-food{color:#A4503A}

.status{
  position:absolute; right:14px; top:14px; z-index:2;
  display:inline-flex; align-items:center; gap:6px;
  padding:5.5px 11px; border-radius:var(--r-pill);
  font-size:11.5px; font-weight:600;
  background:rgba(255,255,255,.94); backdrop-filter:blur(6px);
  box-shadow:0 2px 10px rgba(44,38,35,.14);
}
.status i{width:7px;height:7px;border-radius:50%;display:block}
.status.open{color:#2F7D5B} .status.open i{background:#49A078}
.status.closed{color:#9A4F43} .status.closed i{background:#C0674F}

.card-body{padding:20px 20px 18px; display:flex; flex-direction:column; gap:14px; flex:1}

.card-title-row{display:flex; justify-content:space-between; align-items:flex-start; gap:12px}
.card-title{font-size:20.5px; letter-spacing:-.015em}
.rating{
  display:inline-flex; align-items:center; gap:5px; flex-shrink:0;
  padding:5px 10px; border-radius:var(--r-sm);
  background:#FDF6E8; border:1px solid #F0E2C4;
  font-size:13.5px; font-weight:700; color:#8A6616;
}
.rating .star{color:var(--gold); font-size:13px}

.quote{
  position:relative; margin:0; padding-left:14px;
  border-left:2px solid var(--terra);
  font-size:14.5px; line-height:1.6; color:var(--muted); font-style:italic; font-weight:300;
}
.quote footer{margin-top:6px; font-size:12.5px; font-style:normal; color:#948A83; letter-spacing:.02em}

.meta{display:flex; flex-direction:column; gap:9px; margin-top:auto; padding-top:4px}
.meta-item{display:flex; align-items:flex-start; gap:10px; font-size:14px; color:var(--muted)}
.meta-item svg{flex-shrink:0; margin-top:3px; color:var(--coffee); opacity:.75}
.meta-item b{color:var(--ink); font-weight:500}
.price{margin-left:auto; font-size:13px; font-weight:600; color:var(--coffee); white-space:nowrap}

.tags{display:flex; flex-wrap:wrap; gap:6px}
.tag{
  font-size:11.5px; font-weight:500; color:var(--muted);
  padding:3.5px 10px; border-radius:var(--r-pill);
  background:var(--bg); border:1px solid var(--line-soft);
}

.card-actions{
  display:flex; gap:9px; padding:14px 20px 20px; border-top:1px solid var(--line-soft); margin-top:2px;
}
.btn-map{
  flex:1; display:inline-flex; align-items:center; justify-content:center; gap:8px;
  padding:11px 16px; border-radius:var(--r-pill);
  background:var(--terra); color:#fff; font-size:14.5px; font-weight:600;
  box-shadow:0 8px 18px -10px rgba(200,109,81,.9);
  transition:background .2s ease, transform .18s ease, box-shadow .2s ease;
}
.btn-map:hover{background:#B35C42; box-shadow:0 12px 22px -10px rgba(200,109,81,1)}
.btn-map:active{transform:translateY(1px)}
.btn-icon{
  width:44px; height:44px; flex-shrink:0;
  display:grid; place-items:center; border-radius:50%;
  border:1px solid var(--line); background:var(--bg); color:var(--coffee);
  transition:all .2s ease;
}
.btn-icon:hover{background:var(--coffee); border-color:var(--coffee); color:#fff}

/* reveal on scroll */
.reveal{opacity:0; transform:translateY(16px)}
.reveal.in{opacity:1; transform:none; transition:opacity .55s ease, transform .55s cubic-bezier(.2,.8,.3,1)}

/* empty state */
.empty{
  grid-column:1/-1; text-align:center; padding:66px 24px;
  border:1px dashed var(--line); border-radius:var(--r-lg); background:var(--card);
}
.empty .emo{font-size:42px; opacity:.6}
.empty h3{font-size:22px; margin:14px 0 8px}
.empty p{color:var(--muted); font-weight:300; max-width:40ch; margin-inline:auto}

/* ===================== TIPS ===================== */
.tips{background:var(--bg-soft); border-block:1px solid var(--line)}
.tips-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:20px; margin-top:34px}
.tip{
  background:var(--card); border:1px solid var(--line); border-radius:var(--r-md);
  padding:24px 22px; box-shadow:var(--shadow-sm);
}
.tip .ic{
  width:42px; height:42px; border-radius:13px; display:grid; place-items:center;
  background:var(--terra-soft); font-size:20px; margin-bottom:16px;
}
.tip h3{font-size:18.5px; margin-bottom:9px}
.tip p{font-size:14.5px; color:var(--muted); font-weight:300}

/* ===================== NOTE ===================== */
.note{
  display:flex; gap:13px; align-items:flex-start;
  margin-top:34px; padding:16px 18px;
  background:var(--card); border:1px solid var(--line); border-left:3px solid var(--gold);
  border-radius:var(--r-sm); font-size:13.5px; color:var(--muted); font-weight:300;
}
.note b{color:var(--ink); font-weight:600}

/* ===================== FOOTER ===================== */
.site-footer{background:var(--coffee-dark); color:#EFE6DC; padding:clamp(48px,6vw,74px) 0 30px; margin-top:0}
.footer-grid{display:grid; grid-template-columns:1.4fr 1fr 1fr; gap:40px}
.footer-brand .brand-name{color:#fff}
.footer-brand .brand-sub{color:rgba(239,230,220,.6)}
.footer-brand p{margin-top:18px; color:rgba(239,230,220,.72); font-weight:300; font-size:15px; max-width:42ch}
.footer-col h4{font-family:var(--ff-body); font-size:12px; letter-spacing:.16em; text-transform:uppercase; color:rgba(239,230,220,.55); font-weight:600; margin-bottom:14px}
.footer-col ul{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:9px}
.footer-col a,.footer-col li{font-size:14.5px; color:rgba(239,230,220,.82); font-weight:300}
.footer-col a:hover{color:#fff}
.footer-wish{
  margin-top:46px; padding-top:26px; border-top:1px solid rgba(239,230,220,.14);
  display:flex; justify-content:space-between; align-items:center; gap:18px; flex-wrap:wrap;
}
.footer-wish .wish{font-family:var(--ff-display); font-style:italic; font-size:clamp(18px,2.4vw,24px); color:#fff}
.footer-wish small{font-size:13px; color:rgba(239,230,220,.55)}

/* ===================== RESPONSIVE ===================== */
@media (max-width:940px){
  .hero-grid{grid-template-columns:1fr}
  .hero-art{max-width:520px; margin-top:8px}
  .hero-badge{left:auto; right:14px; bottom:-14px}
  .footer-grid{grid-template-columns:1fr 1fr; gap:34px}
  .footer-brand{grid-column:1/-1}
}
@media (max-width:760px){
  :root{--header-h:62px}
  .nav-toggle{display:grid}
  .nav{
    position:absolute; top:calc(var(--header-h) + 8px); right:16px; left:16px;
    flex-direction:column; align-items:stretch; gap:2px; padding:10px;
    background:var(--card); border:1px solid var(--line); border-radius:var(--r-md);
    box-shadow:var(--shadow-lg);
    display:none;
  }
  .nav.open{display:flex}
  .nav a{padding:12px 14px; font-size:15.5px; border-radius:var(--r-sm)}
  .nav .nav-cta{margin:6px 0 0; text-align:center; justify-content:center}
  .filters{position:static; padding:14px}
  .filter-divider{display:none}
  .filter-row{gap:14px}
  .filter-group{width:100%}
  .chips{width:100%}
  .chip{flex:1 1 auto; justify-content:center}
  .grid{grid-template-columns:1fr; gap:22px}
  .hero-stats{gap:22px}
}
@media (max-width:420px){
  .wrap{padding-inline:16px}
  .card-title{font-size:19px}
  .brand-sub{display:none}
}
@media (prefers-reduced-motion:reduce){
  *{animation-duration:.01ms!important; transition-duration:.01ms!important; scroll-behavior:auto!important}
  .reveal{opacity:1; transform:none}
}
@media print{
  .site-header,.filters,.hero-art,.card-actions{display:none}
  .card{break-inside:avoid; box-shadow:none}
}
</style>
</head>
<body>

<!-- ============ HEADER ============ -->
<header class="site-header" id="top">
  <div class="wrap header-inner">
    <a class="brand" href="#top" aria-label="Cao Nguyên Chậm - về đầu trang">
      <span class="brand-mark" aria-hidden="true">☕</span>
      <span class="brand-text">
        <span class="brand-name">Cao Nguyên Chậm</span>
        <span class="brand-sub">Bảo Lộc &amp; Đà Lạt</span>
      </span>
    </a>

    <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mainNav" aria-label="Mở menu">
      <span></span>
    </button>

    <nav class="nav" id="mainNav" aria-label="Điều hướng chính">
      <a href="#dia-diem">Địa điểm</a>
      <a href="#ca-phe" data-quick="cafe">Cà phê</a>
      <a href="#an-uong" data-quick="food">Ăn uống</a>
      <a href="#meo-nho">Mẹo nhỏ</a>
      <a class="nav-cta" href="#dia-diem">Khám phá ngay</a>
    </nav>
  </div>
</header>

<!-- ============ HERO ============ -->
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow"><i aria-hidden="true"></i> Cẩm nang Lâm Đồng · 2026</span>
      <h1>Đi chậm một chút,<br /><em>sương sẽ kịp</em> theo cùng.</h1>
      <p class="hero-lead">
        Tuyển chọn những quán ăn ngon và quán cà phê đáng ngồi lâu ở Bảo Lộc và Đà Lạt —
        kèm giờ mở cửa, địa chỉ, cảm nhận thật của khách và đường đi chỉ một chạm.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#dia-diem">
          Xem danh sách địa điểm
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
        <a class="btn btn-ghost" href="#meo-nho">Mẹo đi cao nguyên</a>
      </div>
      <div class="hero-stats">
        <div><b id="statTotal">14</b><span>Địa điểm tuyển chọn</span></div>
        <div><b>2</b><span>Thành phố cao nguyên</span></div>
        <div><b>4.6★</b><span>Điểm trung bình</span></div>
      </div>
    </div>

    <div class="hero-art" aria-hidden="true">
      <figure class="tall"><img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&amp;fit=crop&amp;w=800&amp;q=70" alt="" loading="eager" /></figure>
      <figure class="short"><img src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&amp;fit=crop&amp;w=700&amp;q=70" alt="" loading="lazy" /></figure>
      <figure class="short"><img src="https://images.unsplash.com/photo-1576577445504-6af96477db52?auto=format&amp;fit=crop&amp;w=700&amp;q=70" alt="" loading="lazy" /></figure>
      <div class="hero-badge">
        <span class="dot"></span>
        <span>
          <small>Thời tiết lý tưởng</small>
          <strong>18 – 24°C quanh năm</strong>
        </span>
      </div>
    </div>
  </div>
</section>

<!-- ============ PLACES ============ -->
<section class="section" id="dia-diem">
  <div class="wrap">
    <div class="section-head">
      <span class="kicker">Danh sách nổi bật</span>
      <h2>Ăn gì, ngồi đâu giữa hai thành phố sương</h2>
      <p>Bấm để lọc nhanh theo thành phố hoặc theo kiểu quán. Mỗi thẻ có đủ giờ mở cửa, địa chỉ, cảm nhận của khách và nút dẫn đường.</p>
    </div>

    <!-- FILTERS -->
    <div class="filters" role="region" aria-label="Bộ lọc địa điểm">
      <div class="filter-row">
        <div class="filter-group">
          <span class="filter-label" id="lbCity">Thành phố</span>
          <div class="chips" role="group" aria-labelledby="lbCity" id="cityChips">
            <button class="chip" type="button" data-filter="city" data-value="all" aria-pressed="true">Tất cả <span class="count" data-count="city-all"></span></button>
            <button class="chip" type="button" data-filter="city" data-value="baoloc" aria-pressed="false">Bảo Lộc <span class="count" data-count="city-baoloc"></span></button>
            <button class="chip" type="button" data-filter="city" data-value="dalat" aria-pressed="false">Đà Lạt <span class="count" data-count="city-dalat"></span></button>
          </div>
        </div>

        <span class="filter-divider" aria-hidden="true"></span>

        <div class="filter-group">
          <span class="filter-label" id="lbCat">Danh mục</span>
          <div class="chips" role="group" aria-labelledby="lbCat" id="catChips">
            <button class="chip" type="button" data-filter="cat" data-value="all" aria-pressed="true">Tất cả</button>
            <button class="chip" type="button" data-filter="cat" data-value="food" aria-pressed="false">🍜 Quán ăn ngon <span class="count" data-count="cat-food"></span></button>
            <button class="chip" type="button" data-filter="cat" data-value="cafe" aria-pressed="false">☕ Quán cà phê <span class="count" data-count="cat-cafe"></span></button>
          </div>
        </div>

        <label class="search">
          <span class="sr-only">Tìm theo tên quán, món hoặc đường</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
          <input type="search" id="searchInput" placeholder="Tìm quán, món ăn, tên đường…" autocomplete="off" />
        </label>
      </div>
    </div>

    <div class="result-bar">
      <p class="result-count" id="resultCount" role="status" aria-live="polite"></p>
      <button class="reset-btn" type="button" id="resetBtn" hidden>Xoá bộ lọc</button>
    </div>

    <div class="grid" id="placeGrid"></div>

    <p class="note">
      <span aria-hidden="true">📌</span>
      <span><b>Lưu ý:</b> Giờ mở cửa, địa chỉ, mức giá và điểm đánh giá là thông tin tham khảo do trang tự tổng hợp,
      có thể thay đổi theo mùa hoặc ngày lễ. Bạn nên gọi điện hoặc xem fanpage của quán trước khi ghé.
      Các trích dẫn review là cảm nhận tiêu biểu của khách, không phải nhận xét chính thức.</span>
    </p>
  </div>
</section>

<!-- anchors for nav quick-filter -->
<span id="ca-phe"></span><span id="an-uong"></span>

<!-- ============ TIPS ============ -->
<section class="section tips" id="meo-nho">
  <div class="wrap">
    <div class="section-head">
      <span class="kicker">Mẹo nhỏ</span>
      <h2>Để chuyến đi nhẹ như sương sớm</h2>
      <p>Vài điều người đi nhiều thường nhắc nhau trước khi lên cao nguyên.</p>
    </div>
    <div class="tips-grid">
      <article class="tip reveal">
        <div class="ic" aria-hidden="true">🌤️</div>
        <h3>Đi sớm, về sớm</h3>
        <p>Sương đẹp nhất từ 5h30–7h và mây kéo về chiều muộn. Buổi trưa cao nguyên nắng gắt hơn bạn nghĩ — nhớ kem chống nắng.</p>
      </article>
      <article class="tip reveal">
        <div class="ic" aria-hidden="true">🧥</div>
        <h3>Một lớp áo khoác mỏng</h3>
        <p>Chênh lệch ngày đêm 8–12°C. Áo gió mỏng + khăn là đủ cho hầu hết hành trình, không cần áo phao cồng kềnh.</p>
      </article>
      <article class="tip reveal">
        <div class="ic" aria-hidden="true">🛵</div>
        <h3>Đèo Bảo Lộc &amp; đèo Prenn</h3>
        <p>Đi xe máy nên tránh giờ sương dày và trời mưa. Bảo Lộc – Đà Lạt khoảng 110km, đi thong thả mất 2,5–3 tiếng.</p>
      </article>
      <article class="tip reveal">
        <div class="ic" aria-hidden="true">📞</div>
        <h3>Gọi trước, nhất là cuối tuần</h3>
        <p>Quán ăn nổi tiếng thường hết món sau 19h, còn cà phê view đồi hay kín chỗ đẹp vào sáng thứ Bảy, Chủ nhật.</p>
      </article>
    </div>
  </div>
</section>

<!-- ============ FOOTER ============ -->
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="brand">
          <span class="brand-mark" aria-hidden="true">☕</span>
          <span class="brand-text">
            <span class="brand-name">Cao Nguyên Chậm</span>
            <span class="brand-sub">Bảo Lộc &amp; Đà Lạt</span>
          </span>
        </span>
        <p>
          Một cẩm nang nhỏ được viết bởi những người thích ngồi lâu bên tách cà phê và ăn no trước khi lên đường.
          Không quảng cáo, không xếp hạng trả phí — chỉ là những chỗ chúng tôi thật sự muốn quay lại.
        </p>
      </div>

      <div class="footer-col">
        <h4>Khám phá</h4>
        <ul>
          <li><a href="#dia-diem">Tất cả địa điểm</a></li>
          <li><a href="#dia-diem" data-quick="baoloc">Thành phố Bảo Lộc</a></li>
          <li><a href="#dia-diem" data-quick="dalat">Thành phố Đà Lạt</a></li>
          <li><a href="#meo-nho">Mẹo đi cao nguyên</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Gợi ý mùa</h4>
        <ul>
          <li>Tháng 11–12: mùa dã quỳ &amp; cỏ hồng</li>
          <li>Tháng 1–3: mùa mai anh đào</li>
          <li>Tháng 5–9: mùa bơ, mùa trà xanh mướt</li>
          <li>Quanh năm: mùa cà phê rang mới</li>
        </ul>
      </div>
    </div>

    <div class="footer-wish">
      <p class="wish">Chúc bạn một chuyến đi thật vui, thật chậm và thật nhiều hương cà phê. ☕</p>
      <small>© <span id="year"></span> Cao Nguyên Chậm · Cẩm nang phi lợi nhuận · Thông tin mang tính tham khảo</small>
    </div>
  </div>
</footer>

<script>
/* =========================================================
   DỮ LIỆU ĐỊA ĐIỂM
   - city : 'baoloc' | 'dalat'
   - cat  : 'food'   | 'cafe'
   - social: dán link fanpage thật vào đây nếu bạn có.
             Để trống ("") thì nút sẽ tự mở trang tìm kiếm Facebook theo tên quán.
   ========================================================= */
const PLACES = [
  /* ---------------- BẢO LỘC · ĂN UỐNG ---------------- */
  {
    name: "Nem Nướng B'Lao",
    city: "baoloc", cat: "food",
    rating: 4.6,
    review: "Nem nướng thơm than, rau sống tươi roi rói, nước chấm đậm vị hơi cay — ăn ở xứ lạnh càng hợp. Quán đông nhưng phục vụ nhanh.",
    reviewer: "Minh Thư · ghé tháng 10",
    hours: "15:00 – 21:30",
    address: "48 Lê Thị Pha, P. Lộc Tiến, TP. Bảo Lộc",
    price: "40–80k",
    tags: ["Nem nướng", "Ăn chiều", "Quán bình dân"],
    img: "photo-1504674900247-0877df9cc836",
    social: ""
  },
  {
    name: "Bánh Canh Cô Hai",
    city: "baoloc", cat: "food",
    rating: 4.7,
    review: "Nước dùng ngọt xương, sợi bánh canh bột lọc dai vừa. Buổi sáng trời lạnh húp một tô là ấm tới trưa.",
    reviewer: "Anh Khoa · khách quen 3 năm",
    hours: "06:00 – 11:00",
    address: "215 Trần Phú, P. B'Lao, TP. Bảo Lộc",
    price: "35–55k",
    tags: ["Ăn sáng", "Bánh canh cua", "Mở sớm"],
    img: "photo-1569718212165-3a8278d5f624",
    social: ""
  },
  {
    name: "Lẩu Gà Lá É Sáu Thuận",
    city: "baoloc", cat: "food",
    rating: 4.5,
    review: "Gà thả vườn chắc thịt, lá é hái vườn nên thơm gắt rất đã. Nhóm 4 người gọi một nồi là vừa, nhớ gọi thêm mì.",
    reviewer: "Hoàng &amp; nhóm bạn · tối thứ Bảy",
    hours: "10:00 – 21:00",
    address: "76 Nguyễn Văn Cừ, P. Lộc Phát, TP. Bảo Lộc",
    price: "150–300k",
    tags: ["Lẩu", "Đi nhóm", "Đặc sản cao nguyên"],
    img: "photo-1534080564583-6be75777b70a",
    social: ""
  },
  {
    name: "Cơm Gà Xối Mỡ Phố Núi",
    city: "baoloc", cat: "food",
    rating: 4.4,
    review: "Da gà giòn rụm, cơm chiên vừa miệng, giá dễ chịu. Trưa đi làm ghé nhanh, 10 phút là có đồ ăn.",
    reviewer: "Ngọc Hân · ăn trưa thường xuyên",
    hours: "09:30 – 20:00",
    address: "32 Lý Thường Kiệt, P. 1, TP. Bảo Lộc",
    price: "45–70k",
    tags: ["Cơm gà", "Ăn trưa", "Nhanh gọn"],
    img: "photo-1562967914-608f82629710",
    social: ""
  },

  /* ---------------- BẢO LỘC · CÀ PHÊ ---------------- */
  {
    name: "Tâm Châu Coffee &amp; Tea",
    city: "baoloc", cat: "cafe",
    rating: 4.6,
    review: "Không gian rộng, trần cao, mùi trà và cà phê quyện nhau. Ngồi tầng hai nhìn xuống Trần Phú rất yên, mua quà về cũng tiện.",
    reviewer: "Thuỳ Dương · ghé mỗi lần qua Bảo Lộc",
    hours: "06:30 – 21:30",
    address: "294 Trần Phú, P. Lộc Tiến, TP. Bảo Lộc",
    price: "35–75k",
    tags: ["Trà B'Lao", "Mua quà", "Không gian rộng"],
    img: "photo-1564890369478-c89ca6d9cde9",
    social: ""
  },
  {
    name: "Cà Phê Đồi Chè B'Lao",
    city: "baoloc", cat: "cafe",
    rating: 4.7,
    review: "Sáng sớm mây phủ kín đồi chè, cầm ly cà phê đứng ngắm thôi cũng hết nửa tiếng. Đi sớm trước 7h để còn thấy sương.",
    reviewer: "Quốc Việt · săn mây tháng 11",
    hours: "05:30 – 18:00",
    address: "Thôn 14, xã Đại Lào, TP. Bảo Lộc",
    price: "40–80k",
    tags: ["View đồi chè", "Săn mây", "Check-in"],
    img: "photo-1470071459604-3b5ec3a7fe05",
    social: ""
  },
  {
    name: "Hoa Sơn Điền Trang",
    city: "baoloc", cat: "cafe",
    rating: 4.5,
    review: "Vườn rộng, nhiều góc ngồi giữa thông và hoa. Cà phê ổn, cái đáng tiền là sự yên tĩnh và không khí mát lạnh.",
    reviewer: "Gia đình chị Lan · cuối tuần",
    hours: "07:00 – 21:00",
    address: "Đèo Bảo Lộc, xã Đại Lào, TP. Bảo Lộc",
    price: "45–95k",
    tags: ["Sân vườn", "Đi cùng gia đình", "Yên tĩnh"],
    img: "photo-1554118811-1e0d58224f24",
    social: ""
  },

  /* ---------------- ĐÀ LẠT · ĂN UỐNG ---------------- */
  {
    name: "Bánh Ướt Lòng Gà Trang",
    city: "dalat", cat: "food",
    rating: 4.7,
    review: "Bánh ướt mềm, lòng gà sạch và thơm, nước mắm pha rất khéo. Món sáng đặc trưng Đà Lạt nhất định phải thử một lần.",
    reviewer: "Bảo Trân · sáng nào cũng đông",
    hours: "07:00 – 21:00",
    address: "15F Tăng Bạt Hổ, P. 1, TP. Đà Lạt",
    price: "35–60k",
    tags: ["Đặc sản Đà Lạt", "Ăn sáng", "Gần chợ"],
    img: "photo-1582878826629-29b7ad1cdc43",
    social: ""
  },
  {
    name: "Nem Nướng Bà Hùng",
    city: "dalat", cat: "food",
    rating: 4.5,
    review: "Cuốn sẵn từng phần, bánh tráng giòn, nước chấm sánh béo. Ngồi hơi chật giờ cao điểm nhưng vị thì đúng chuẩn xưa.",
    reviewer: "Duy Anh · lần thứ tư quay lại",
    hours: "08:00 – 21:00",
    address: "328 Phan Đình Phùng, P. 2, TP. Đà Lạt",
    price: "50–90k",
    tags: ["Nem nướng", "Nổi tiếng lâu năm", "Ăn chiều"],
    img: "photo-1585032226651-759b368d7246",
    social: ""
  },
  {
    name: "Lẩu Gà Lá É Tao Ngộ",
    city: "dalat", cat: "food",
    rating: 4.6,
    review: "Nồi lẩu nghi ngút giữa trời 16°C, lá é dậy mùi, gà dai ngọt. Nên đặt bàn trước vào tối cuối tuần kẻo phải chờ.",
    reviewer: "Nhóm Phương Linh · tối thứ Sáu",
    hours: "10:00 – 22:00",
    address: "5A/1 Hoàng Văn Thụ, P. 4, TP. Đà Lạt",
    price: "180–350k",
    tags: ["Lẩu", "Đi nhóm", "Nên đặt bàn"],
    img: "photo-1414235077428-338989a2e8c0",
    social: ""
  },
  {
    name: "Bánh Căn Nhà Chung",
    city: "dalat", cat: "food",
    rating: 4.5,
    review: "Bánh căn nóng hổi đổ tại chỗ, chấm với mắm nêm và xíu mại béo. Vỉa hè đơn sơ mà ngồi mãi không muốn đứng dậy.",
    reviewer: "Hà My · ăn xế chiều",
    hours: "14:00 – 20:30",
    address: "1 Nhà Chung, P. 3, TP. Đà Lạt",
    price: "30–55k",
    tags: ["Bánh căn", "Ăn vặt", "Vỉa hè"],
    img: "photo-1553163147-622ab57be1c7",
    social: ""
  },

  /* ---------------- ĐÀ LẠT · CÀ PHÊ ---------------- */
  {
    name: "La Viet Coffee",
    city: "dalat", cat: "cafe",
    rating: 4.7,
    review: "Xưởng rang ngay trong quán, được nhìn hạt cà phê từ lúc phơi tới lúc ra ly. Espresso sạch vị, nhân viên tư vấn rất có nghề.",
    reviewer: "Trung Kiên · dân mê specialty",
    hours: "07:00 – 22:00",
    address: "200 Nguyễn Công Trứ, P. 8, TP. Đà Lạt",
    price: "45–95k",
    tags: ["Specialty", "Xưởng rang", "Mua hạt"],
    img: "photo-1442512595331-e89e73853f31",
    social: ""
  },
  {
    name: "Mê Linh Coffee Garden",
    city: "dalat", cat: "cafe",
    rating: 4.6,
    review: "View thung lũng Tà Nung đẹp nghẹt thở, sáng sớm mây trôi ngay dưới chân. Đường đi hơi xa nhưng rất xứng công.",
    reviewer: "Khánh Vy · đi từ 6h sáng",
    hours: "06:30 – 18:00",
    address: "Thôn 4, xã Tà Nung, TP. Đà Lạt",
    price: "50–110k",
    tags: ["View thung lũng", "Cà phê chồn", "Săn mây"],
    img: "photo-1506905925346-21bda4d32df4",
    social: ""
  },
  {
    name: "An Cafe",
    city: "dalat", cat: "cafe",
    rating: 4.6,
    review: "Ban công nhìn ra thung lũng rau, nhạc nhẹ, nhiều cây xanh. Hợp để ngồi viết lách hay đọc sách cả buổi chiều.",
    reviewer: "Phương Thảo · làm việc remote",
    hours: "07:00 – 22:00",
    address: "63/10 Nguyễn Chí Thanh, P. 1, TP. Đà Lạt",
    price: "40–85k",
    tags: ["Ban công view", "Làm việc", "Nhiều cây xanh"],
    img: "photo-1600093463592-8e36ae95ef56",
    social: ""
  }
];

/* ================== HELPERS ================== */
const CITY_LABEL = { baoloc: "Bảo Lộc", dalat: "Đà Lạt" };
const CAT_LABEL  = { food: "Ăn uống", cafe: "Cà phê" };
const CAT_EMOJI  = { food: "🍜", cafe: "☕" };

const imgUrl = (id, w) =>
  "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + (w || 800) + "&q=70";

const mapsUrl = (p) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(p.name + ", " + p.address + ", Lâm Đồng");

const socialUrl = (p) =>
  p.social && p.social.trim()
    ? p.social.trim()
    : "https://www.facebook.com/search/top?q=" +
      encodeURIComponent(p.name + " " + CITY_LABEL[p.city]);

/* Trạng thái mở/đóng cửa dựa trên giờ Việt Nam (GMT+7) */
function openState(hours) {
  const m = hours.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
  if (!m) return null;
  const open  = (+m[1]) * 60 + (+m[2]);
  const close = (+m[3]) * 60 + (+m[4]);
  const vn = new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 60000);
  const now = vn.getHours() * 60 + vn.getMinutes();
  const isOpen = close > open ? (now >= open && now < close) : (now >= open || now < close);
  return isOpen;
}

const strip = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0111/g, "d").replace(/\u0110/g, "D").toLowerCase();

/* ================== RENDER ================== */
const grid        = document.getElementById("placeGrid");
const resultCount = document.getElementById("resultCount");
const resetBtn    = document.getElementById("resetBtn");
const searchInput = document.getElementById("searchInput");

const state = { city: "all", cat: "all", q: "" };

function cardHTML(p) {
  const st = openState(p.hours);
  const statusHTML = st === null ? "" :
    '<span class="status ' + (st ? "open" : "closed") + '"><i aria-hidden="true"></i>' +
    (st ? "Đang mở cửa" : "Đã đóng cửa") + "</span>";

  return (
'<article class="card reveal">' +
  '<div class="card-media">' +
    '<img src="' + imgUrl(p.img) + '" alt="Không gian tại ' + p.name + ' — ' + CITY_LABEL[p.city] + '" loading="lazy" decoding="async" onerror="this.closest(\'.card-media\').classList.add(\'img-failed\')" />' +
    '<span class="fallback" aria-hidden="true">' + CAT_EMOJI[p.cat] + '</span>' +
    '<div class="badge-row">' +
      '<span class="badge cat-' + p.cat + '">' + CAT_EMOJI[p.cat] + ' ' + CITY_LABEL[p.city] + ' • ' + CAT_LABEL[p.cat] + '</span>' +
    '</div>' +
    statusHTML +
  '</div>' +

  '<div class="card-body">' +
    '<div class="card-title-row">' +
      '<h3 class="card-title">' + p.name + '</h3>' +
      '<span class="rating" aria-label="Điểm đánh giá ' + p.rating + ' trên 5"><span class="star" aria-hidden="true">★</span>' + p.rating.toFixed(1) + '</span>' +
    '</div>' +

    '<blockquote class="quote">' + p.review +
      '<footer>— ' + p.reviewer + '</footer>' +
    '</blockquote>' +

    '<div class="meta">' +
      '<p class="meta-item">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>' +
        '<span>Giờ mở cửa: <b>' + p.hours + '</b></span>' +
        '<span class="price">' + p.price + '</span>' +
      '</p>' +
      '<p class="meta-item">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10.5c0 5.5-8 11.5-8 11.5s-8-6-8-11.5a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10.5" r="2.8"/></svg>' +
        '<span>' + p.address + '</span>' +
      '</p>' +
    '</div>' +

    '<div class="tags">' + p.tags.map(t => '<span class="tag">' + t + '</span>').join("") + '</div>' +
  '</div>' +

  '<div class="card-actions">' +
    '<a class="btn-map" href="' + mapsUrl(p) + '" target="_blank" rel="noopener noreferrer">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 7 6-3 6 3 6-3v13l-6 3-6-3-6 3V7Z"/><path d="M9 4v13M15 7v13"/></svg>' +
      'Xem bản đồ' +
    '</a>' +
    '<a class="btn-icon" href="' + socialUrl(p) + '" target="_blank" rel="noopener noreferrer" title="Fanpage Facebook của ' + p.name + '" aria-label="Mở fanpage Facebook của ' + p.name + '">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.42-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13A22.6 22.6 0 0 0 14.31 4c-2.46 0-4.14 1.5-4.14 4.26v2.38H7.35v3.2h2.82V22h3.33Z"/></svg>' +
    '</a>' +
    '<a class="btn-icon" href="https://www.instagram.com/explore/tags/' + strip(p.name).replace(/[^a-z0-9]/g, "") + '/" target="_blank" rel="noopener noreferrer" title="Hình ảnh trên Instagram" aria-label="Xem hình ảnh của ' + p.name + ' trên Instagram">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/></svg>' +
    '</a>' +
  '</div>' +
'</article>'
  );
}

function matches(p) {
  if (state.city !== "all" && p.city !== state.city) return false;
  if (state.cat !== "all" && p.cat !== state.cat) return false;
  if (state.q) {
    const hay = strip([p.name, p.address, p.review, p.tags.join(" "), CITY_LABEL[p.city], CAT_LABEL[p.cat]].join(" "));
    if (!hay.includes(strip(state.q))) return false;
  }
  return true;
}

function render() {
  const list = PLACES.filter(matches);

  if (!list.length) {
    grid.innerHTML =
      '<div class="empty">' +
        '<div class="emo" aria-hidden="true">🫙</div>' +
        '<h3>Chưa có địa điểm nào khớp</h3>' +
        '<p>Thử bỏ bớt một bộ lọc hoặc tìm bằng từ khoá khác — ví dụ “lẩu”, “đồi chè”, “Trần Phú”.</p>' +
      '</div>';
  } else {
    grid.innerHTML = list.map(cardHTML).join("");
    observeReveals();
  }

  const parts = [];
  if (state.city !== "all") parts.push(CITY_LABEL[state.city]);
  if (state.cat  !== "all") parts.push(CAT_LABEL[state.cat].toLowerCase());
  resultCount.innerHTML =
    "Đang hiển thị <b>" + list.length + "</b> / " + PLACES.length + " địa điểm" +
    (parts.length ? " · " + parts.join(" · ") : "") +
    (state.q ? ' · từ khoá “' + state.q + '”' : "");

  resetBtn.hidden = state.city === "all" && state.cat === "all" && !state.q;
}

/* đếm số lượng trên chip */
function paintCounts() {
  const n = (fn) => PLACES.filter(fn).length;
  const set = (key, val) => {
    const el = document.querySelector('[data-count="' + key + '"]');
    if (el) el.textContent = val;
  };
  set("city-all", PLACES.length);
  set("city-baoloc", n(p => p.city === "baoloc"));
  set("city-dalat",  n(p => p.city === "dalat"));
  set("cat-food",    n(p => p.cat === "food"));
  set("cat-cafe",    n(p => p.cat === "cafe"));
  document.getElementById("statTotal").textContent = PLACES.length;
}

/* ================== EVENTS ================== */
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const group = chip.dataset.filter;
    state[group] = chip.dataset.value;
    document.querySelectorAll('.chip[data-filter="' + group + '"]').forEach(c =>
      c.setAttribute("aria-pressed", String(c === chip))
    );
    render();
  });
});

let t;
searchInput.addEventListener("input", (e) => {
  clearTimeout(t);
  t = setTimeout(() => { state.q = e.target.value.trim(); render(); }, 160);
});

resetBtn.addEventListener("click", () => {
  state.city = "all"; state.cat = "all"; state.q = "";
  searchInput.value = "";
  document.querySelectorAll(".chip").forEach(c =>
    c.setAttribute("aria-pressed", String(c.dataset.value === "all"))
  );
  render();
});

/* liên kết nhanh ở menu / footer: vừa cuộn vừa set bộ lọc */
document.querySelectorAll("[data-quick]").forEach(link => {
  link.addEventListener("click", () => {
    const v = link.dataset.quick;
    const group = (v === "food" || v === "cafe") ? "cat" : "city";
    const target = document.querySelector('.chip[data-filter="' + group + '"][data-value="' + v + '"]');
    if (target) target.click();
    document.getElementById("mainNav").classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.getElementById("dia-diem").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* menu mobile */
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
});
mainNav.querySelectorAll("a:not([data-quick])").forEach(a =>
  a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* header đổ bóng khi cuộn */
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* hiệu ứng xuất hiện khi cuộn tới */
let io;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
    return;
  }
  if (!io) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          en.target.style.transitionDelay = Math.min(i * 55, 220) + "ms";
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  }
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
}

/* khởi tạo */
document.getElementById("year").textContent = new Date().getFullYear();
paintCounts();
render();
observeReveals();
</script>
</body>
</html>
