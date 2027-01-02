/* 壁の型枠と鉄筋 組み立て動画（日本語・ネパール語・ウズベク語・ベトナム語） */
(()=>{
const T=[0,1.6,3.5,5.4,8.3,10.2,12.1,14.6,16.8,18.7,20.6,22.6,24.7,27.6,30.2];
const S=[
['{墨|すみ}を{出|だ}す','मार्किङ गर्ने','Belgi chizish','Bật mực'],
['{片側|かたがわ}の{型枠|かたわく}を{建|た}てる','एकातिरको फर्मा उभ्याउने','Qolipning bir tomonini tiklash','Dựng cốp pha một bên'],
['セパを{付|つ}ける','सेपा (सेपरेटर) जोड्ने','Sepa (separator) o‘rnatish','Gắn sepa (ty giằng)'],
['{裏側|うらがわ}にフォームタイを{付|つ}ける','पछाडिपट्टि फर्मटाइ जोड्ने','Orqa tomonga formtay o‘rnatish','Gắn form-tie phía sau'],
['{外側|そとがわ}の{横筋|よこきん}を{組|く}む','बाहिरी तेर्सो डन्डी बाँध्ने','Tashqi gorizontal armaturani o‘rnatish','Buộc thép ngang lớp ngoài'],
['{内側|うちがわ}の{縦筋|たてきん}を{組|く}む','भित्री ठाडो डन्डी बाँध्ने','Ichki vertikal armaturani o‘rnatish','Buộc thép dọc phía trong'],
['もう{片側|かたがわ}の{鉄筋|てっきん}を{組|く}む','अर्को तिरको डन्डी बाँध्ने','Ikkinchi tomon armaturasini o‘rnatish','Buộc thép của phía còn lại'],
['スペーサーを{付|つ}ける','स्पेसर जोड्ने','Speyser o‘rnatish','Gắn con kê (spacer)'],
['{返|かえ}し{壁|かべ}を{建|た}てる','अर्को तिरको फर्मा उभ्याउने','Qolipning ikkinchi tomonini tiklash','Dựng cốp pha phía còn lại'],
['{表側|おもてがわ}にフォームタイを{付|つ}ける','अगाडिपट्टि फर्मटाइ जोड्ने','Old tomonga formtay o‘rnatish','Gắn form-tie phía trước'],
['{縦|たて}のパイプ（{縦|たて}バタ）を{当|あ}てる','ठाडो पाइप राख्ने','Vertikal quvurlarni qo‘yish','Đặt ống dọc'],
['{横|よこ}のパイプ（{横|よこ}バタ）で{締|し}める','तेर्सो पाइपले कस्ने','Gorizontal quvurlar bilan tortish','Siết bằng ống ngang'],
['コンクリートを{打|う}つ','कंक्रिट हाल्ने','Beton quyish','Đổ bê tông'],
['{型枠|かたわく}を{外|はず}す','फर्मा खोल्ने','Qolipni yechish','Tháo cốp pha'],
['Pコンの{穴|あな}を{埋|う}める','पी-कोनको प्वाल पुर्ने','P-kon teshiklarini to‘ldirish','Trám lỗ P-con']];
const H=['{壁|かべ}の{型枠|かたわく}と{鉄筋|てっきん}　{組|く}み{立|た}ての{動画|どうが}','गाह्रोको फर्मा र डन्डी जोड्ने भिडियो','Devor qolipi va armaturasi: yig‘ish videosi','Video lắp dựng cốp pha và cốt thép tường'];
const N=['{墨出|すみだ}しから、できあがりまで。{下|した}の{番号|ばんごう}を{押|お}すと、そこから{見|み}られます。','मार्किङदेखि अन्त्यसम्म। तलको नम्बर थिचे त्यहीँबाट हेर्न सकिन्छ।','Boshidan oxirigacha. Pastdagi raqamni bossangiz, o‘sha joydan ko‘rasiz.','Từ đầu đến khi hoàn thành. Bấm số bên dưới để xem từ bước đó.'];
const W=['{壁|かべ}の{一部|いちぶ}を{切|き}り{取|と}って{見|み}せています。{厚|あつ}さ、{鉄筋|てっきん}の{間隔|かんかく}、かぶりは、{現場|げんば}の{図面|ずめん}を{見|み}てください。','गाह्रोको एक भाग मात्र देखाइएको छ। मोटाइ, डन्डीको दूरी र कभर साइटको नक्सामा हेर्नुहोस्।','Devorning bir qismi ko‘rsatilgan. Qalinlik, armatura oralig‘i va himoya qatlamini chizmadan qarang.','Đây chỉ là một phần của tường. Hãy xem bản vẽ tại công trường để biết độ dày, khoảng cách thép và lớp bê tông bảo vệ.'];
const L=['ne','uz','vi'],r=s=>s.replace(/\{(.+?)\|(.+?)\}/g,'<ruby>$1<rt>$2</rt></ruby>'),tr=a=>L.map((l,i)=>`<p lang="${l}" class="t">${a[i+1]}</p>`).join('');
const css=`#kumitate video{display:block;width:100%;height:auto;aspect-ratio:1;max-width:520px;margin:auto;background:#fff}#kumitate figure{display:block;padding:0 0 12px;overflow:hidden;color:#14202b}#kumitate .cap{width:100%;max-width:none;margin:0;justify-items:start;min-height:5.4em;padding:10px 14px 0;border-top:3px solid #185fa5;display:grid;grid-template-columns:auto 1fr;gap:0 12px;align-items:start}#kumitate .cap b{font-size:40px;line-height:1.25;color:#185fa5;font-weight:900;min-width:0}#kumitate .cap p{font-weight:700;font-size:20px;line-height:1.9}#kumitate .cap [lang]{color:#185fa5;font-weight:400;font-size:17px;line-height:1.5}#kumitate .st{display:grid;grid-template-columns:repeat(auto-fill,minmax(48px,1fr));gap:8px;margin:12px 0}#kumitate .st button{min-height:48px;border:2px solid var(--blue,#185fa5);border-radius:10px;background:var(--bg,#fff);font-weight:900;font-size:18px;line-height:1;padding:0}#kumitate .st button[aria-current=true]{background:var(--blue,#185fa5);color:#fff}#kumitate .nt{font-size:15px;line-height:1.9}#kumitate .nt [lang]{font-size:15px}`;
const build=base=>{const a=document.createElement('article');a.id='kumitate';
a.innerHTML=`<style>${css}</style><h3>${r(H[0])}</h3>${tr(H)}<p>${r(N[0])}</p>${tr(N)}<figure><video src="${base}kabe-kumitate.mp4" poster="${base}kabe-kumitate.jpg" controls playsinline muted preload="none" width="720" height="720" aria-label="壁の型枠と鉄筋の組み立て動画"></video><div class="cap"><b></b><div></div></div></figure><div class="st">${S.map((_,i)=>`<button type="button" aria-label="${i+1}番から見る">${i+1}</button>`).join('')}</div><div class="nt"><p>${r(W[0])}</p>${tr(W)}</div>`;
const v=a.querySelector('video'),n=a.querySelector('.cap b'),c=a.querySelector('.cap div'),B=[...a.querySelectorAll('.st button')];let k=-1;
const set=i=>{if(i===k)return;k=i;n.textContent=i+1;c.innerHTML=`<p>${r(S[i][0])}</p>${tr(S[i])}`;B.forEach((b,j)=>b.setAttribute('aria-current',j===i))};
const at=()=>{let i=0;while(i<14&&v.currentTime>=T[i+1]-.03)i++;set(i)};v.addEventListener('timeupdate',at);v.addEventListener('seeking',at);set(0);
B.forEach((b,i)=>b.onclick=()=>{const go=()=>{v.currentTime=T[i]+.02};if(v.readyState)go();else{v.addEventListener('loadedmetadata',go,{once:true});v.load()}v.play().catch(()=>{});set(i)});return a};
window.rcKumitate=build})();
