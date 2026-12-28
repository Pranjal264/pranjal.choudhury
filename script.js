/* Shared interactions: image viewer, rotating intro line, and mobile navigation. */
(function(){
 const roles=["a budding physicist","an amateur coder","a football enthusiast","a Nerd"];let roleIndex=0;
 function openProfileModal(){const m=document.getElementById("profileModal");if(m)m.style.display="flex"}function closeProfileModal(){const m=document.getElementById("profileModal");if(m)m.style.display="none"}
 window.openProfileModal=openProfileModal;window.closeProfileModal=closeProfileModal;
 const dynamicText=document.getElementById("dynamic-text");if(dynamicText)window.setInterval(function(){roleIndex=(roleIndex+1)%roles.length;dynamicText.textContent=roles[roleIndex]},2600);
 const images=Array.from(document.querySelectorAll(".about-pic"));let currentIndex=0;const imageModal=document.getElementById("imageModal"),modalImage=document.getElementById("modalImage");
 function openModal(index){if(!imageModal||!modalImage||!images.length)return;currentIndex=index;imageModal.style.display="flex";modalImage.src=images[currentIndex].src;modalImage.alt=images[currentIndex].alt||"Selected photograph"}
 function closeModal(){if(imageModal)imageModal.style.display="none"}function navigateModal(direction){if(!modalImage||!images.length)return;currentIndex=(currentIndex+direction+images.length)%images.length;modalImage.src=images[currentIndex].src;modalImage.alt=images[currentIndex].alt||"Selected photograph"}
 window.openModal=openModal;window.closeModal=closeModal;window.navigateModal=navigateModal;
 document.addEventListener("keydown",function(e){if(imageModal&&imageModal.style.display==="flex"){if(e.key==="ArrowRight")navigateModal(1);if(e.key==="ArrowLeft")navigateModal(-1);if(e.key==="Escape")closeModal()}const pm=document.getElementById("profileModal");if(pm&&pm.style.display==="flex"&&e.key==="Escape")closeProfileModal()});
 const toggle=document.querySelector(".nav-toggle"),list=document.getElementById("primary-navigation");if(toggle&&list){toggle.addEventListener("click",function(){const expanded=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!expanded));toggle.setAttribute("aria-label",expanded?"Open navigation":"Close navigation");list.classList.toggle("is-open",!expanded)});list.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");list.classList.remove("is-open")})})}
})();
