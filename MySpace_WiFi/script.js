(() => {
  const screen = document.getElementById("screen");
  const scanButton = document.getElementById("scanButton");
  const spacesButton = document.getElementById("spacesButton");
  const weakAlertActions = document.getElementById("weakAlertActions");
  const offlineAlertActions = document.getElementById("offlineAlertActions");
  const toast = document.getElementById("toast");
  const scanLayer = document.getElementById("scanLayer");
  const progressFill = document.getElementById("progressFill");
  const progressPercent = document.getElementById("progressPercent");

  const screens = {
    normal: "assets/normal.png",
    weakAlert: "assets/weak-alert.png",
    weak: "assets/weak-state.png",
    offlineAlert: "assets/offline-alert.png",
    offline: "assets/offline-state.png"
  };

  let state = "normal";
  let weakToOfflineTimer = null;
  let toastTimer = null;
  let scanAnimation = null;
  let offlineDelayTimer = null;

  function setState(next) {
    state = next;
    screen.src = screens[next];
    screen.alt = ({
      normal: "MySpace con conexión normal",
      weakAlert: "Aviso de conexión débil",
      weak: "MySpace con conexión débil",
      offlineAlert: "Aviso sin conexión a Internet",
      offline: "MySpace sin conexión a Internet"
    })[next];

    weakAlertActions.classList.toggle("active", next === "weakAlert");
    offlineAlertActions.classList.toggle("active", next === "offlineAlert");
    scanLayer.classList.toggle("active", next === "scanning");
    scanLayer.setAttribute("aria-hidden", next === "scanning");

    // El escaneo solo puede iniciarse con conexión normal o débil.
    scanButton.style.display = (next === "normal" || next === "weak") ? "block" : "none";
    scanButton.disabled = !(next === "normal" || next === "weak");
    spacesButton.style.display = next === "scanning" ? "none" : "block";
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 1900);
  }

  function dismissWeakAlert() {
    if (state !== "weakAlert") return;
    setState("weak");
    // Cuatro segundos después de entrar en el estado de cobertura baja,
    // aparece el aviso de pérdida total de conexión.
    weakToOfflineTimer = window.setTimeout(() => {
      if (state === "weak") setState("offlineAlert");
    }, 4000);
  }

  function dismissOfflineAlert() {
    if (state !== "offlineAlert") return;
    window.clearTimeout(weakToOfflineTimer);
    setState("offline");
  }

  document.getElementById("weakContinue").addEventListener("click", dismissWeakAlert);
  document.getElementById("weakClose").addEventListener("click", dismissWeakAlert);
  document.getElementById("offlineClose").addEventListener("click", dismissOfflineAlert);
  document.getElementById("offlineSpaces").addEventListener("click", () => {
    dismissOfflineAlert();
    showToast("Puedes consultar tus espacios guardados.");
  });

  function runWeakConnectionScan() {
    if (state !== "weak") return;
    window.clearTimeout(weakToOfflineTimer);
    window.clearTimeout(offlineDelayTimer);
    window.cancelAnimationFrame(scanAnimation);
    setState("scanning");
    progressFill.style.width = "0%";
    progressPercent.textContent = "0 %";

    const duration = 5000;
    const start = performance.now();
    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const percent = Math.round(progress * 100);
      progressFill.style.width = percent + "%";
      progressPercent.textContent = percent + " %";
      if (progress < 1) {
        scanAnimation = window.requestAnimationFrame(animate);
      } else {
        // El escaneo termina y se vuelve a la pantalla de MySpace con cobertura baja.
        setState("weak");
        // Tras volver, se conserva la pausa antes de perder totalmente la conexión.
        offlineDelayTimer = window.setTimeout(() => {
          if (state === "weak") setState("offlineAlert");
        }, 4000);
      }
    }
    scanAnimation = window.requestAnimationFrame(animate);
  }

  scanButton.addEventListener("click", () => {
    if (state === "normal") showToast("Iniciando escaneo del espacio…");
    if (state === "weak") runWeakConnectionScan();
  });

  spacesButton.addEventListener("click", () => {
    if (state === "offline") showToast("Mostrando tus espacios guardados.");
    else showToast("Abriendo Mis Espacios…");
  });

  // Atajos puede abrir esta página con ?wifi=offline o ?wifi=normal.
  // Estos parámetros fuerzan el estado para la demostración.
  // Sin parámetro se conserva la simulación original con temporizadores.
  const wifiMode = new URLSearchParams(window.location.search).get("wifi");

  if (wifiMode === "offline") {
    // Atajos fuerza primero el aviso visible; al cerrarlo se muestra
    // el estado de MySpace sin conexión.
    setState("offlineAlert");
  } else if (wifiMode === "normal") {
    setState("normal");
  } else if (wifiMode === "weak") {
    setState("weak");
    showToast("Conexión débil");
  } else {
    // Secuencia inicial original: pantalla normal durante 2,5 segundos.
    setState("normal");
    window.setTimeout(() => {
      if (state === "normal") setState("weakAlert");
    }, 2500);
  }
})();
