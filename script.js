(() => {
const $=id=>document.getElementById(id);
const screenImage=$("screenImage"), closeAlert=$("closeAlert"), openGallery=$("openGallery"), openCamera=$("openCamera"), returnProduct=$("returnProduct"), galleryUI=$("galleryUI"), cameraUI=$("cameraUI"), cameraBack=$("cameraBack"), previousImage=$("previousImage"), currentImage=$("currentImage"), nextImage=$("nextImage"), galleryCount=$("galleryCount"), previousArrow=$("previousArrow"), nextArrow=$("nextArrow"), chargerOverlay=$("chargerOverlay"), hint=$("hint");
const screens={normal:"assets/iphone-normal.png",alert:"assets/low-battery-alert.png",low:"assets/low-battery-product.png"};
const gallery=[{src:"assets/gallery/front.png",alt:"Vista frontal de la Epiphone Les Paul"},{src:"assets/gallery/back.png",alt:"Vista trasera de la Epiphone Les Paul"},{src:"assets/gallery/side.png",alt:"Vista lateral de la Epiphone Les Paul"}];
let activeIndex=0,swipeStartX=null,state="normal";
function hideHotspots(){[closeAlert,openGallery,openCamera,returnProduct].forEach(el=>el.style.display="none")}
function showScreen(nextState){
 state=nextState;hideHotspots();galleryUI.style.display="none";cameraUI.style.display="none";chargerOverlay.style.display="none";screenImage.style.display="block";
 if(screens[nextState]){screenImage.src=screens[nextState];screenImage.alt=({normal:"Producto con opción de realidad aumentada",alert:"Aviso de batería baja del iPhone",low:"Producto con opción de vista previa 2D"})[nextState]}
 if(nextState==="alert")closeAlert.style.display="block";
 if(nextState==="low")openGallery.style.display="block";
 if(nextState==="normal")openCamera.style.display="block";
 if(nextState==="gallery"){screenImage.src="assets/gallery-reference.png";galleryUI.style.display="block";returnProduct.style.display="block";renderGallery()}
 if(nextState==="camera"){screenImage.style.display="none";cameraUI.style.display="block";hint.textContent="Cámara de Realidad Aumentada. Pulsa «Volver» para regresar al producto."}
}
function renderGallery(){const prev=(activeIndex-1+gallery.length)%gallery.length,next=(activeIndex+1)%gallery.length;previousImage.src=gallery[prev].src;previousImage.alt=gallery[prev].alt;currentImage.src=gallery[activeIndex].src;currentImage.alt=gallery[activeIndex].alt;nextImage.src=gallery[next].src;nextImage.alt=gallery[next].alt;galleryCount.textContent=`${activeIndex+1} / ${gallery.length}`}
function moveGallery(direction){activeIndex=(activeIndex+direction+gallery.length)%gallery.length;renderGallery()}
closeAlert.addEventListener("click",()=>showScreen("low"));
openGallery.addEventListener("click",()=>{activeIndex=0;showScreen("gallery");hint.textContent="Desliza las imágenes o utiliza las flechas para cambiar de vista."});
previousArrow.addEventListener("click",e=>{e.stopPropagation();moveGallery(-1)});nextArrow.addEventListener("click",e=>{e.stopPropagation();moveGallery(1)});
function returnToProduct(){showScreen("low");hint.textContent="Vista 2D disponible. Cuando conectes el cargador, Atajos abrirá la versión normal."}
returnProduct.addEventListener("click",returnToProduct);
openCamera.addEventListener("click",()=>showScreen("camera"));cameraBack.addEventListener("click",()=>{showScreen("normal");hint.textContent="Has vuelto a la ficha del producto."});
const galleryTrack=$("galleryTrack");
galleryTrack.addEventListener("touchstart",e=>{swipeStartX=e.changedTouches[0].clientX},{passive:true});
galleryTrack.addEventListener("touchend",e=>{if(swipeStartX===null)return;const delta=e.changedTouches[0].clientX-swipeStartX;if(Math.abs(delta)>28)moveGallery(delta<0?1:-1);swipeStartX=null},{passive:true});
let pointerStartX=null;galleryTrack.addEventListener("pointerdown",e=>{pointerStartX=e.clientX});galleryTrack.addEventListener("pointerup",e=>{if(pointerStartX===null)return;const delta=e.clientX-pointerStartX;if(Math.abs(delta)>28)moveGallery(delta<0?1:-1);pointerStartX=null});galleryTrack.addEventListener("pointercancel",()=>pointerStartX=null);
document.addEventListener("keydown",e=>{if(state!=="gallery")return;if(e.key==="ArrowRight")moveGallery(1);if(e.key==="ArrowLeft")moveGallery(-1);if(e.key==="Escape")returnToProduct()});
// Atajos abre esta misma página con ?battery=low o ?battery=normal.
// La página no puede leer por sí sola el nivel real de batería en Safari iOS.
const batteryMode=new URLSearchParams(window.location.search).get("battery");
if(batteryMode==="low"){
 showScreen("alert");
 hint.textContent="Batería baja detectada por la automatización de Atajos.";
}else{
 showScreen("normal");
 hint.textContent="Modo normal. Atajos activará el aviso cuando la batería baje del umbral.";
}
})();