const menuToggle=document.querySelector(".menu-toggle");const navLinks=document.querySelector(".nav-links");if(menuToggle&&navLinks){menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("active");menuToggle.setAttribute("aria-expanded",open?"true":"false");menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu")})}document.querySelectorAll(".nav-links a").forEach(link=>{link.addEventListener("click",()=>{navLinks?.classList.remove("active");menuToggle?.setAttribute("aria-expanded","false");menuToggle?.setAttribute("aria-label","Open menu")})});const revealItems=document.querySelectorAll("section,.article");const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("visible")})},{threshold:0});revealItems.forEach(item=>{item.classList.add("reveal");observer.observe(item)});
/* Key-action tracking for Google Analytics */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]'); if(!a||typeof gtag!=='function')return;
  var h=a.getAttribute('href')||'', page=location.pathname;
  if(/Firas-Baklouti-Executive-Profile\.pdf$/i.test(h)) gtag('event','profile_download',{file_name:'Executive Profile PDF',page_location_path:page});
  else if(/linkedin\.com\/in\/firasbaklouti/i.test(h)) gtag('event','linkedin_profile_click',{page_location_path:page});
  else if(/^mailto:/i.test(h)) gtag('event','email_click',{page_location_path:page});
  else if(/^tel:|wa\.me/i.test(h)) gtag('event','phone_click',{page_location_path:page});
},true);
