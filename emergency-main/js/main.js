/*const hals = document.querySelector("#markatHotspot");*/

/****** instruction forside*******/

/***** Markathotspot *****/
console.log(document.querySelector("#markatHotspot"));

document.querySelector("#markatHotspot").addEventListener("mouseover", mouseOverHead);
document.querySelector("#markatHotspot").addEventListener("mouseout", mouseOutHead);
document.querySelector("#markatHotspot").addEventListener("click", clickHead);

function mouseOverHead() {
  console.log("mouseOverHead");
  document.querySelector("#markatHotspot").style.fill = "lightpink";
}

function mouseOutHead() {
  console.log("mouseOutHead");
  document.querySelector("#markatHotspot").style.fill = "lightblue";
}

function clickHead() {
  console.log("clickHead");
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");

  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");
  document.querySelector("#requirement").addEventListener("animationend", cleanup);

  document.querySelector(".info-text > h2").textContent = "Markering";
  document.querySelector("#efficiency").innerHTML = "<h3>2. Forslag: Underret andre om din laktoseintolerance</h3>";
  document.querySelector("#requirement").innerHTML = "<p> Du kan markere din intolerance med et klistermærke i panden, et halsbånd eller en t-shirt, hvorpå der står.. Jeg er laktoseintolerant!</p>";
}

function cleanup() {
  console.log("cleanup");
  document.querySelector("#requirement").removeEventListener("animationend", cleanup);

  document.querySelector("#efficiency").classList.remove("fadeIn");
  document.querySelector("#requirement").classList.remove("fadeIn");
}
/***** Faengselhotspot *****/
console.log(document.querySelector("#fængselHotspot"));

document.querySelector("#fængselHotspot").addEventListener("mouseover", mouseOverFaengsel);
document.querySelector("#fængselHotspot").addEventListener("mouseout", mouseOutFaengsel);
document.querySelector("#fængselHotspot").addEventListener("click", clickfaengsel);

function mouseOverFaengsel() {
  console.log("mouseOverFaengsel");
  document.querySelector("#fængselHotspot").style.fill = "lightpink";
}
function mouseOutFaengsel() {
  console.log("mouseOutFaengsel");
  document.querySelector("#fængselHotspot").style.fill = "lightblue";
}

function clickfaengsel() {
  console.log("clickfaengsel");
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");

  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");
  document.querySelector("#requirement").addEventListener("animationend", cleanup);

  document.querySelector(".info-text > h2").textContent = "Fængselscelle";
  document.querySelector("#efficiency").innerHTML = "<h3>1. Forslag: Sæt koen i fængsel</h3>";
  document.querySelector("#requirement").innerHTML = "<p> Løsningen kan være, at du forsøger, at sætte koen i fængsel. Her undgår du at mælkeproduktionen fortsætter, men i stedet bliver erstattet af andre produkter såsom vegansk ost, havredrik osv. Derfor er der i mindre grad risiko for, at du indtager mælkeprodukter. </p>";
}

/***** blehotspot *****/
console.log(document.querySelector("#bleHotspot"));

document.querySelector("#bleHotspot").addEventListener("mouseover", mouseOverBle);
document.querySelector("#bleHotspot").addEventListener("mouseout", mouseOutBle);
document.querySelector("#bleHotspot").addEventListener("click", clickble);

function mouseOverBle() {
  console.log("mouseOverBle");
  document.querySelector("#bleHotspot").style.fill = "lightpink";
}
function mouseOutBle() {
  console.log("mouseOutBle");
  document.querySelector("#bleHotspot").style.fill = "lightblue";
}

function clickble() {
  console.log("clickble");
  document.querySelector("#efficiency").classList.remove("hide");
  document.querySelector("#efficiency").classList.add("fadeIn");

  document.querySelector("#requirement").classList.remove("hide");
  document.querySelector("#requirement").classList.add("fadeIn");
  document.querySelector("#requirement").addEventListener("animationend", cleanup);

  document.querySelector(".info-text>h2").textContent = "Ble";
  document.querySelector("#efficiency").innerHTML = "<h3>3. Forslag: Tag ble på</h3>";
  document.querySelector("#requirement").innerHTML = "<p>Laktosen kan give utrolig meget luft i maven, som selfølgelig stille dig i en uheldig situation. Ved at gå med ble kan du komme ubelegeligheden i forkøbet.</p>";
}
