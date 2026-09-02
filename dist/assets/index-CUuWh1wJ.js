(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))u(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const h of t.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&u(h)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function u(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const v="modulepreload",y=function(m){return"/YachtJet/"+m},d={},b=function(c,o,u){let e=Promise.resolve();if(o&&o.length>0){let p=function(s){return Promise.all(s.map(r=>Promise.resolve(r).then(l=>({status:"fulfilled",value:l}),l=>({status:"rejected",reason:l}))))};var h=p;document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),i=n?.nonce||n?.getAttribute("nonce");e=p(o.map(s=>{if(s=y(s),s in d)return;d[s]=!0;const r=s.endsWith(".css"),l=r?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${s}"]${l}`))return;const a=document.createElement("link");if(a.rel=r?"stylesheet":v,r||(a.as="script"),a.crossOrigin="",a.href=s,i&&a.setAttribute("nonce",i),document.head.appendChild(a),r)return new Promise((g,f)=>{a.addEventListener("load",g),a.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${s}`)))})}))}function t(n){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=n,window.dispatchEvent(i),!i.defaultPrevented)throw n}return e.then(n=>{for(const i of n||[])i.status==="rejected"&&t(i.reason);return c().catch(t)})},x=`<header class="header-page">\r
  <div class="container">\r
    <nav class="nav header-nav">\r
      <a class="logo header-logo" href="./index.html">yachtjet</a>\r
      <ul class="nav-list header">\r
        <li class="nav-list-item"><a class="nav-list-link" href="#fleet">About</a></li>\r
        <li class="nav-list-item"><a class="nav-list-link" href="#yachts">Yachts</a></li>\r
        <li class="nav-list-item"><a class="nav-list-link" href="#reviews">Reviews</a></li>\r
      </ul>\r
    </nav>\r
    <ul class="social-list header">\r
      <li class="social-item"><a class="social-link" href="https://www.instagram.com/" target="_blank"><svg class="social-icon" width="19" height="19"><use href="./images/icons.svg#icon-instagram"></use></svg></a></li>\r
      <li class="social-item"><a class="social-link" href="https://www.youtube.com/" target="_blank"><svg class="social-icon" width="19" height="19"><use href="./images/icons.svg#icon-youtube"></use></svg></a></li>\r
      <li class="social-item"><a class="social-link" href="https://www.facebook.com/" target="_blank"><svg class="social-icon" width="19" height="19"><use href="./images/icons.svg#icon-facebook"></use></svg></a></li>\r
    </ul>\r
    <button type="button" data-menu-open class="burger-btn"><svg class="icon-burger" width="28" height="28"><use href="./images/icons.svg#icon-burger"></use></svg></button>\r
  </div>\r
</header>\r
`,w=`<div class="mobile-menu" data-menu id="mobileMenu">\r
  <div class="mobile-menu-top">\r
    <a class="logo mobile-logo" href="./index.html">yachtjet</a>\r
    <button class="mobile-close-btn" data-menu-close type="button"><svg class="icon-close" width="16" height="16"><use href="./images/icons.svg#icon-close"></use></svg></button>\r
  </div>\r
  <div class="mobile-menu-center">\r
    <a class="mobile-menu-link" href="#fleet">About</a>\r
    <a class="mobile-menu-link" href="#yachts">Yachts</a>\r
    <a class="mobile-menu-link" href="#reviews">Reviews</a>\r
  </div>\r
  <ul class="mobile-social">\r
    <li><a class="social-link" href="https://www.instagram.com/" target="_blank"><svg class="social-icon" width="24" height="24"><use href="./images/icons.svg#icon-instagram"></use></svg></a></li>\r
    <li><a class="social-link" href="https://www.youtube.com/" target="_blank"><svg class="social-icon" width="24" height="24"><use href="./images/icons.svg#icon-youtube"></use></svg></a></li>\r
    <li><a class="social-link" href="https://www.facebook.com/" target="_blank"><svg class="social-icon" width="24" height="24"><use href="./images/icons.svg#icon-facebook"></use></svg></a></li>\r
  </ul>\r
</div>\r
`,k=`<section class="main-section">\r
  <div class="container">\r
    <h1 class="main-title">Explore the High Seas with Our Luxury Yacht Rentals</h1>\r
    <p class="main-descr">Experience the freedom and luxury of yachting on the open seas. Choose from our top-of-the-line yachts and embark on an unforgettable journey surrounded by breathtaking views and state-of-the-art amenities.</p>\r
    <a href="#rentyacht" class="main-btn">Yacht rental</a>\r
  </div>\r
</section>\r
`,j=`<section id="fleet" class="yachtjet-section">\r
  <div class="yachtjet-info">\r
    <h2 class="yachtjet-title">YachtJet fleet is here to take you on the ultimate adventure</h2>\r
    <div class="yachtjet-about">\r
      <h3 class="jachtjet-paragraph-title">From spacious decks to state-of-the-art technology, our yachts are designed to provide the perfect blend of luxury and functionality.</h3>\r
      <p class="jachtjet-paragraph-descr">Take a look at our selection below and choose the yacht that matches your needs and preferences. No matter which yacht you choose, our experienced crew will ensure that your journey is smooth and enjoyable. Book now and get ready for an unforgettable adventure on the high seas.</p>\r
    </div>\r
  </div>\r
  <picture>\r
    <source srcset="./images/yachtjet-fleet.png 1x, ./images/yachtjet-fleet@2x.png 2x" media="(min-width: 1440px)" />\r
    <source srcset="./images/yachtjet-fleet-desc1280.png 1x, ./images/yachtjet-fleet@2x-desc1280.png 2x" media="(min-width: 1280px)" />\r
    <source srcset="./images/yachtjet-fleet-tab.png 1x, ./images/yachtjet-fleet@2x-tab.png 2x" media="(min-width: 768px)" />\r
    <source srcset="./images/yachtjet-fleet-mob.png 1x, ./images/yachtjet-fleet@2x-mob.png 2x" media="(max-width: 767px)" />\r
    <img src="./images/yachtjet-fleet-mob.png" alt="YachtJet fleet" />\r
  </picture>\r
</section>\r
`,_=`<section id="yachts" class="section">\r
  <div class="container dreamyacht-container">\r
    <h2 class="dreamyacht-main-title">Choose your dream yacht and sail away into the sunset</h2>\r
    <ul class="dreamyacht-list">\r
      <li class="dreamyacht-item">\r
        <picture><source srcset="./images/arrow.png 1x, ./images/arrow@2x.png 2x" media="(min-width: 1440px)" /><source srcset="./images/arrow-desc1280.png 1x, ./images/arrow@2x-desc1280.png 2x" media="(min-width: 1280px)" /><source srcset="./images/arrow-tab.png 1x, ./images/arrow@2x-tab.png 2x" media="(min-width: 768px)" /><source srcset="./images/arrow-mob.png 1x, ./images/arrow@2x-mob.png 2x" media="(max-width: 767px)" /><img src="./images/arrow-mob.png" alt="Arrow yacht" /></picture>\r
        <div class="dreamyacht-clasification"><h3 class="dreamyacht-title">Arrow</h3><p class="dreamyacht-type">Luxury yachts</p></div>\r
        <ul class="dreamyacht-details-list"><li><p>length</p><p>48m(155ft)</p></li><li><p>builder</p><p>Admiral</p></li><li><p>built</p><p>2021</p></li><li><p>guests</p><p>11 in 5 cabins</p></li><li><p>price</p><p>€33,500,000</p></li></ul>\r
      </li>\r
      <li class="dreamyacht-item">\r
        <picture><source srcset="./images/benneti-oazis.png 1x, ./images/benneti-oazis@2x.png 2x" media="(min-width: 1440px)" /><source srcset="./images/benneti-oazis-desc1280.png 1x, ./images/benneti-oazis@2x-desc1280.png 2x" media="(min-width: 1280px)" /><source srcset="./images/benneti-oazis-tab.png 1x, ./images/benneti-oazis@2x-tab.png 2x" media="(min-width: 768px)" /><img src="./images/benneti-oazis-tab.png" alt="Benetti Oazis yacht" /></picture>\r
        <div class="dreamyacht-clasification"><h3 class="dreamyacht-title">Benetti Oazis...</h3><p class="dreamyacht-type">Luxury yachts</p></div>\r
        <ul class="dreamyacht-details-list"><li><p>length</p><p>41m (133ft)</p></li><li><p>shipyard</p><p>Benetti</p></li><li><p>built</p><p>2025</p></li><li><p>guests</p><p>10 in 5 cabins</p></li><li><p>price</p><p>€23,210,000</p></li></ul>\r
      </li>\r
      <li class="dreamyacht-item">\r
        <picture><source srcset="./images/belle-anna.png 1x, ./images/belle-anna@2x.png 2x" media="(min-width: 1440px)" /><source srcset="./images/belle-anna-desc1280.png 1x, ./images/belle-anna@2x-desc1280.png 2x" media="(min-width: 1280px)" /><img src="./images/belle-anna-desc1280.png" alt="Belle Anna yacht" /></picture>\r
        <div class="dreamyacht-clasification"><h3 class="dreamyacht-title">Belle Anna</h3><p class="dreamyacht-type">Luxury yachts</p></div>\r
        <ul class="dreamyacht-details-list"><li><p>length</p><p>50m(155ft)</p></li><li><p>shipyard</p><p>Isa</p></li><li><p>built</p><p>2012</p></li><li><p>guests</p><p>12 in 6 cabins</p></li><li><p>price</p><p>€21,000,000</p></li></ul>\r
      </li>\r
    </ul>\r
    <a href="#rentyacht" class="dreamyacht-btn">Yacht rental</a>\r
  </div>\r
</section>\r
`,A=`<section class="section">\r
  <div class="container activities-container">\r
    <ol class="activities-list">\r
      <li class="activities-list-item"><p class="activities-list-descr">Swimming and water sports: try your hand at water skiing</p></li>\r
      <li class="activities-list-item"><p class="activities-list-descr">Fishing: try to catch your own dinner</p></li>\r
      <li class="activities-list-item"><p class="activities-list-descr">Sightseeing tours: take a shore or island tour, enjoy the views and sunsets from the water</p></li>\r
      <li class="activities-list-item"><p class="activities-list-descr">Rest and relaxation: read a book or listen to music while enjoying the outdoor atmosphere.</p></li>\r
    </ol>\r
    <picture>\r
      <source srcset="./images/activities.png 1x, ./images/activities@2x.png 2x" media="(min-width: 1440px)" />\r
      <source srcset="./images/activities-desc1280.png 1x, ./images/activities@2x-desc1280.png 2x" media="(min-width: 1280px)" />\r
      <source srcset="./images/activities-tab.png 1x, ./images/activities@2x-tab.png 2x" media="(min-width: 768px)" />\r
      <source srcset="./images/activities-mob.png 1x, ./images/activities@2x-mob.png 2x" media="(max-width: 767px)" />\r
      <img src="./images/activities-mob.png" alt="Activities" />\r
    </picture>\r
  </div>\r
</section>\r
`,E=`<section id="rentyacht" class="section">\r
  <div class="container rentyacht-container">\r
    <picture>\r
      <source srcset="./images/rentyacht.png 1x, ./images/rentyacht@2x.png 2x" media="(min-width: 1440px)" />\r
      <source srcset="./images/rentyacht-desc1280.png 1x, ./images/rentyacht@2x-desc1280.png 2x" media="(min-width: 1280px)" />\r
      <source srcset="./images/rentyacht-tab.png 1x, ./images/rentyacht@2x-tab.png 2x" media="(min-width: 768px)" />\r
      <source srcset="./images/rentyacht-mob.png 1x, ./images/rentyacht@2x-mob.png 2x" media="(max-width: 767px)" />\r
      <img src="./images/rentyacht-mob.png" alt="Rent a yacht" />\r
    </picture>\r
    <div class="form-container">\r
      <h2 class="rentyacht-title">Rent a yacht now</h2>\r
      <form class="rentyacht-form">\r
        <label for="fullname"><input class="input-form" type="text" name="fullname" id="fullname" placeholder="Full name" required /></label>\r
        <label for="email"><input class="input-form" type="email" name="email" id="email" placeholder="Email" required /></label>\r
        <label for="phone"><input class="input-form" type="tel" name="phone" id="phone" placeholder="Phone number" required /></label>\r
        <label for="comment"><textarea class="textarea-form" name="comment" id="comment" placeholder="Comment"></textarea></label>\r
        <button class="form-btn" type="submit">Send</button>\r
      </form>\r
    </div>\r
  </div>\r
</section>\r
`,L=`<section id="reviews" class="section">\r
  <div class="container team-section-container">\r
    <h2 class="team-title">YachtJet take pride in providing the best possible service and experience to our customers</h2>\r
    <p class="team-descr">Our customers have enjoyed unforgettable moments on our yachts. Don't just take our word for it - read on to find out what they have to say about their journey with us.</p>\r
    <ul class="team-list">\r
      <li class="team-list-item"><picture><source srcset="./images/john.png 1x, ./images/john@2x.png 2x" /><img src="./images/john.png" alt="John Wax" /></picture><h3 class="team-name">John Wax</h3><p class="team-info">I rented the Lagoon 620 with my family for a week-long vacation and it was the best decision ever. The yacht was spacious, comfortable, and luxurious, and the crew took care of everything.</p></li>\r
      <li class="team-list-item"><picture><source srcset="./images/victoria.png 1x, ./images/victoria@2x.png 2x" /><img src="./images/victoria.png" alt="Victoria Romashenko" /></picture><h3 class="team-name">Victoria Romashenko</h3><p class="team-info">The Sunseeker Manhattan 66 was the perfect choice for our romantic getaway. The yacht was beautifully designed, with all the amenities we needed, and the crew was attentive and friendly.</p></li>\r
      <li class="team-list-item"><picture><source srcset="./images/ihor.png 1x, ./images/ihor@2x.png 2x" /><img src="./images/ihor.png" alt="Ihor Trachuk" /></picture><h3 class="team-name">Ihor Trachuk</h3><p class="team-info">The Azimut 80 was the most luxurious yacht I've ever been on. The cabins were spacious and elegant, and the outdoor areas were perfect for relaxing and entertaining. Worth every penny!</p></li>\r
    </ul>\r
  </div>\r
</section>\r
`,P=`<footer class="section footer-section">\r
  <div class="container footer-container">\r
    <div class="footer-contacts">\r
      <nav class="nav footer-nav"><a class="logo footer-logo" href="./index.html">yachtjet</a><ul class="nav-list footer"><li class="nav-list-item"><a class="nav-list-link footer-link" href="#fleet">About</a></li><li class="nav-list-item"><a class="nav-list-link footer-link" href="#yachts">Yachts</a></li><li class="nav-list-item"><a class="nav-list-link footer-link" href="#reviews">Reviews</a></li></ul></nav>\r
      <ul class="social-list footer-list"><li class="social-item"><a class="social-link" href="https://www.instagram.com/" target="_blank"><svg class="social-icon footer-icon" width="24" height="24"><use href="./images/icons.svg#icon-instagram"></use></svg></a></li><li class="social-item"><a class="social-link" href="https://www.youtube.com/" target="_blank"><svg class="social-icon footer-icon" width="24" height="24"><use href="./images/icons.svg#icon-youtube"></use></svg></a></li><li class="social-item"><a class="social-link" href="https://www.facebook.com/" target="_blank"><svg class="social-icon footer-icon" width="24" height="24"><use href="./images/icons.svg#icon-facebook"></use></svg></a></li></ul>\r
    </div>\r
    <div class="footer-info"><p class="footer-text">No matter which yacht you choose, our experienced crew will ensure that your journey is smooth and enjoyable.</p><ul class="footer-brand"><li class="footer-brand-item"><p class="footer-brand-text">2023. Yacht Adventures</p></li><li class="footer-brand-item"><p class="footer-brand-text">Privacy Police</p></li></ul></div>\r
  </div>\r
</footer>\r
`;document.querySelector("#app").innerHTML=`
	${x}
	${w}
	<main>
		${k}
		${j}
		${_}
		${A}
		${E}
		${L}
	</main>
	${P}
`;b(()=>import("./menu-CyizxsKN.js"),[]);
