(function(){
var c=document.currentScript,S=c.getAttribute('data-s')||'instagram',M=c.getAttribute('data-m')||'bio';
var base=(c.src||'').replace(/[^\/]*$/,'');
function link(extra){
var ref=encodeURIComponent('utm_source='+S+'&utm_medium='+M+'&utm_campaign='+M+(extra||''));
var web='https://play.google.com/store/apps/details?id=ball.runner&referrer='+ref;
var app='intent://details?id=ball.runner&referrer='+ref+'#Intent;scheme=market;package=com.android.vending;S.browser_fallback_url='+encodeURIComponent(web)+';end';
return /android/i.test(navigator.userAgent)?app:web;}
var href=link(''),hrefDemo=link('&utm_content=demo');
window.LB_HREF=hrefDemo;
var P='https://play-lh.googleusercontent.com/';
var css='body{margin:0;background:#120d24;color:#fff;font-family:system-ui,-apple-system,sans-serif;text-align:center}main{max-width:420px;margin:0 auto;padding:14px 14px 24px}.t{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 12px}.t div{text-align:left}.i{width:56px;height:56px;border-radius:14px}h1{font-size:22px;margin:0}h2{font-size:14px;font-weight:500;color:#ff7aa8;margin:2px 0 0}p{color:#c9c3dd;font-size:15px;line-height:1.45;margin:6px 0}#lbdemo{position:relative;height:min(58vh,560px);min-height:340px;border-radius:16px;overflow:hidden;background:#08051a;box-shadow:0 0 0 2px #2cf2ff55,0 6px 24px #0009}.g{display:flex;gap:12px;justify-content:center;margin:20px 0}.g img{width:44%;border-radius:12px;box-shadow:0 4px 18px #0008}.b{display:inline-block;margin:10px 0 4px}.b img{height:64px}footer{font-size:12px;color:#8c85a6;margin-top:18px}footer a{color:#8c85a6}';
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.body.innerHTML='<main><div class="t"><img class="i" alt="LittleBall Run icon" src="'+P+'iU23Xy6xU11no9vsQ0AD-xtWM0up6CuJDJMYMzaNEbbZ2KzrTPSyzKFCacbX5oNaRxcHm7xouuiYuc7lU60VPA=s128"><div><h1>LittleBall Run</h1><h2>Free 3D ball runner for Android</h2></div></div><div id="lbdemo"></div><a class="b" href="'+href+'"><img alt="Get it on Google Play" src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" onerror="this.outerHTML=\'<span style=&quot;display:inline-block;background:#000;border:1px solid #a6a6a6;border-radius:8px;padding:12px 22px;font-weight:600;color:#fff&quot;>Get it on Google Play</span>\'"></a><p>Roll anywhere with no lanes, dodge giant bosses and outrun them on neon streets.</p><div class="g"><img loading="lazy" alt="Gameplay" src="'+P+'52rUc6cBnXVtWmw03dAetT71aZFaOdkvu_bJSVWvk_QWlkekynPxJFKz9XUxo8zdLRn9Zw5c0svIfvB7nLEYtQ=w300"><img loading="lazy" alt="Gameplay" src="'+P+'EhS17mmNSrMKRvJkxmdmK7VZ_HVItz8NklKT-ZNkqSJ-6vdnwHmyHF0aS9BfifeAxgG7QhWvREe2QU6BEkhxTA=w300"></div><footer>by LB Games &middot; <a href="/privacy.html">Privacy policy</a></footer></main>';
var s=document.createElement("script");s.type="module";s.src=base+"demo.js";document.body.appendChild(s);
})();
