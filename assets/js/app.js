const products = window.RF983_CATALOGUE;
// Treat shared generic stock/category photographs as unverified. Keep genuine
// brand-hosted pack shots intact, and let the exact-name Commons resolver replace
// only generic or reused non-brand images.
const genericPhotoKeys=new Set(["images.unsplash.com"]);
const photoFamilyCounts=new Map();
for(const product of products){
  if(!product.image)continue;
  const family=String(product.baseName||product.name||"").toLowerCase().trim();
  const key=product.image;
  if(!photoFamilyCounts.has(key))photoFamilyCounts.set(key,new Set());
  photoFamilyCounts.get(key).add(family);
}
function dairyFallbackImage(product){
 const name=String(product.baseName||product.name||"").toLowerCase();
 if(/greek yogurt/.test(name))return "https://cdn.sanity.io/images/6q8jcgp3/production/ebce0724b1bbf7803689251b3cae09c209ee0dcb-1024x1024.jpg";
 if(/curd|plain yogurt|yogurt/.test(name))return "https://i0.wp.com/www.spiritofindiapattaya.com/wp-content/uploads/2018/08/curd.jpg?fit=600%2C446&ssl=1";
 if(/buffalo milk/.test(name))return "https://food.amritkan.com/storage/products/8rMPMVeKtgmkCnilaE9P5p8p8N84zEKcwczgqxiT.webp";
 if(/milk/.test(name))return "https://images.pexels.com/photos/5946755/pexels-photo-5946755.jpeg?auto=compress&dpr=1&h=750&w=1260";
 return "";
}
function needsVerifiedPhoto(product){
  if(!product.image)return true;
  let host="";
  try{host=new URL(product.image).hostname.toLowerCase()}catch{}
  const trustedDairyHosts=new Set(["milma.com","shop.amul.com","bbassets.com","static.wixstatic.com","tiimg.tistatic.com","goma.co.in","cdn.sanity.io"]);
  if(product.category==="Dairy & Eggs")return !trustedDairyHosts.has(host);
  return genericPhotoKeys.has(host)||(photoFamilyCounts.get(product.image)?.size||0)>1&&host!=="milma.com";
}
const translations = {
  en:{announcement:"Your neighbourhood marketplace · Coming soon to your area",tagline:"Together We Grow!",navShops:"Product catalogue",navCategories:"Categories",navPartners:"Partner with us",cart:"Cart",heroEyebrow:"LOCAL SHOPS. EVERYDAY CONVENIENCE.",heroTitle:"Your neighbourhood shops, <em>all in one place.</em>",heroText:"Discover everyday essentials from local stores around you. Shop nearby and support the businesses that make your community special.",exploreButton:"Browse catalogue <span>→</span>",howItWorks:"How it works",demoNote:"Preview experience · Central product catalogue",freshPicks:"Fresh picks",fromLocal:"From local stores",nearbyStores:"Nearby stores",communityFirst:"Community first",deliveryLocation:"YOUR DELIVERY LOCATION",chooseLocation:"Choose your area",setLocation:"Set location",browseBy:"BROWSE BY",categoriesTitle:"What do you need today?",sampleContent:"2,447+ product options",vegetables:"Vegetables",fruits:"Fruits",dairy:"Dairy & eggs",staples:"Rice & staples",bakery:"Bakery",household:"Household",spices:"Oils, spices & masalas",snacks:"Snacks & packaged foods",beverages:"Beverages",personalCare:"Personal care & beauty",babyHome:"Baby, pet & home essentials",aroundYou:"CENTRAL PRODUCT CATALOGUE",shopsTitle:"Explore the supermarket catalogue",shopsText:"Browse everyday supermarket products. Each local shop sets its own prices, stock and availability.",searchPlaceholder:"Search products, brands or categories...",allShops:"All categories",demoDisclaimer:"Central catalogue only. Each participating shop sets its own price, stock and availability.",simpleSteps:"SIMPLE STEPS",howTitle:"Local shopping, made simpler.",stepOneTitle:"Choose your area",stepOneText:"See participating stores serving your location.",stepTwoTitle:"Shop local",stepTwoText:"Explore products and add items from nearby shops.",stepThreeTitle:"Follow your order",stepThreeText:"When live ordering launches, track each shop order and its delivery.",growTogether:"GROW WITH US",partnerTitle:"A marketplace built on community.",partnerText:"Local shops and delivery partners are an important part of the RF983 Local Mart community.",forShopkeepers:"FOR LOCAL SHOPKEEPERS",shopPartnerTitle:"Bring your store online.",shopPartnerText:"Create a shop profile, manage products and stock, and view incoming orders through your shop dashboard.",shopPortal:"Shopkeeper portal <span>→</span>",forDelivery:"FOR DELIVERY PARTNERS",deliveryPartnerTitle:"Connect local orders with local people.",deliveryPartnerText:"Register your interest, set your availability and manage eligible delivery requests after approval.",deliveryPortal:"Delivery partner portal <span>→</span>",closingEyebrow:"YOUR NEIGHBOURHOOD MARKETPLACE",closingTitle:"Together, we grow stronger.",closingText:"Every local order can help support a local business.",startExploring:"Start exploring →",footerText:"A neighbourhood marketplace concept by RF983.",footerDemo:"Early preview — not accepting live orders",yourCart:"Your cart",demoTotal:"Price set by each shop",cartNote:"This preview cart does not place orders or collect payments.",gotIt:"Got it",add:"Add",added:"Added to demo cart",empty:"No matching products. Try another search.",cartEmpty:"Your cart is empty.",coming:"Coming soon",locationMessage:"Location selection will be connected in a later development stage.",shopMessage:"The shopkeeper portal will include registration, approval, store management, products, stock and incoming orders. Account creation is not enabled in this preview.",deliveryMessage:"The delivery partner portal will include registration, verification, availability and delivery requests. Account creation is not enabled in this preview.",cartShop:"Shop",remove:"Remove"},
  ml:{announcement:"നിങ്ങളുടെ അയൽപക്കത്തെ മാർക്കറ്റ്‌പ്ലേസ് · ഉടൻ നിങ്ങളുടെ പ്രദേശത്ത്",tagline:"ഒരുമിച്ച് വളരാം!",navShops:"ഉൽപ്പന്ന പട്ടിക",navCategories:"വിഭാഗങ്ങൾ",navPartners:"ഞങ്ങളോടൊപ്പം ചേരൂ",cart:"കാർട്ട്",heroEyebrow:"പ്രാദേശിക കടകൾ. ദൈനംദിന സൗകര്യം.",heroTitle:"നിങ്ങളുടെ നാട്ടിലെ കടകൾ, <em>ഒരിടത്ത്.</em>",heroText:"നിങ്ങളുടെ സമീപത്തെ കടകളിൽ നിന്ന് നിത്യോപയോഗ സാധനങ്ങൾ കണ്ടെത്തൂ. അടുത്തുള്ള കടകളിൽ നിന്ന് വാങ്ങി പ്രാദേശിക വ്യാപാരങ്ങളെ പിന്തുണയ്ക്കൂ.",exploreButton:"ഉൽപ്പന്നങ്ങൾ കാണുക <span>→</span>",howItWorks:"എങ്ങനെ പ്രവർത്തിക്കുന്നു",demoNote:"പ്രിവ്യൂ · കേന്ദ്ര ഉൽപ്പന്ന പട്ടിക",freshPicks:"പുതിയ ഉൽപ്പന്നങ്ങൾ",fromLocal:"പ്രാദേശിക കടകളിൽ നിന്ന്",nearbyStores:"സമീപത്തെ കടകൾ",communityFirst:"നാടിന് മുൻഗണന",deliveryLocation:"നിങ്ങളുടെ ഡെലിവറി സ്ഥലം",chooseLocation:"പ്രദേശം തിരഞ്ഞെടുക്കുക",setLocation:"സ്ഥലം സജ്ജമാക്കുക",browseBy:"വിഭാഗങ്ങൾ",categoriesTitle:"ഇന്ന് എന്താണ് വേണ്ടത്?",sampleContent:"2,447+ ഉൽപ്പന്ന ഓപ്ഷനുകൾ",vegetables:"പച്ചക്കറികൾ",fruits:"പഴങ്ങൾ",dairy:"പാൽ ഉൽപ്പന്നങ്ങൾ",staples:"അരി & പലവ്യഞ്ജനങ്ങൾ",bakery:"ബേക്കറി",household:"വീട്ടുപയോഗ സാധനങ്ങൾ",spices:"എണ്ണകളും മസാലകളും",snacks:"ലഘുഭക്ഷണങ്ങൾ",beverages:"പാനീയങ്ങൾ",personalCare:"വ്യക്തിഗത പരിചരണം",babyHome:"ശിശു, വളർത്തുമൃഗ, ഗൃഹോപകരണങ്ങൾ",aroundYou:"കേന്ദ്ര ഉൽപ്പന്ന പട്ടിക",shopsTitle:"സൂപ്പർമാർക്കറ്റ് ഉൽപ്പന്നങ്ങൾ",shopsText:"ദൈനംദിന ഉൽപ്പന്നങ്ങൾ തിരയൂ. ഓരോ കടയും സ്വന്തം വിലയും സ്റ്റോക്കും ലഭ്യതയും നിശ്ചയിക്കും.",searchPlaceholder:"ഉൽപ്പന്നങ്ങൾ, ബ്രാൻഡുകൾ, വിഭാഗങ്ങൾ തിരയുക...",allShops:"എല്ലാ വിഭാഗങ്ങളും",demoDisclaimer:"ഇത് കേന്ദ്ര ഉൽപ്പന്ന പട്ടികയാണ്. ഓരോ കടയും സ്വന്തം വില, സ്റ്റോക്ക്, ലഭ്യത എന്നിവ നിശ്ചയിക്കും.",simpleSteps:"ലളിതമായ ഘട്ടങ്ങൾ",howTitle:"പ്രാദേശിക ഷോപ്പിംഗ് ഇനി എളുപ്പം.",stepOneTitle:"പ്രദേശം തിരഞ്ഞെടുക്കുക",stepOneText:"നിങ്ങളുടെ സ്ഥലത്ത് സേവനം നൽകുന്ന കടകൾ കാണുക.",stepTwoTitle:"നാട്ടിൽ നിന്ന് വാങ്ങൂ",stepTwoText:"ഉൽപ്പന്നങ്ങൾ തിരഞ്ഞെടുത്ത് സമീപത്തെ കടകളിൽ നിന്ന് കാർട്ടിൽ ചേർക്കൂ.",stepThreeTitle:"ഓർഡർ പിന്തുടരുക",stepThreeText:"യഥാർത്ഥ ഓർഡറുകൾ ആരംഭിക്കുമ്പോൾ ഓരോ കടയുടെയും ഓർഡറും ഡെലിവറിയും പിന്തുടരാം.",growTogether:"ഞങ്ങളോടൊപ്പം വളരൂ",partnerTitle:"നാട്ടുകാരെ ബന്ധിപ്പിക്കുന്ന മാർക്കറ്റ്‌പ്ലേസ്.",partnerText:"പ്രാദേശിക കടകളും ഡെലിവറി പങ്കാളികളും RF983 Local Mart സമൂഹത്തിന്റെ പ്രധാന ഭാഗമാണ്.",forShopkeepers:"പ്രാദേശിക കടയുടമകൾക്ക്",shopPartnerTitle:"നിങ്ങളുടെ കട ഓൺലൈനിലാക്കൂ.",shopPartnerText:"കടയുടെ പ്രൊഫൈൽ സൃഷ്ടിക്കുക, ഉൽപ്പന്നങ്ങളും സ്റ്റോക്കും നിയന്ത്രിക്കുക, ഓർഡറുകൾ കാണുക.",shopPortal:"കടയുടമ പോർട്ടൽ <span>→</span>",forDelivery:"ഡെലിവറി പങ്കാളികൾക്ക്",deliveryPartnerTitle:"പ്രാദേശിക ഓർഡറുകൾ ജനങ്ങളിലേക്ക് എത്തിക്കൂ.",deliveryPartnerText:"താൽപ്പര്യം രജിസ്റ്റർ ചെയ്യുക, ലഭ്യത ക്രമീകരിക്കുക, അംഗീകാരത്തിന് ശേഷം ഡെലിവറി അഭ്യർത്ഥനകൾ കൈകാര്യം ചെയ്യുക.",deliveryPortal:"ഡെലിവറി പങ്കാളി പോർട്ടൽ <span>→</span>",closingEyebrow:"നിങ്ങളുടെ അയൽപക്കത്തെ മാർക്കറ്റ്‌പ്ലേസ്",closingTitle:"ഒരുമിച്ച് കൂടുതൽ ശക്തരാകാം.",closingText:"ഓരോ പ്രാദേശിക ഓർഡറും ഒരു നാട്ടുകടയെ പിന്തുണയ്ക്കാം.",startExploring:"പര്യവേക്ഷണം തുടങ്ങൂ →",footerText:"RF983-ന്റെ പ്രാദേശിക മാർക്കറ്റ്‌പ്ലേസ് ആശയം.",footerDemo:"ആദ്യ പ്രിവ്യൂ — യഥാർത്ഥ ഓർഡറുകൾ സ്വീകരിക്കുന്നില്ല",yourCart:"നിങ്ങളുടെ കാർട്ട്",demoTotal:"ഓരോ കടയും വില നിശ്ചയിക്കും",cartNote:"ഈ പ്രിവ്യൂ കാർട്ട് ഓർഡറുകളോ പേയ്‌മെന്റുകളോ സ്വീകരിക്കുന്നില്ല.",gotIt:"ശരി",add:"ചേർക്കുക",added:"മാതൃകാ കാർട്ടിൽ ചേർത്തു",empty:"പൊരുത്തപ്പെടുന്ന ഉൽപ്പന്നങ്ങളില്ല. മറ്റൊരു തിരച്ചിൽ ശ്രമിക്കൂ.",cartEmpty:"നിങ്ങളുടെ കാർട്ട് ശൂന്യമാണ്.",coming:"ഉടൻ വരുന്നു",locationMessage:"അടുത്ത വികസന ഘട്ടത്തിൽ ലൊക്കേഷൻ തിരഞ്ഞെടുക്കൽ ബന്ധിപ്പിക്കും.",shopMessage:"കടയുടമ പോർട്ടലിൽ രജിസ്ട്രേഷൻ, അംഗീകാരം, കട നിയന്ത്രണം, ഉൽപ്പന്നങ്ങൾ, സ്റ്റോക്ക്, ഓർഡറുകൾ എന്നിവ ഉണ്ടായിരിക്കും. ഈ പ്രിവ്യൂവിൽ അക്കൗണ്ട് സൃഷ്ടിക്കൽ ലഭ്യമല്ല.",deliveryMessage:"ഡെലിവറി പങ്കാളി പോർട്ടലിൽ രജിസ്ട്രേഷൻ, പരിശോധന, ലഭ്യത, ഡെലിവറി അഭ്യർത്ഥനകൾ എന്നിവ ഉണ്ടായിരിക്കും. ഈ പ്രിവ്യൂവിൽ അക്കൗണ്ട് സൃഷ്ടിക്കൽ ലഭ്യമല്ല.",cartShop:"കട",remove:"നീക്കം ചെയ്യുക"}
};
const CART_STORAGE_KEY="rf983-local-mart-demo-cart-v3";
function loadCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_STORAGE_KEY)||"[]");
    if(!Array.isArray(saved))return [];
    return saved.map(entry=>{
      const product=products.find(p=>p.id===Number(entry.id));
      const qty=Math.floor(Number(entry.qty));
      return product&&Number.isFinite(qty)&&qty>0&&qty<=99?{...product,qty}:null;
    }).filter(Boolean);
  }catch{return []}
}
let language="en",cart=loadCart(),activeCategory="all",toastTimer,visibleProductLimit=60;
function saveCart(){try{localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart.map(({id,qty})=>({id,qty}))));}catch{}}
function refreshCart(){saveCart();renderCart();renderProducts();}
const $=s=>document.querySelector(s);
const t=key=>translations[language][key]||translations.en[key]||key;
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
function renderProducts(){const query=$("#productSearch").value.trim().toLowerCase(),selectedCategory=$("#categoryFilter").value;const list=products.filter(p=>(activeCategory==="all"||p.category===activeCategory)&&(selectedCategory==="all"||p.category===selectedCategory)&&[p.baseName,p.name,p.ml,p.category,p.packSize,p.brand].join(" ").toLowerCase().includes(query));const shown=list.slice(0,visibleProductLimit);$("#productGrid").innerHTML=list.length?shown.map(p=>{const qty=cart.find(x=>x.id===p.id)?.qty||0;const title=language==="ml"&&p.ml?p.ml:(p.baseName||p.name);const verifiedPhoto=needsVerifiedPhoto(p),photo=verifiedPhoto&&p.category==="Dairy & Eggs"?dairyFallbackImage(p):p.image,hidePhoto=verifiedPhoto&&!photo;return `<article class="product-card"><div class="product-art${hidePhoto?" image-unavailable":""}"><img${hidePhoto?" hidden":""} src="${photo||""}" alt="${title}" data-product-category="${p.category}" loading="${p.id<=12?"eager":"lazy"}" decoding="async" referrerpolicy="no-referrer" data-product-search="${(p.baseName||p.name).replace(/"/g,"&quot;")}" data-product-brand="${(p.brand||"").replace(/"/g,"&quot;")}" data-generic-photo="${verifiedPhoto?"true":"false"}" data-search-pending="${hidePhoto?"true":"false"}" onerror="this.hidden=true;this.parentElement.classList.add('image-unavailable');this.parentElement.querySelector('.photo-credit')?.remove();"><span class="image-placeholder">Photo not yet verified</span><span class="product-tag">RF983 CATALOGUE</span></div><div class="product-info"><div class="product-shop">CENTRAL PRODUCT</div><h3>${title}</h3><div class="product-meta">${p.category} · ${p.packSize}</div><div class="product-bottom"><small class="shop-price-note">Price set by each shop</small>${qty? `<div class="quantity-control" aria-label="Quantity controls"><button class="quantity-button" data-change="-1" data-qty="${p.id}" aria-label="Decrease quantity">−</button><strong>${qty} × ${p.packSize}</strong><button class="quantity-button" data-change="1" data-qty="${p.id}" aria-label="Increase quantity">+</button></div>`:`<button class="add-button" data-add="${p.id}">+ Add to list</button>`}</div></div></article>`}).join("")+(list.length>visibleProductLimit?`<div class="catalogue-load-more"><button class="add-button" data-load-more>Load more products · ${list.length-visibleProductLimit} remaining</button></div>`:""):`<div class="empty-state">${t("empty")}</div>`}
/* Product-photo recovery: replace broad stock category images with relevant, credited Commons photographs. */
const commonsPhotoCache=new Map(),commonsPhotoQueue=[];
let commonsPhotoActive=0;
function cleanPhotoText(value){return String(value||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&#160;/g," ").replace(/\s+/g," ").trim();}
function photoTerms(value){return String(value||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!["the","and","with","fresh","plain","whole","adult","classic","product","food","drink","liquid","powder","packaged","brand","style","plus"].includes(w));}
function commonsCandidateScore(title,nameTerms,brandTerms){const t=String(title||"").toLowerCase().replace(/[^a-z0-9 ]/g," ");if(/logo|icon|diagram|illustration|chart|map|poster|screenshot|flag|coat of arms|packaging design|label only/i.test(title))return -99;const scoreTerms=terms=>terms.reduce((score,term)=>{const stem=term.endsWith("s")?term.slice(0,-1):term;return score+((t.includes(term)||t.includes(stem))?(term.length>4?3:1):0)},0);const nameScore=scoreTerms(nameTerms),brandScore=scoreTerms(brandTerms);const matched=nameTerms.filter(term=>{const stem=term.endsWith("s")?term.slice(0,-1):term;return t.includes(term)||t.includes(stem)}).length;const coverage=nameTerms.length?matched/nameTerms.length:0;if(nameScore<(nameTerms.length===1?1:3)||coverage<0.5||(brandTerms.length>0&&brandScore<1))return -99;return nameScore+Math.min(brandScore,3);}
async function findCommonsProductPhoto(name,brand){
 const key=(brand+" "+name).trim();
 if(commonsPhotoCache.has(key))return commonsPhotoCache.get(key);
 const brandTerms=photoTerms(brand);
 const brandWords=new Set(brandTerms);
 const nameTerms=photoTerms(name).filter(term=>!brandWords.has(term));
 if(!nameTerms.length||/\bknife\b/i.test(name))return null;
 const q=encodeURIComponent("filetype:bitmap "+key);
 const url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="+q+"&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=1000&format=json&origin=*";
 try{
  const response=await fetch(url,{headers:{"Accept":"application/json"}});
  if(!response.ok)throw new Error("Commons search unavailable");
  const data=await response.json(),pages=Object.values(data.query?.pages||{});
  const ranked=pages.map(page=>({page,score:commonsCandidateScore(page.title,nameTerms,brandTerms)})).filter(x=>x.score>0&&x.page.imageinfo?.[0]?.thumburl).sort((a,b)=>b.score-a.score);
  const best=ranked[0]?.page;
  if(!best){commonsPhotoCache.set(key,null);return null;}
  const info=best.imageinfo[0],meta=info.extmetadata||{};
  const credit=cleanPhotoText(meta.Artist?.value||meta.Credit?.value||info.user||"Wikimedia Commons contributor");
  const license=cleanPhotoText(meta.LicenseShortName?.value||"Wikimedia Commons");
  const result={url:info.thumburl,page:info.descriptionurl||("https://commons.wikimedia.org/wiki/"+encodeURIComponent(best.title.replace(/ /g,"_"))),credit,license,title:best.title};
  commonsPhotoCache.set(key,result);return result;
 }catch(error){commonsPhotoCache.set(key,null);return null;}
}
function applyCommonsPhoto(img,result){
 if(!img.isConnected)return;
 if(!result){img.hidden=true;img.dataset.searchPending="false";img.parentElement.classList.add("image-unavailable");return;}
 img.hidden=false;img.src=result.url;img.alt=img.alt||result.title;img.dataset.searchPending="false";img.classList.add("product-photo-commons");img.parentElement.classList.remove("image-unavailable");
 if(!img.parentElement.querySelector(".photo-credit")){const credit=document.createElement("a");credit.className="photo-credit";credit.href=result.page;credit.target="_blank";credit.rel="noopener noreferrer";credit.textContent="Photo: "+result.credit+" · "+result.license;credit.setAttribute("aria-label","Open photo source and licence on Wikimedia Commons");img.parentElement.appendChild(credit);}
}
function queueCommonsPhoto(img){
 if(!img||img.dataset.commonsQueued||img.dataset.genericPhoto!=="true"||img.dataset.productCategory==="Dairy & Eggs"||/\bknife\b/i.test(img.dataset.productSearch||""))return;
 img.dataset.commonsQueued="true";img.dataset.searchPending="true";commonsPhotoQueue.push(img);processCommonsPhotoQueue();
}
async function processCommonsPhotoQueue(){
 while(commonsPhotoActive<3&&commonsPhotoQueue.length){
  const img=commonsPhotoQueue.shift();if(!img?.isConnected)continue;
  commonsPhotoActive++;
  findCommonsProductPhoto(img.dataset.productSearch,img.dataset.productBrand).then(result=>applyCommonsPhoto(img,result)).finally(()=>{commonsPhotoActive--;processCommonsPhotoQueue();});
 }
}
const commonsPhotoIntersection=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){queueCommonsPhoto(entry.target);commonsPhotoIntersection.unobserve(entry.target);}}),{rootMargin:"280px"}):null;
const productPhotoMutation=typeof MutationObserver!=="undefined"?new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType!==1)return;const images=[...(node.matches?.("img[data-generic-photo='true']")?[node]:[]),...node.querySelectorAll?.("img[data-generic-photo='true']")||[]];images.forEach(img=>{if(commonsPhotoIntersection)commonsPhotoIntersection.observe(img);else queueCommonsPhoto(img);});}))):null;
if(productPhotoMutation)productPhotoMutation.observe($("#productGrid"),{childList:true,subtree:true});

function renderCart(){const count=cart.reduce((n,x)=>n+x.qty,0);$("#cartCount").textContent=count;$("#cartTotal").textContent="Set by shops";$("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div class="cart-row-main"><strong>${language==="ml"&&x.ml?x.ml:(x.baseName||x.name)}</strong><small>${x.category} · ${x.packSize} · Price set by shop</small><div class="cart-row-controls"><button class="cart-quantity-button" data-cart-qty="${x.id}" data-change="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${x.qty} × ${x.packSize}</span><button class="cart-quantity-button" data-cart-qty="${x.id}" data-change="1" aria-label="Increase quantity">+</button><button class="cart-remove" data-remove="${x.id}">${t("remove")}</button></div></div></div>`).join(""):`<p class="empty-state">${t("cartEmpty")}</p>`}
function setLanguage(next){language=next;document.documentElement.lang=next;document.body.classList.toggle("ml",next==="ml");document.querySelectorAll("[data-i18n]").forEach(el=>{const value=t(el.dataset.i18n);if(value.includes("<"))el.innerHTML=value;else el.textContent=value});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));$("#languageToggle").textContent=next==="en"?"മലയാളം":"English";renderProducts();renderCart()}
function openModal(title,message,icon="i"){$("#modalTitle").textContent=title;$("#modalText").textContent=message;$("#modalIcon").textContent=icon;$("#infoModal").classList.add("open");$("#infoModal").setAttribute("aria-hidden","false")}
function closeModal(){$("#infoModal").classList.remove("open");$("#infoModal").setAttribute("aria-hidden","true")}
$("#productGrid").addEventListener("click",e=>{if(e.target.closest("[data-load-more]")){visibleProductLimit+=60;renderProducts();return}const qtyBtn=e.target.closest("[data-qty]");if(qtyBtn){const id=Number(qtyBtn.dataset.qty),delta=Number(qtyBtn.dataset.change),item=cart.find(x=>x.id===id);if(item){item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);else item.qty=Math.min(99,item.qty)}refreshCart();return}const btn=e.target.closest("[data-add]");if(!btn)return;const p=products.find(x=>x.id===Number(btn.dataset.add));if(!p)return;const found=cart.find(x=>x.id===p.id);if(found)found.qty=Math.min(99,found.qty+1);else cart.push({...p,qty:1});refreshCart();showToast(t("added")+": "+(language==="ml"?p.ml:p.name))});
$("#cartItems").addEventListener("click",e=>{const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));refreshCart();return}const qtyBtn=e.target.closest("[data-cart-qty]");if(!qtyBtn)return;const item=cart.find(x=>x.id===Number(qtyBtn.dataset.cartQty));if(!item)return;item.qty+=Number(qtyBtn.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);else item.qty=Math.min(99,item.qty);refreshCart()});
$("#productSearch").addEventListener("input",()=>{visibleProductLimit=60;renderProducts()});$("#categoryFilter").addEventListener("change",()=>{activeCategory="all";visibleProductLimit=60;document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));renderProducts()});
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{const category=btn.dataset.category;visibleProductLimit=60;$("#categoryFilter").value="all";activeCategory=activeCategory===category?"all":category;document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("active",x.dataset.category===activeCategory));renderProducts();$("#shops").scrollIntoView({behavior:"smooth"})}));
$("#languageToggle").addEventListener("click",()=>setLanguage(language==="en"?"ml":"en"));
$("#cartButton").addEventListener("click",()=>{$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false")});
function closeCart(){$("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true")}
$("#closeCart").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#locationButton").addEventListener("click",()=>openModal(t("coming"),t("locationMessage"),"⌖"));
document.querySelectorAll(".portal-button").forEach(btn=>btn.addEventListener("click",()=>{const shop=btn.dataset.portal==="shop";openModal(t("coming"),t(shop?"shopMessage":"deliveryMessage"),shop?"S":"D")}));
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeModal));
$("#menuToggle").addEventListener("click",()=>$(".desktop-nav").classList.toggle("show"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>$(".desktop-nav").classList.remove("show")));
$("#year").textContent=new Date().getFullYear();setLanguage("en");