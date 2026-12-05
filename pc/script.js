const translations = {
  es: {
    langBtnBanner: '🌐 Idioma: Español',
    langBtnGame: '🌐 ES / EN',
    level1Btn: '🧩 Nivel 1: Gabinete',
    nextLevelBtn: '⏭ Siguiente nivel',
    badge: '🤖 APRENDE JUGANDO',
    bannerTitle: 'MI PRIMERA PC',
    bannerSubtitle: 'Arma primero el gabinete y luego avanza al siguiente nivel para armar la computadora de escritorio completa.',
    startBtn: '▶ Empecemos con el juego',
    configBtn: '⚙️ Configuración',
    backBannerBtn: '🏠 Portada',
    resetBtn: 'Reiniciar nivel',
    configHeading: 'Configuración del Juego',
    optHints: 'Mostrar descripciones de espacios y ranuras',
    optStrict: 'Modo estricto (aviso si sueltas en el lugar incorrecto)',
    gameTitle: 'MI PRIMERA PC - APRENDE JUGANDO',
    gameSubtitle: 'Arrastra cada componente desde la bandeja hacia su lugar correcto',
    caseTitle: 'Nivel 1: Gabinete PC',
    desktopTitle: 'Siguiente Nivel: Computadora de Escritorio',
    trayTitle1: 'Bandeja de Componentes',
    trayTitle2: 'Equipos de Escritorio',
    deskSurface: '🪵 Escritorio — Conecta monitor, torre, teclado, mouse y parlantes',
    progress: (done, total, lvl) => `Nivel ${lvl} — Completados: ${done} / ${total}`,
    initialCongrats: '¡Listo para armar! Arrastra tu primer componente.',
    initialConceptPrefix: 'Concepto del componente:',
    initialConceptBody: 'Aquí aparecerá una explicación breve cada vez que instales una pieza correctamente.',
    installedTag: 'Instalado correctamente',
    alreadyOccupied: (slot) => `Este espacio (${slot}) ya tiene su componente instalado.`,
    wrongSlot: (slot) => `¡Casi! Eso no corresponde a "${slot}". Intenta colocarlo en su lugar correcto.`,
    level1Complete: '🎉 ¡Nivel 1 completado! Ya puedes presionar "Siguiente nivel" para armar la computadora de escritorio.',
    finalWinMessage: 'lo lograstes',
    finalWinConcept: '¡Felicitaciones! Armaste tanto el gabinete interno como la computadora de escritorio completa.',
    resetCongrats: '¡Nivel reiniciado! Arrastra un componente para comenzar.',
    conceptPrefix: (label) => `¿Qué es ${label}?`,
    guideTitle: '🖥️ Cómo se arma una Computadora de Escritorio y Conceptos',
    guideSteps: [
      '<strong>Ubica el monitor:</strong> Colócalo centrado en el escritorio a la altura de tus ojos y conéctalo a la torre (cable HDMI/DisplayPort) y a la corriente.',
      '<strong>Coloca la torre / gabinete:</strong> Ponla en un lugar ventilado sobre o junto al escritorio para que circule bien el aire.',
      '<strong>Acomoda teclado y mouse:</strong> Pon el teclado al frente y el mouse a un lado cómodo de tu mano dominante (USB o inalámbrico).',
      '<strong>Conecta los parlantes:</strong> Ubícalos a los lados para escuchar el audio del sistema.',
      '<strong>Enciende y verifica:</strong> Conecta los cables de energía y presiona el botón de encendido de la torre y del monitor.'
    ],
    slots: {
      cpu: { title: 'Zócalo CPU', hint: 'Coloca aquí el procesador' },
      ram: { title: 'Ranuras RAM', hint: 'Coloca aquí la memoria RAM' },
      gpu: { title: 'Ranura PCIe (GPU)', hint: 'Coloca aquí la tarjeta gráfica' },
      storage: { title: 'Ranura M.2 / SSD', hint: 'Coloca aquí el almacenamiento' },
      psu: { title: 'Bahía Fuente de Poder', hint: 'Coloca aquí la fuente (PSU)' },
      cooler: { title: 'Refrigeración (Cooler)', hint: 'Coloca aquí el disipador/ventilador' },
      monitor: { title: 'Área del Monitor', hint: 'Coloca aquí la pantalla' },
      speakers: { title: 'Lados del Escritorio', hint: 'Coloca aquí los parlantes' },
      keyboard: { title: 'Frente del Escritorio', hint: 'Coloca aquí el teclado' },
      mouse: { title: 'Zona del Mouse', hint: 'Coloca aquí el ratón/mouse' },
      tower: { title: 'Torre / Gabinete', hint: 'Coloca aquí la CPU / torre armada' }
    },
    parts: {
      cpu: {
        partLabel: '🧠 Procesador (CPU)',
        congrats: '¡Felicidades! Instalaste el Procesador (CPU) en su zócalo.',
        concept: 'Es el "cerebro" de la computadora: interpreta instrucciones, realiza cálculos y coordina las tareas principales del sistema.'
      },
      ram: {
        partLabel: '⚡ Memoria RAM',
        congrats: '¡Excelente trabajo! Colocaste la Memoria RAM en sus ranuras.',
        concept: 'Almacena de forma temporal y ultrarrápida los datos y programas que estás usando en este momento para que la PC responda con fluidez.'
      },
      gpu: {
        partLabel: '🎮 Tarjeta Gráfica (GPU)',
        congrats: '¡Genial! Montaste la Tarjeta Gráfica (GPU) en la ranura PCIe.',
        concept: 'Se encarga de procesar y renderizar imágenes, videos, animaciones y gráficos complejos (muy importante en videojuegos y diseño).'
      },
      storage: {
        partLabel: '💾 Almacenamiento SSD',
        congrats: '¡Muy bien! Conectaste el Almacenamiento SSD.',
        concept: 'Guarda de forma permanente tu sistema operativo, archivos, fotos y programas incluso cuando apagas la computadora.'
      },
      psu: {
        partLabel: '🔌 Fuente de Poder (PSU)',
        congrats: '¡Fantástico! Instalaste la Fuente de Poder (PSU).',
        concept: 'Transforma la corriente eléctrica de la pared en voltajes estables y seguros para alimentar cada componente interno del gabinete.'
      },
      cooler: {
        partLabel: '❄️ Disipador / Cooler',
        congrats: '¡Bravo! Colocaste el sistema de refrigeración (Cooler).',
        concept: 'Ayuda a disipar el calor generado por los componentes (especialmente la CPU) para mantener temperaturas seguras y evitar sobrecalentamientos.'
      },
      monitor: {
        partLabel: '🖥️ Monitor',
        congrats: '¡Felicidades! Colocaste el Monitor en el escritorio.',
        concept: 'Dispositivo de salida visual que muestra la interfaz gráfica, textos, videos y programas de la computadora.'
      },
      tower: {
        partLabel: '🗄️ Torre / Gabinete',
        congrats: '¡Excelente! Ubicaste la Torre / Gabinete en el escritorio.',
        concept: 'Estructura que protege y alberga los componentes internos (CPU, RAM, GPU, SSD y fuente de poder) y facilita su ventilación.'
      },
      keyboard: {
        partLabel: '⌨️ Teclado',
        congrats: '¡Muy bien! Colocaste el Teclado al frente del escritorio.',
        concept: 'Periférico de entrada con teclas alfanuméricas, símbolos y atajos para escribir y controlar el sistema.'
      },
      mouse: {
        partLabel: '🖱️ Mouse',
        congrats: '¡Genial! Colocaste el Mouse en su zona de trabajo.',
        concept: 'Periférico apuntador que permite mover el cursor, seleccionar elementos, arrastrar objetos y hacer clic en pantalla.'
      },
      speakers: {
        partLabel: '🔊 Parlantes',
        congrats: '¡Fantástico! Colocaste los Parlantes a los lados.',
        concept: 'Dispositivos de salida de audio que convierten señales eléctricas en sonido para música, alertas, clases o videojuegos.'
      }
    }
  },
  en: {
    langBtnBanner: '🌐 Language: English',
    langBtnGame: '🌐 ES / EN',
    level1Btn: '🧩 Level 1: Case',
    nextLevelBtn: '⏭ Next Level',
    badge: '🤖 LEARN BY PLAYING',
    bannerTitle: 'MY FIRST PC',
    bannerSubtitle: 'Build the PC case first and then move to the next level to assemble the full desktop computer.',
    startBtn: '▶ Let’s Start the Game',
    configBtn: '⚙️ Settings',
    backBannerBtn: '🏠 Title Screen',
    resetBtn: 'Reset Level',
    configHeading: 'Game Settings',
    optHints: 'Show slot and area descriptions',
    optStrict: 'Strict mode (alert when dropping in the wrong place)',
    gameTitle: 'MY FIRST PC - LEARN BY PLAYING',
    gameSubtitle: 'Drag each component from the tray to its right place',
    caseTitle: 'Level 1: PC Case',
    desktopTitle: 'Next Level: Desktop Computer',
    trayTitle1: 'Parts Tray',
    trayTitle2: 'Desktop Equipment',
    deskSurface: '🪵 Desk — Connect monitor, tower, keyboard, mouse and speakers',
    progress: (done, total, lvl) => `Level ${lvl} — Completed: ${done} / ${total}`,
    initialCongrats: 'Ready to build! Drag your first component.',
    initialConceptPrefix: 'Component concept:',
    initialConceptBody: 'A short explanation will appear here whenever you install a part correctly.',
    installedTag: 'Installed properly',
    alreadyOccupied: (slot) => `This spot (${slot}) already has its item installed.`,
    wrongSlot: (slot) => `Almost! That does not belong in "${slot}". Try placing it in its right spot.`,
    level1Complete: '🎉 Level 1 completed! Click "Next Level" to build the desktop computer.',
    finalWinMessage: 'lo lograstes',
    finalWinConcept: 'Congratulations! You built both the internal PC case and the full desktop computer.',
    resetCongrats: 'Level reset! Drag a component to start.',
    conceptPrefix: (label) => `What is ${label}?`,
    guideTitle: '🖥️ How to Assemble a Desktop Computer & Concepts',
    guideSteps: [
      '<strong>Position the monitor:</strong> Center it on the desk at eye level and connect it to the tower (HDMI/DisplayPort) and power.',
      '<strong>Place the tower / case:</strong> Set it in a ventilated spot on or beside the desk for good airflow.',
      '<strong>Arrange keyboard and mouse:</strong> Place the keyboard in front and the mouse beside your dominant hand (wired or wireless).',
      '<strong>Connect the speakers:</strong> Place them on the sides to hear system audio.',
      '<strong>Power on and check:</strong> Plug in power cables and press the power buttons on the tower and monitor.'
    ],
    slots: {
      cpu: { title: 'CPU Socket', hint: 'Place the processor here' },
      ram: { title: 'RAM Slots', hint: 'Place the RAM memory here' },
      gpu: { title: 'PCIe Slot (GPU)', hint: 'Place the graphics card here' },
      storage: { title: 'M.2 / SSD Slot', hint: 'Place the storage drive here' },
      psu: { title: 'Power Supply Bay', hint: 'Place the power supply (PSU) here' },
      cooler: { title: 'Cooling (Cooler)', hint: 'Place the heatsink/fan here' },
      monitor: { title: 'Monitor Area', hint: 'Place the screen here' },
      speakers: { title: 'Desk Sides', hint: 'Place the speakers here' },
      keyboard: { title: 'Front of Desk', hint: 'Place the keyboard here' },
      mouse: { title: 'Mouse Area', hint: 'Place the mouse here' },
      tower: { title: 'Tower / Case', hint: 'Place the built PC tower here' }
    },
    parts: {
      cpu: {
        partLabel: '🧠 Processor (CPU)',
        congrats: 'Congratulations! You installed the Processor (CPU) into its socket.',
        concept: 'It is the "brain" of the computer: it interprets instructions, performs calculations, and coordinates main system tasks.'
      },
      ram: {
        partLabel: '⚡ RAM Memory',
        congrats: 'Great job! You placed the RAM Memory into its slots.',
        concept: 'It temporarily and rapidly stores data and active programs so your PC runs smoothly.'
      },
      gpu: {
        partLabel: '🎮 Graphics Card (GPU)',
        congrats: 'Awesome! You mounted the Graphics Card (GPU) in the PCIe slot.',
        concept: 'It processes and renders images, videos, animations, and complex graphics (essential for gaming and design).'
      },
      storage: {
        partLabel: '💾 SSD Storage',
        congrats: 'Well done! You connected the SSD Storage.',
        concept: 'It permanently stores your operating system, files, photos, and apps even when the PC is powered off.'
      },
      psu: {
        partLabel: '🔌 Power Supply (PSU)',
        congrats: 'Fantastic! You installed the Power Supply (PSU).',
        concept: 'It converts wall power into steady, safe voltages to feed every internal component inside the case.'
      },
      cooler: {
        partLabel: '❄️ Heatsink / Cooler',
        congrats: 'Bravo! You installed the cooling system (Cooler).',
        concept: 'It helps dissipate heat generated by components (especially the CPU) to keep temperatures safe and prevent overheating.'
      },
      monitor: {
        partLabel: '🖥️ Monitor',
        congrats: 'Congratulations! You placed the Monitor on the desk.',
        concept: 'Visual output device that displays the graphical interface, text, videos, and computer programs.'
      },
      tower: {
        partLabel: '🗄️ Tower / Case',
        congrats: 'Great! You placed the Tower / Case on the desk.',
        concept: 'Enclosure that protects and houses internal components (CPU, RAM, GPU, SSD, and PSU) and supports airflow.'
      },
      keyboard: {
        partLabel: '⌨️ Keyboard',
        congrats: 'Well done! You placed the Keyboard in front of the desk.',
        concept: 'Input peripheral with alphanumeric keys, symbols, and shortcuts to type and control the system.'
      },
      mouse: {
        partLabel: '🖱️ Mouse',
        congrats: 'Awesome! You placed the Mouse in its work area.',
        concept: 'Pointing peripheral used to move the cursor, select items, drag objects, and click on screen.'
      },
      speakers: {
        partLabel: '🔊 Speakers',
        congrats: 'Fantastic! You placed the Speakers on the sides.',
        concept: 'Audio output devices that convert electrical signals into sound for music, alerts, classes, or games.'
      }
    }
  }
};

const level1Keys = ['cpu', 'ram', 'gpu', 'storage', 'psu', 'cooler'];
const level2Keys = ['monitor', 'tower', 'keyboard', 'mouse', 'speakers'];

let currentLang = 'es';
let currentLevel = 1;
let lastInstalledType = null;
let isFinalWin = false;
const installedParts = new Set();

const startBanner = document.getElementById('start-banner');
const gameScreen = document.getElementById('game-screen');
const level1View = document.getElementById('level-1-view');
const level2View = document.getElementById('level-2-view');

const btnStartGame = document.getElementById('btn-start-game');
const btnOpenConfig = document.getElementById('btn-open-config');
const btnToggleLang = document.getElementById('btn-toggle-lang');
const btnGameLang = document.getElementById('btn-game-lang');
const btnBackBanner = document.getElementById('btn-back-banner');
const btnLevel1 = document.getElementById('btn-level-1');
const btnNextLevel = document.getElementById('btn-next-level');
const configDrawer = document.getElementById('config-drawer');
const optHints = document.getElementById('opt-hints');
const optStrict = document.getElementById('opt-strict');

const parts = document.querySelectorAll('.draggable-part');
const dropZones = document.querySelectorAll('.drop-zone');
const congratsMessage = document.getElementById('congrats-message');
const conceptBox = document.getElementById('concept-box');
const progressText = document.getElementById('progress-text');
const resetBtn = document.getElementById('reset-btn');

function t() {
  return translations[currentLang];
}

function getLevelKeys(lvl = currentLevel) {
  return lvl === 1 ? level1Keys : level2Keys;
}

function getLevelDoneCount(lvl = currentLevel) {
  return getLevelKeys(lvl).filter((k) => installedParts.has(k)).length;
}

function updateProgress() {
  const keys = getLevelKeys();
  progressText.textContent = t().progress(getLevelDoneCount(), keys.length, currentLevel);
}

function applyHintsSetting() {
  const showHints = optHints.checked;
  document.querySelectorAll('.slot-hint').forEach((hintEl) => {
    hintEl.style.display = showHints ? 'block' : 'none';
  });
}

function renderZoneContent(zone) {
  const type = zone.dataset.accept;
  const slotData = t().slots[type];

  if (installedParts.has(type)) {
    const partData = t().parts[type];
    zone.classList.add('correct');
    zone.innerHTML = `✅ ${partData.partLabel}<br><small>${t().installedTag}</small>`;
  } else {
    zone.classList.remove('correct');
    zone.innerHTML = `
      <span class="slot-title">${slotData.title}</span>
      <small class="slot-hint">${slotData.hint}</small>
    `;
    applyHintsSetting();
  }
}

function renderGuideSection() {
  const dict = t();
  document.getElementById('guide-title').textContent = dict.guideTitle;
  document.getElementById('guide-steps').innerHTML = dict.guideSteps
    .map((step) => `<li>${step}</li>`)
    .join('');

  document.getElementById('desktop-concepts-grid').innerHTML = level2Keys
    .map((key) => {
      const item = dict.parts[key];
      return `
        <div class="concept-card">
          <strong>${item.partLabel}</strong>
          ${item.concept}
        </div>
      `;
    })
    .join('');
}

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = currentLang;

  btnToggleLang.textContent = dict.langBtnBanner;
  btnGameLang.textContent = dict.langBtnGame;
  btnLevel1.textContent = dict.level1Btn;
  btnNextLevel.textContent = dict.nextLevelBtn;
  document.querySelector('.banner-badge').textContent = dict.badge;
  document.getElementById('banner-title').textContent = dict.bannerTitle;
  document.getElementById('banner-subtitle').textContent = dict.bannerSubtitle;
  btnStartGame.textContent = dict.startBtn;
  btnOpenConfig.textContent = dict.configBtn;
  btnBackBanner.textContent = dict.backBannerBtn;
  resetBtn.textContent = dict.resetBtn;
  document.getElementById('config-heading').textContent = dict.configHeading;
  document.getElementById('opt-hints-label').textContent = dict.optHints;
  document.getElementById('opt-strict-label').textContent = dict.optStrict;
  document.getElementById('game-title').textContent = dict.gameTitle;
  document.getElementById('game-subtitle').textContent = dict.gameSubtitle;
  document.getElementById('case-title').textContent = dict.caseTitle;
  document.getElementById('desktop-title').textContent = dict.desktopTitle;
  document.getElementById('tray-title-1').textContent = dict.trayTitle1;
  document.getElementById('tray-title-2').textContent = dict.trayTitle2;
  document.getElementById('desk-surface-label').textContent = dict.deskSurface;

  parts.forEach((part) => {
    const type = part.dataset.type;
    part.textContent = dict.parts[type].partLabel;
  });

  dropZones.forEach((zone) => renderZoneContent(zone));
  renderGuideSection();
  updateProgress();

  if (isFinalWin) {
    congratsMessage.classList.remove('error');
    congratsMessage.classList.add('final-win');
    congratsMessage.textContent = dict.finalWinMessage;
    conceptBox.innerHTML = `<strong>${dict.conceptPrefix('PC Completa')}</strong> ${dict.finalWinConcept}`;
  } else if (lastInstalledType && dict.parts[lastInstalledType]) {
    const partInfo = dict.parts[lastInstalledType];
    congratsMessage.classList.remove('error', 'final-win');
    congratsMessage.textContent = partInfo.congrats;
    conceptBox.innerHTML = `<strong>${dict.conceptPrefix(partInfo.partLabel)}</strong> ${partInfo.concept}`;
  } else if (getLevelDoneCount() === 0) {
    congratsMessage.classList.remove('error', 'final-win');
    congratsMessage.textContent = dict.initialCongrats;
    conceptBox.innerHTML = `<strong>${dict.initialConceptPrefix}</strong> ${dict.initialConceptBody}`;
  }
}

function switchLevel(lvl) {
  currentLevel = lvl;
  isFinalWin = false;
  congratsMessage.classList.remove('final-win', 'error');

  if (lvl === 1) {
    level1View.classList.remove('hidden');
    level2View.classList.add('hidden');
  } else {
    level1View.classList.add('hidden');
    level2View.classList.remove('hidden');
  }

  updateProgress();
  congratsMessage.textContent = t().initialCongrats;
  conceptBox.innerHTML = `<strong>${t().initialConceptPrefix}</strong> ${t().initialConceptBody}`;
}

function toggleLanguage() {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  applyLanguage();
}

btnStartGame.addEventListener('click', () => {
  startBanner.classList.add('hidden');
  gameScreen.classList.remove('hidden');
});

btnBackBanner.addEventListener('click', () => {
  gameScreen.classList.add('hidden');
  startBanner.classList.remove('hidden');
});

btnOpenConfig.addEventListener('click', () => {
  configDrawer.classList.toggle('hidden');
});

btnLevel1.addEventListener('click', () => switchLevel(1));
btnNextLevel.addEventListener('click', () => switchLevel(2));

btnToggleLang.addEventListener('click', toggleLanguage);
btnGameLang.addEventListener('click', toggleLanguage);
optHints.addEventListener('change', applyHintsSetting);

parts.forEach((part) => {
  part.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', part.dataset.type);
  });
});

dropZones.forEach((zone) => {
  const slotName = () => t().slots[zone.dataset.accept].title;

  zone.addEventListener('dragover', (e) => {
    if (installedParts.has(zone.dataset.accept)) return;
    e.preventDefault();
    zone.classList.add('hovered');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('hovered');
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('hovered');

    const acceptedType = zone.dataset.accept;
    if (installedParts.has(acceptedType)) {
      congratsMessage.classList.remove('error', 'final-win');
      congratsMessage.textContent = t().alreadyOccupied(slotName());
      return;
    }

    const draggedType = e.dataTransfer.getData('text/plain');
    const draggedPart = document.getElementById(`part-${draggedType}`);

    if (draggedType === acceptedType && t().parts[draggedType]) {
      const info = t().parts[draggedType];
      installedParts.add(draggedType);
      lastInstalledType = draggedType;

      renderZoneContent(zone);
      if (draggedPart) {
        draggedPart.style.display = 'none';
      }
      updateProgress();

      const levelDone = getLevelDoneCount();
      const levelTotal = getLevelKeys().length;

      conceptBox.innerHTML = `<strong>${t().conceptPrefix(info.partLabel)}</strong> ${info.concept}`;

      if (currentLevel === 2 && levelDone === levelTotal) {
        isFinalWin = true;
        congratsMessage.classList.remove('error');
        congratsMessage.classList.add('final-win');
        congratsMessage.textContent = t().finalWinMessage;
      } else if (currentLevel === 1 && levelDone === levelTotal) {
        isFinalWin = false;
        congratsMessage.classList.remove('error', 'final-win');
        congratsMessage.textContent = `${info.congrats} ${t().level1Complete}`;
      } else {
        isFinalWin = false;
        congratsMessage.classList.remove('error', 'final-win');
        congratsMessage.textContent = info.congrats;
      }
    } else {
      zone.classList.add('wrong');
      setTimeout(() => zone.classList.remove('wrong'), 450);

      congratsMessage.classList.remove('final-win');
      congratsMessage.classList.add('error');
      congratsMessage.textContent = t().wrongSlot(slotName());

      if (optStrict.checked) {
        alert(t().wrongSlot(slotName()));
      }
    }
  });
});

resetBtn.addEventListener('click', () => {
  const keys = getLevelKeys();
  keys.forEach((key) => {
    installedParts.delete(key);
    const partEl = document.getElementById(`part-${key}`);
    if (partEl) {
      partEl.style.display = 'block';
    }
    const zoneEl = document.getElementById(`zone-${key}`);
    if (zoneEl) {
      zoneEl.classList.remove('hovered', 'wrong', 'correct');
      renderZoneContent(zoneEl);
    }
  });

  isFinalWin = false;
  lastInstalledType = null;
  updateProgress();

  congratsMessage.classList.remove('error', 'final-win');
  congratsMessage.textContent = t().resetCongrats;
  conceptBox.innerHTML = `<strong>${t().initialConceptPrefix}</strong> ${t().initialConceptBody}`;
});

applyLanguage();