/**
 * WANGAN MIDNIGHT: MAXIMUM ACCELERATION - MOBILE JDM EDITION (ENHANCED RENDERING)
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d', { alpha: false });

const WIDTH = 480;
const HEIGHT = 850;

const bgm = document.getElementById('bgm');
if (bgm) bgm.volume = 0.3;

const CAR_DATA = [
    // ==========================================
    // ASIA (40+ Cars)
    // ==========================================
    { region: 'ASIA', name: 'NISSAN SKYLINE GT-R (BNR32)', color: '#1f2421', w: 34, l: 74, topSpeed: 280, accel: 140, handling: 520 },
    { region: 'ASIA', name: 'NISSAN FAIRLADY Z (S30 "Devil Z")', color: '#090a0f', w: 32, l: 72, topSpeed: 310, accel: 150, handling: 470 },
    { region: 'ASIA', name: 'TOYOTA SUPRA RZ (JZA80)', color: '#ff0033', w: 35, l: 76, topSpeed: 295, accel: 155, handling: 450 },
    { region: 'ASIA', name: 'MAZDA RX-7 SPIRIT R (FD3S)', color: '#ffffff', w: 33, l: 70, topSpeed: 275, accel: 145, handling: 550 },
    { region: 'ASIA', name: 'NISSAN GT-R NISMO (R35)', color: '#2b2d42', w: 36, l: 78, topSpeed: 330, accel: 190, handling: 540 },
    { region: 'ASIA', name: 'HONDA NSX-R (NA2)', color: '#ff0033', w: 33, l: 72, topSpeed: 285, accel: 145, handling: 570 },
    { region: 'ASIA', name: 'SUBARU IMPREZA WRX STI (GC8)', color: '#1d3557', w: 33, l: 72, topSpeed: 265, accel: 150, handling: 530 },
    { region: 'ASIA', name: 'MITSUBISHI LANCER EVOLUTION VI', color: '#ffffff', w: 33, l: 72, topSpeed: 270, accel: 155, handling: 520 },
    { region: 'ASIA', name: 'TOYOTA GR SUPRA (A90)', color: '#111111', w: 35, l: 74, topSpeed: 290, accel: 165, handling: 480 },
    { region: 'ASIA', name: 'MAZDA RX-8 SPIRIT R', color: '#ff0033', w: 34, l: 72, topSpeed: 260, accel: 135, handling: 530 },
    { region: 'ASIA', name: 'NISSAN SILVIA S15 SPEC-R', color: '#ffffff', w: 32, l: 70, topSpeed: 260, accel: 140, handling: 560 },
    { region: 'ASIA', name: 'TOYOTA AE86 TRUENO', color: '#ffffff', w: 30, l: 66, topSpeed: 230, accel: 120, handling: 600 },
    { region: 'ASIA', name: 'LEXUS LFA', color: '#ffffff', w: 34, l: 74, topSpeed: 325, accel: 180, handling: 560 },
    { region: 'ASIA', name: 'NISSAN SKYLINE GT-R (BCNR33)', color: '#1d3557', w: 34, l: 75, topSpeed: 285, accel: 145, handling: 510 },
    { region: 'ASIA', name: 'NISSAN SKYLINE GT-R (BNR34 V-Spec)', color: '#111111', w: 34, l: 74, topSpeed: 290, accel: 150, handling: 530 },
    { region: 'ASIA', name: 'SUBARU BRZ STI', color: '#ff0033', w: 32, l: 70, topSpeed: 250, accel: 130, handling: 580 },
    { region: 'ASIA', name: 'TOYOTA GR86', color: '#ffffff', w: 32, l: 70, topSpeed: 250, accel: 130, handling: 580 },
    { region: 'ASIA', name: 'MITSUBISHI LANCER EVOLUTION X', color: '#ff0033', w: 34, l: 74, topSpeed: 280, accel: 160, handling: 500 },
    { region: 'ASIA', name: 'HONDA S2000 (AP2)', color: '#121217', w: 32, l: 68, topSpeed: 260, accel: 140, handling: 590 },
    { region: 'ASIA', name: 'NISSAN 370Z NISMO', color: '#ffffff', w: 34, l: 72, topSpeed: 280, accel: 155, handling: 490 },
    { region: 'ASIA', name: 'TOYOTA MR2 GT (SW20)', color: '#ff0033', w: 32, l: 68, topSpeed: 260, accel: 140, handling: 510 },
    { region: 'ASIA', name: 'MAZDA MX-5 MIATA (ND)', color: '#111111', w: 30, l: 64, topSpeed: 230, accel: 110, handling: 620 },
    { region: 'ASIA', name: 'NISSAN STAGEA 260RS', color: '#ffffff', w: 35, l: 80, topSpeed: 270, accel: 140, handling: 450 },
    { region: 'ASIA', name: 'HONDA CIVIC TYPE R (EK9)', color: '#ffffff', w: 31, l: 66, topSpeed: 240, accel: 130, handling: 580 },
    { region: 'ASIA', name: 'HONDA CIVIC TYPE R (FK8)', color: '#ff0033', w: 33, l: 72, topSpeed: 272, accel: 150, handling: 540 },
    { region: 'ASIA', name: 'TOYOTA CHASER TOURER V (JZX100)', color: '#121217', w: 35, l: 77, topSpeed: 275, accel: 145, handling: 480 },
    { region: 'ASIA', name: 'NISSAN CEFIRO (A31)', color: '#333333', w: 34, l: 76, topSpeed: 260, accel: 135, handling: 490 },
    { region: 'ASIA', name: 'NISSAN 180SX (RPS13)', color: '#000000', w: 32, l: 70, topSpeed: 255, accel: 135, handling: 540 },
    { region: 'ASIA', name: 'SUBARU IMPREZA WRX STI (GVB)', color: '#ffffff', w: 33, l: 73, topSpeed: 275, accel: 155, handling: 510 },
    { region: 'ASIA', name: 'MITSUBISHI LANCER EVOLUTION IX', color: '#ff0033', w: 33, l: 72, topSpeed: 275, accel: 160, handling: 520 },
    { region: 'ASIA', name: 'TOYOTA CELICA GT-FOUR (ST205)', color: '#121217', w: 33, l: 71, topSpeed: 260, accel: 140, handling: 520 },
    { region: 'ASIA', name: 'HYUNDAI GENESIS COUPE 3.8', color: '#ff0033', w: 34, l: 74, topSpeed: 260, accel: 140, handling: 470 },
    { region: 'ASIA', name: 'HYUNDAI I30 N', color: '#ffffff', w: 32, l: 70, topSpeed: 250, accel: 140, handling: 530 },
    { region: 'ASIA', name: 'KIA STINGER GT', color: '#111111', w: 36, l: 80, topSpeed: 270, accel: 155, handling: 440 },
    { region: 'ASIA', name: 'NISSAN PULSER GTI-R (RNN14)', color: '#ff0033', w: 30, l: 62, topSpeed: 250, accel: 145, handling: 550 },
    { region: 'ASIA', name: 'TOYOTA SOARER 2.5GT-T (JZZ30)', color: '#ffffff', w: 36, l: 80, topSpeed: 270, accel: 140, handling: 430 },
    { region: 'ASIA', name: 'ISUZU VEHI CROSS', color: '#121217', w: 33, l: 70, topSpeed: 245, accel: 130, handling: 490 },
    { region: 'ASIA', name: 'AUTOZAM AZ-1', color: '#ff0033', w: 26, l: 52, topSpeed: 210, accel: 110, handling: 650 },
    { region: 'ASIA', name: 'SUZUKI CAPPUCCINO', color: '#ffffff', w: 26, l: 54, topSpeed: 215, accel: 115, handling: 640 },
    { region: 'ASIA', name: 'DAIHATSU COPEN SPORT', color: '#111111', w: 27, l: 56, topSpeed: 200, accel: 100, handling: 620 },
    { region: 'ASIA', name: 'NISSAN LEAF NISMO RC', color: '#ff0033', w: 34, l: 74, topSpeed: 280, accel: 200, handling: 580 },

    // ==========================================
    // AMERICAS (40+ Cars)
    // ==========================================
    { region: 'AMERICAS', name: 'DODGE VIPER SRT-10', color: '#111111', w: 36, l: 78, topSpeed: 315, accel: 170, handling: 410 },
    { region: 'AMERICAS', name: 'CHEVROLET CORVETTE Z06 (C6)', color: '#ff0033', w: 35, l: 76, topSpeed: 320, accel: 175, handling: 450 },
    { region: 'AMERICAS', name: 'FORD MUSTANG SHELBY GT500', color: '#ffffff', w: 36, l: 80, topSpeed: 310, accel: 180, handling: 400 },
    { region: 'AMERICAS', name: 'CHEVROLET CAMARO ZL1', color: '#121217', w: 36, l: 79, topSpeed: 315, accel: 185, handling: 410 },
    { region: 'AMERICAS', name: 'DODGE CHALLENGER SRT HELLCAT', color: '#ff0033', w: 38, l: 84, topSpeed: 320, accel: 190, handling: 360 },
    { region: 'AMERICAS', name: 'FORD GT (2006 Heritage)', color: '#ffffff', w: 35, l: 74, topSpeed: 330, accel: 185, handling: 490 },
    { region: 'AMERICAS', name: 'TESLA MODEL S PLAID', color: '#111111', w: 36, l: 81, topSpeed: 322, accel: 210, handling: 420 },
    { region: 'AMERICAS', name: 'CHEVROLET CORVETTE STINGRAY (C8)', color: '#ff0033', w: 35, l: 76, topSpeed: 312, accel: 175, handling: 480 },
    { region: 'AMERICAS', name: 'PONTIAC TRANS AM GTO (1969)', color: '#ffffff', w: 37, l: 82, topSpeed: 270, accel: 155, handling: 350 },
    { region: 'AMERICAS', name: 'FORD GT40 MK II', color: '#121217', w: 34, l: 72, topSpeed: 300, accel: 165, handling: 460 },
    { region: 'AMERICAS', name: 'SALEEN S7 TWIN TURBO', color: '#ff0033', w: 35, l: 77, topSpeed: 350, accel: 195, handling: 480 },
    { region: 'AMERICAS', name: 'VECTOR W8', color: '#ffffff', w: 36, l: 80, topSpeed: 338, accel: 185, handling: 390 },
    { region: 'AMERICAS', name: 'HENNESSEY VENOM GT', color: '#111111', w: 35, l: 78, topSpeed: 400, accel: 220, handling: 380 },
    { region: 'AMERICAS', name: 'SSC ULTIMATE AERO', color: '#ff0033', w: 35, l: 78, topSpeed: 410, accel: 225, handling: 370 },
    { region: 'AMERICAS', name: 'CHEVROLET CORVETTE ZR1 (C7)', color: '#ffffff', w: 35, l: 77, topSpeed: 340, accel: 190, handling: 460 },
    { region: 'AMERICAS', name: 'DODGE VIPER ACR', color: '#ff0033', w: 36, l: 78, topSpeed: 305, accel: 175, handling: 530 },
    { region: 'AMERICAS', name: 'FORD MUSTANG BOSS 302', color: '#121217', w: 35, l: 78, topSpeed: 280, accel: 160, handling: 440 },
    { region: 'AMERICAS', name: 'CHEVROLET CHEVELLE SS 454', color: '#ffffff', w: 37, l: 84, topSpeed: 265, accel: 160, handling: 320 },
    { region: 'AMERICAS', name: 'PLYMOUTH HEMI CUDA', color: '#ff0033', w: 37, l: 82, topSpeed: 270, accel: 165, handling: 330 },
    { region: 'AMERICAS', name: 'BUICK GNX', color: '#111111', w: 35, l: 78, topSpeed: 275, accel: 160, handling: 400 },
    { region: 'AMERICAS', name: 'CADILLAC CTS-V', color: '#ffffff', w: 36, l: 80, topSpeed: 300, accel: 175, handling: 440 },
    { region: 'AMERICAS', name: 'CHEVROLET EL CAMINO SS', color: '#ff0033', w: 36, l: 82, topSpeed: 250, accel: 140, handling: 340 },
    { region: 'AMERICAS', name: 'PANOZ ESPIRIT GT', color: '#121217', w: 35, l: 76, topSpeed: 290, accel: 165, handling: 500 },
    { region: 'AMERICAS', name: 'MOSLER MT900S', color: '#ffffff', w: 34, l: 75, topSpeed: 310, accel: 180, handling: 510 },
    { region: 'AMERICAS', name: 'JEEP GRAND CHEROKEE TRACKHAWK', color: '#ff0033', w: 37, l: 80, topSpeed: 290, accel: 180, handling: 360 },
    { region: 'AMERICAS', name: 'RAM 1500 TRX', color: '#111111', w: 39, l: 87, topSpeed: 250, accel: 160, handling: 300 },
    { region: 'AMERICAS', name: 'FORD F-150 RAPTOR R', color: '#ffffff', w: 38, l: 86, topSpeed: 250, accel: 155, handling: 310 },
    { region: 'AMERICAS', name: 'CHEVROLET SILVERADO SS', color: '#ff0033', w: 37, l: 84, topSpeed: 245, accel: 145, handling: 330 },
    { region: 'AMERICAS', name: 'DELOREAN DMC-12', color: '#ffffff', w: 33, l: 71, topSpeed: 220, accel: 110, handling: 450 },
    { region: 'AMERICAS', name: 'FORD FOCUS RS', color: '#121217', w: 32, l: 70, topSpeed: 265, accel: 145, handling: 530 },
    { region: 'AMERICAS', name: 'FORD FIESTA ST', color: '#ff0033', w: 30, l: 64, topSpeed: 240, accel: 135, handling: 550 },
    { region: 'AMERICAS', name: 'CHEVROLET COPO COUPE', color: '#ffffff', w: 35, l: 78, topSpeed: 290, accel: 190, handling: 350 },
    { region: 'AMERICAS', name: 'CHRYSLER ME FOUR-TWELVE', color: '#111111', w: 36, l: 78, topSpeed: 399, accel: 215, handling: 480 },
    { region: 'AMERICAS', name: 'LOLA T70 CAN-AM', color: '#ff0033', w: 36, l: 76, topSpeed: 310, accel: 185, handling: 500 },
    { region: 'AMERICAS', name: 'FORD FALCON XB GT', color: '#ffffff', w: 36, l: 80, topSpeed: 260, accel: 150, handling: 340 },
    { region: 'AMERICAS', name: 'APOLLO INTENSA EMOZIONE', color: '#121217', w: 36, l: 78, topSpeed: 335, accel: 195, handling: 540 },
    { region: 'AMERICAS', name: 'FORD MUSTANG MACH-E GT', color: '#ff0033', w: 36, l: 78, topSpeed: 250, accel: 175, handling: 440 },
    { region: 'AMERICAS', name: 'RIVIAN R1T', color: '#ffffff', w: 38, l: 84, topSpeed: 230, accel: 170, handling: 350 },
    { region: 'AMERICAS', name: 'GMC HUMMER EV', color: '#111111', w: 40, l: 87, topSpeed: 220, accel: 180, handling: 280 },
    { region: 'AMERICAS', name: 'LOCAL MOTORS RALLY FIGHTER', color: '#ff0033', w: 36, l: 78, topSpeed: 230, accel: 130, handling: 400 },

    // ==========================================
    // EUROPE (40+ Cars)
    // ==========================================
    { region: 'EUROPE', name: 'PORSCHE 911 GT2 (993)', color: '#ffffff', w: 34, l: 70, topSpeed: 295, accel: 175, handling: 530 },
    { region: 'EUROPE', name: 'FERRARI F40 COMPETIZIONE', color: '#ff0033', w: 36, l: 74, topSpeed: 324, accel: 185, handling: 500 },
    { region: 'EUROPE', name: 'LAMBORGHINI COUNTACH LP5000', color: '#111111', w: 36, l: 76, topSpeed: 310, accel: 170, handling: 410 },
    { region: 'EUROPE', name: 'BMW M3 GTR (E46)', color: '#ffffff', w: 34, l: 72, topSpeed: 290, accel: 160, handling: 560 },
    { region: 'EUROPE', name: 'MERCEDES-BENZ SLS AMG', color: '#ff0033', w: 36, l: 78, topSpeed: 317, accel: 175, handling: 460 },
    { region: 'EUROPE', name: 'BUGATTI VEYRON 16.4', color: '#121217', w: 37, l: 80, topSpeed: 407, accel: 230, handling: 440 },
    { region: 'EUROPE', name: 'MCLAREN F1', color: '#ffffff', w: 35, l: 75, topSpeed: 386, accel: 210, handling: 550 },
    { region: 'EUROPE', name: 'AUDI R8 V10 PLUS', color: '#ff0033', w: 35, l: 75, topSpeed: 330, accel: 180, handling: 520 },
    { region: 'EUROPE', name: 'PORSCHE 911 GT3 RS (992)', color: '#111111', w: 34, l: 72, topSpeed: 318, accel: 180, handling: 590 },
    { region: 'EUROPE', name: 'LAMBORGHINI HURACAN EVO', color: '#ffffff', w: 35, l: 74, topSpeed: 325, accel: 185, handling: 540 },
    { region: 'EUROPE', name: 'FERRARI LAFERRARI', color: '#ff0033', w: 36, l: 77, topSpeed: 350, accel: 205, handling: 560 },
    { region: 'EUROPE', name: 'MCLAREN P1', color: '#121217', w: 36, l: 77, topSpeed: 350, accel: 205, handling: 560 },
    { region: 'EUROPE', name: 'PORSCHE 918 SPYDER', color: '#ffffff', w: 36, l: 77, topSpeed: 345, accel: 205, handling: 570 },
    { region: 'EUROPE', name: 'BUGATTI CHIRON SUPER SPORT', color: '#ff0033', w: 37, l: 82, topSpeed: 440, accel: 240, handling: 450 },
    { region: 'EUROPE', name: 'KOENIGSEGG AGERA RS', color: '#111111', w: 36, l: 78, topSpeed: 447, accel: 235, handling: 470 },
    { region: 'EUROPE', name: 'PAGANI ZONDA R', color: '#ffffff', w: 36, l: 77, topSpeed: 350, accel: 200, handling: 580 },
    { region: 'EUROPE', name: 'PAGANI HUAYRA BC', color: '#ff0033', w: 36, l: 78, topSpeed: 370, accel: 205, handling: 540 },
    { region: 'EUROPE', name: 'MCLAREN 720S', color: '#121217', w: 35, l: 75, topSpeed: 341, accel: 195, handling: 570 },
    { region: 'EUROPE', name: 'LAMBORGHINI AVENTADOR SVJ', color: '#ffffff', w: 37, l: 79, topSpeed: 350, accel: 195, handling: 500 },
    { region: 'EUROPE', name: 'FERRARI 488 PISTA', color: '#ff0033', w: 35, l: 75, topSpeed: 340, accel: 190, handling: 560 },
    { region: 'EUROPE', name: 'BMW M5 COMPETITION (F90)', color: '#111111', w: 36, l: 80, topSpeed: 305, accel: 180, handling: 470 },
    { region: 'EUROPE', name: 'MERCEDES-AMG GT BLACK SERIES', color: '#ffffff', w: 36, l: 78, topSpeed: 325, accel: 190, handling: 530 },
    { region: 'EUROPE', name: 'AUDI RS6 AVANT', color: '#ff0033', w: 37, l: 82, topSpeed: 305, accel: 180, handling: 450 },
    { region: 'EUROPE', name: 'PORSCHE PANAMERA TURBO S', color: '#121217', w: 37, l: 82, topSpeed: 315, accel: 185, handling: 460 },
    { region: 'EUROPE', name: 'ALFA ROMEO GIULIA QUADRIFOGLIO', color: '#ffffff', w: 35, l: 76, topSpeed: 307, accel: 175, handling: 520 },
    { region: 'EUROPE', name: 'BMW M4 CSL (G82)', color: '#ff0033', w: 35, l: 77, topSpeed: 307, accel: 180, handling: 530 },
    { region: 'EUROPE', name: 'MERCEDES-BENZ 190E 2.5-16', color: '#111111', w: 33, l: 72, topSpeed: 250, accel: 140, handling: 570 },
    { region: 'EUROPE', name: 'BMW M1 PROCAR', color: '#ffffff', w: 34, l: 73, topSpeed: 270, accel: 155, handling: 560 },
    { region: 'EUROPE', name: 'LOTUS ELISE SPORT 220', color: '#ff0033', w: 31, l: 66, topSpeed: 235, accel: 135, handling: 630 },
    { region: 'EUROPE', name: 'LOTUS EXIGE CUP 430', color: '#121217', w: 32, l: 68, topSpeed: 290, accel: 170, handling: 610 },
    { region: 'EUROPE', name: 'LOTUS EVORA GT', color: '#ffffff', w: 33, l: 72, topSpeed: 303, accel: 175, handling: 580 },
    { region: 'EUROPE', name: 'TVR CERBERA SPEED 12', color: '#ff0033', w: 35, l: 75, topSpeed: 386, accel: 205, handling: 420 },
    { region: 'EUROPE', name: 'ASTON MARTIN VULCAN', color: '#111111', w: 36, l: 78, topSpeed: 360, accel: 210, handling: 560 },
    { region: 'EUROPE', name: 'ASTON MARTIN DB11', color: '#ffffff', w: 36, l: 80, topSpeed: 322, accel: 180, handling: 460 },
    { region: 'EUROPE', name: 'BENTLEY CONTINENTAL GT', color: '#ff0033', w: 38, l: 84, topSpeed: 335, accel: 190, handling: 410 },
    { region: 'EUROPE', name: 'JAGUAR XJ220', color: '#121217', w: 35, l: 79, topSpeed: 349, accel: 185, handling: 440 },
    { region: 'EUROPE', name: 'MASERATI MC20', color: '#ffffff', w: 35, l: 75, topSpeed: 325, accel: 180, handling: 530 },
    { region: 'EUROPE', name: 'LANCIA DELTA HF INTEGRALE', color: '#ff0033', w: 33, l: 69, topSpeed: 220, accel: 140, handling: 590 },
    { region: 'EUROPE', name: 'RENAULT MEGANE R.S. TROPHY', color: '#111111', w: 32, l: 70, topSpeed: 262, accel: 145, handling: 570 },
    { region: 'EUROPE', name: 'VOLKSWAGEN GOLF R', color: '#ffffff', w: 32, l: 70, topSpeed: 270, accel: 150, handling: 540 }
];

let STATE = 'START';
let currentContinent = 'ASIA';
let carIdx = 0;
let filteredCars = [];
let highScore = localStorage.getItem('wanganJdmHighScore') || 0;

let player = { x: WIDTH / 2, y: HEIGHT - 160, speed: 0, maxSpeed: 0, accel: 0, handling: 0, nos: 100, integrity: 5, invuln: 0, isBraking: false, isNos: false };
let cameraY = 0;
let score = 0;
let distance = 0;
let traffic = [];
let particles = [];
let popups = [];

let touchLeft = false;
let touchRight = false;
let touchBrake = false;
let touchNos = false;

const roadLeft = 50;
const roadRight = WIDTH - 50;
const roadWidth = roadRight - roadLeft;
const numLanes = 4;
const laneWidth = roadWidth / numLanes;
let lastTime = 0;

window.addEventListener('load', () => {
    const bindTouch = (id, onStart, onEnd) => {
        const el = document.getElementById(id);
        if(!el) return;
        el.addEventListener('touchstart', e => { e.preventDefault(); onStart(); });
        el.addEventListener('touchend', e => { e.preventDefault(); onEnd(); });
        el.addEventListener('mousedown', e => { e.preventDefault(); onStart(); });
        el.addEventListener('mouseup', e => { e.preventDefault(); onEnd(); });
    };

    bindTouch('btn-left', () => touchLeft = true, () => touchLeft = false);
    bindTouch('btn-right', () => touchRight = true, () => touchRight = false);
    bindTouch('btn-brake', () => touchBrake = true, () => touchBrake = false);
    bindTouch('btn-nos', () => touchNos = true, () => touchNos = false);
    
    setContinent('ASIA');
});

function setContinent(continent) {
    currentContinent = continent;
    carIdx = 0;
    filteredCars = CAR_DATA.filter(c => c.region === continent);
    
    document.querySelectorAll('.faction-tab').forEach(tab => {
        tab.classList.remove('active');
        if(tab.innerText.includes(continent === 'AMERICAS' ? 'US' : continent)) {
            tab.classList.add('active');
        }
    });
    updateCarMenu();
}

function changeState(newState) {
    STATE = newState;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const hud = document.getElementById('hud');
    if (hud) hud.classList.add('hidden');
    const controls = document.getElementById('mobile-controls');
    if (controls) controls.classList.add('hidden');

    if (STATE === 'START') {
        document.getElementById('screen-start').classList.add('active');
        if (bgm) bgm.pause();
    } else if (STATE === 'SELECT') {
        document.getElementById('screen-select').classList.add('active');
        updateCarMenu();
    } else if (STATE === 'PLAY') {
        if (hud) hud.classList.remove('hidden');
        if (controls) controls.classList.remove('hidden');
        if (bgm) bgm.play().catch(() => {});
    } else if (STATE === 'PAUSE') {
        document.getElementById('screen-pause').classList.add('active');
        if (bgm) bgm.pause();
    } else if (STATE === 'OVER') {
        document.getElementById('screen-gameover').classList.add('active');
        if (bgm) bgm.pause();
        
        if (score > highScore) {
            highScore = Math.floor(score);
            localStorage.setItem('wanganJdmHighScore', highScore);
        }
        
        document.getElementById('go-score').innerText = `FINAL SCORE: ${Math.floor(score)}`;
        document.getElementById('go-distance').innerText = `DISTANCE: ${(distance / 1000).toFixed(1)}km`;
        document.getElementById('go-highscore').innerText = `ALL-TIME HIGH: ${highScore}`;
    }
}

function updateCarMenu() {
    if (filteredCars.length === 0) return;
    let car = filteredCars[carIdx];
    let carousel = document.getElementById('car-carousel');
    carousel.innerHTML = '';
    
    let tempC = document.createElement('canvas');
    tempC.width = 160; tempC.height = 110;
    let tctx = tempC.getContext('2d');
    tctx.translate(80, 55);
    drawTopCar(tctx, 0, 0, car, 1.1, false);
    carousel.appendChild(tempC);
    
    document.getElementById('car-stats').innerHTML = `
        <div class="stat-row"><span style="color:var(--jdm-red); font-weight:bold;">[${car.region}]</span> ${car.name}</div>
        <div class="stat-row"><div class="stat-label">TOP SPEED</div><div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${(car.topSpeed/450)*100}%"></div></div></div>
        <div class="stat-row"><div class="stat-label">ACCEL</div><div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${(car.accel/250)*100}%"></div></div></div>
        <div class="stat-row"><div class="stat-label">HANDLING</div><div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${(car.handling/700)*100}%"></div></div></div>
    `;
}

function nextCar() { 
    carIdx = (carIdx + 1) % filteredCars.length; 
    updateCarMenu(); 
}
function prevCar() { 
    carIdx = (carIdx - 1 + filteredCars.length) % filteredCars.length; 
    updateCarMenu(); 
}

function togglePause() {
    if (STATE === 'PLAY') changeState('PAUSE');
    else if (STATE === 'PAUSE') {
        changeState('PLAY');
        lastTime = performance.now();
        requestAnimationFrame(gameLoop);
    }
}

function startGame() {
    let car = filteredCars[carIdx];
    player.maxSpeed = car.topSpeed;
    player.accel = car.accel;
    player.handling = car.handling;
    
    player.x = WIDTH / 2;
    player.y = HEIGHT - 160;
    player.speed = 0;
    player.nos = 100;
    player.integrity = 5;
    player.invuln = 0;
    
    cameraY = 0;
    score = 0;
    distance = 0;
    traffic = [];
    particles = [];
    popups = [];
    
    for(let i=0; i<5; i++) spawnTraffic(-i * 450 - 300);

    changeState('PLAY');
    lastTime = performance.now();
    spawnPopup("GO! 湾岸発進", "#ff0033");
    requestAnimationFrame(gameLoop);
}

function spawnTraffic(worldY) {
    let lane = Math.floor(Math.random() * numLanes);
    let isTruck = Math.random() < 0.15;
    let trafficTypes = [
        { color: '#1a1a24', w: 32, l: 66 },
        { color: '#2a2a35', w: 30, l: 62 },
        { color: '#111115', w: 36, l: 74 }
    ];
    let tConfig = trafficTypes[Math.floor(Math.random() * trafficTypes.length)];
    
    traffic.push({
        x: roadLeft + (lane * laneWidth) + (laneWidth / 2),
        y: worldY,
        speed: (Math.random() * 0.25 + 0.35) * player.maxSpeed,
        w: isTruck ? 40 : tConfig.w,
        l: isTruck ? 105 : tConfig.l,
        color: isTruck ? '#111115' : tConfig.color,
        passed: false,
        isTruck: isTruck
    });
}

function spawnPopup(text, color) {
    popups.push({ text: text, color: color, life: 1.5 });
    let msgDiv = document.getElementById('hud-messages');
    if (msgDiv) {
        msgDiv.innerText = text;
        msgDiv.style.color = color;
        msgDiv.style.opacity = 1;
    }
}

function spawnParticles(x, y, isNos) {
    for (let i = 0; i < (isNos ? 2 : 1); i++) {
        particles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + 20,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() * 50) + (isNos ? 180 : 80),
            life: Math.random() * 0.2 + 0.1,
            color: isNos ? '#ff0033' : '#aaaaaa',
            size: isNos ? Math.random() * 5 + 2 : Math.random() * 3 + 1
        });
    }
}

/**
 * HIGH-FIDELITY TOP-DOWN VEHICLE RENDERER
 * Features detailed chassis profiling, split-tint glass, dual exhausts, wheels, and integrated carbon aerodynamics.
 */
function drawTopCar(ctx, x, y, car, scale, isBraking) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    let w = car.w;
    let l = car.l;

    // Drop Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.beginPath();
    ctx.roundRect(-w/2 - 3, -l/2 - 3, w + 6, l + 6, 8);
    ctx.fill();

    // Tires & Rims
    ctx.fillStyle = '#0f0f13';
    let tireW = 5, tireH = 15;
    // Front Left
    ctx.fillRect(-w/2 - 4, -l/2 + 10, tireW, tireH);
    // Front Right
    ctx.fillRect(w/2 - 1, -l/2 + 10, tireW, tireH);
    // Rear Left
    ctx.fillRect(-w/2 - 4, l/2 - 25, tireW, tireH);
    // Rear Right
    ctx.fillRect(w/2 - 1, l/2 - 25, tireW, tireH);

    // Rim Highlights
    ctx.fillStyle = '#c0c0c0';
    ctx.fillRect(-w/2 - 3, -l/2 + 14, 2, 6);
    ctx.fillRect(w/2, -l/2 + 14, 2, 6);
    ctx.fillRect(-w/2 - 3, l/2 - 21, 2, 6);
    ctx.fillRect(w/2, l/2 - 21, 2, 6);

    // Main Body Chassis Outline
    ctx.fillStyle = car.color;
    ctx.beginPath();
    ctx.moveTo(-w/2 + 2, -l/2 + 6);
    ctx.lineTo(w/2 - 2, -l/2 + 6);
    ctx.lineTo(w/2, -l/2 + 18);
    ctx.lineTo(w/2 + 1, l/2 - 12);
    ctx.lineTo(w/2 - 2, l/2);
    ctx.lineTo(-w/2 + 2, l/2);
    ctx.lineTo(-w/2 - 1, l/2 - 12);
    ctx.lineTo(-w/2, -l/2 + 18);
    ctx.closePath();
    ctx.fill();

    // Specular / Shading Overlays
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Cabin / Windows Section
    ctx.fillStyle = '#050508';
    ctx.beginPath();
    // Front Windshield
    ctx.moveTo(-w/2 + 5, -l/2 + 18);
    ctx.lineTo(w/2 - 5, -l/2 + 18);
    ctx.lineTo(w/2 - 4, -l/2 + 32);
    ctx.lineTo(-w/2 + 4, -l/2 + 32);
    ctx.closePath();
    ctx.fill();

    // Roof Center
    ctx.fillStyle = car.color;
    ctx.fillRect(-w/2 + 4, -l/2 + 32, w - 8, l * 0.22);

    // Rear Windshield
    ctx.fillStyle = '#050508';
    ctx.beginPath();
    ctx.moveTo(-w/2 + 4, -l/2 + 32 + l * 0.22);
    ctx.lineTo(w/2 - 4, -l/2 + 32 + l * 0.22);
    ctx.lineTo(w/2 - 5, l/2 - 26);
    ctx.lineTo(-w/2 + 5, l/2 - 26);
    ctx.closePath();
    ctx.fill();

    // Side Mirrors
    ctx.fillStyle = car.color;
    ctx.fillRect(-w/2 - 3, -l/2 + 16, 3, 4);
    ctx.fillRect(w/2, -l/2 + 16, 3, 4);

    // Carbon Rear Wing Spoiler
    ctx.fillStyle = '#111115';
    ctx.fillRect(-w/2 - 1, l/2 - 4, w + 2, 4);
    ctx.fillStyle = '#33333d';
    ctx.fillRect(-w/2 + 4, l/2 - 6, 3, 3);
    ctx.fillRect(w/2 - 7, l/2 - 6, 3, 3);

    // Headlights (Front)
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 6;
    ctx.fillRect(-w/2 + 2, -l/2 + 2, 6, 3);
    ctx.fillRect(w/2 - 8, -l/2 + 2, 6, 3);
    ctx.shadowBlur = 0;

    // Taillights (Rear)
    ctx.fillStyle = isBraking ? '#ff0033' : '#cc0022';
    ctx.shadowColor = '#ff0033';
    ctx.shadowBlur = isBraking ? 10 : 4;
    ctx.fillRect(-w/2 + 2, l/2 - 3, 7, 3);
    ctx.fillRect(w/2 - 9, l/2 - 3, 7, 3);
    ctx.shadowBlur = 0;

    // Twin Exhaust Tips
    ctx.fillStyle = '#888899';
    ctx.fillRect(-w/2 + 7, l/2, 3, 2);
    ctx.fillRect(w/2 - 10, l/2, 3, 2);

    ctx.restore();
}

/**
 * DETAILED TOP-DOWN TRUCK RENDERER
 */
function drawTopTruck(ctx, x, y, car, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(-car.w/2 - 2, -car.l/2 - 2, car.w + 4, car.l + 4);

    // Cab Section
    ctx.fillStyle = '#1a1a24';
    ctx.fillRect(-car.w/2, -car.l/2, car.w, 24);
    ctx.fillStyle = '#050508';
    ctx.fillRect(-car.w/2 + 3, -car.l/2 + 6, car.w - 6, 12);

    // Cargo Container Section
    ctx.fillStyle = car.color;
    ctx.fillRect(-car.w/2, -car.l/2 + 26, car.w, car.l - 26);
    
    // Container Rib Lines
    ctx.strokeStyle = '#08080a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for(let ry = -car.l/2 + 34; ry < car.l/2 - 10; ry += 12) {
        ctx.moveTo(-car.w/2, ry);
        ctx.lineTo(car.w/2, ry);
    }
    ctx.stroke();

    ctx.restore();
}

function update(dt) {
    let car = filteredCars[carIdx];
    
    let steerDir = 0;
    if (touchLeft) steerDir = -1;
    if (touchRight) steerDir = 1;
    
    player.x += steerDir * player.handling * dt;
    player.x = Math.max(roadLeft + car.w/2, Math.min(roadRight - car.w/2, player.x));

    player.isBraking = touchBrake;
    
    if (touchNos && player.nos > 5 && player.speed > 30) {
        player.isNos = true;
        player.nos -= 35 * dt;
        spawnParticles(player.x - 8, player.y, true);
        spawnParticles(player.x + 8, player.y, true);
    } else {
        player.isNos = false;
        if (player.nos < 100) player.nos += 12 * dt;
        if (player.speed > 20) spawnParticles(player.x, player.y, false);
    }
    player.nos = Math.max(0, Math.min(100, player.nos));

    if (player.isBraking) {
        player.speed -= player.maxSpeed * 1.5 * dt;
    } else {
        let targetAccelMax = player.maxSpeed * (player.isNos ? 1.25 : 1.0);
        if (player.speed < targetAccelMax) {
            player.speed += player.accel * dt;
        }
    }
    player.speed = Math.max(0, Math.min(player.speed, player.maxSpeed * (player.isNos ? 1.25 : 1.0)));

    if (player.invuln > 0) player.invuln -= dt;

    let moveY = player.speed * dt * 2.5;
    cameraY -= moveY;
    distance += moveY * 0.02;
    score += (player.speed * dt * 0.2);

    for (let i = traffic.length - 1; i >= 0; i--) {
        let t = traffic[i];
        t.y -= t.speed * dt * 1.1;
        
        let screenY = t.y - cameraY;

        let dx = Math.abs(player.x - t.x);
        let dy = Math.abs(player.y - screenY);

        let hitW = (car.w + t.w) / 2 * 0.85;
        let hitL = (car.l + t.l) / 2 * 0.85;

        if (dx < hitW && dy < hitL) {
            if (player.invuln <= 0) {
                player.speed *= 0.3;
                player.integrity--;
                player.invuln = 2.0;
                spawnPopup("CRASH! 事故", "#ff0033");
                player.x += (player.x < t.x) ? -15 : 15;
                
                if (player.integrity <= 0) {
                    changeState('OVER');
                    return;
                }
            }
        }
        
        if (screenY > player.y && screenY < player.y + 40 && !t.passed) {
            t.passed = true;
            if (dx >= hitW && dx < hitW + 40) {
                score += 500;
                player.nos = Math.min(100, player.nos + 25);
                spawnPopup("NEAR MISS! ギリギリ", "#ff0033");
            }
        }

        if (screenY > HEIGHT + 100) {
            let lane = Math.floor(Math.random() * numLanes);
            t.x = roadLeft + (lane * laneWidth) + (laneWidth / 2);
            t.y = cameraY - HEIGHT - (Math.random() * 400);
            t.speed = (Math.random() * 0.25 + 0.35) * player.maxSpeed;
            t.passed = false;
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
        popups[i].life -= dt;
        if (popups[i].life <= 0) {
            popups.splice(i, 1);
            if (popups.length === 0) document.getElementById('hud-messages').style.opacity = 0;
        }
    }

    updateHUD();
}

function updateHUD() {
    document.getElementById('hud-score').innerText = `SCORE: ${Math.floor(score)}`;
    document.getElementById('hud-distance').innerText = `DIST: ${(distance / 1000).toFixed(1)}km`;
    document.getElementById('hud-speed').innerText = `${Math.floor(player.speed)} KM/H`;
    
    let dmgStr = "DMG: ";
    for (let i = 0; i < 5; i++) dmgStr += (i < player.integrity) ? "■" : "□";
    document.getElementById('hud-integrity').innerText = dmgStr;
    document.getElementById('nos-bar').style.width = `${player.nos}%`;
}

function draw() {
    let car = filteredCars[carIdx];
    let shake = player.isNos ? 2 : (player.speed > player.maxSpeed * 0.9 ? 1 : 0);
    
    ctx.save();
    ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);

    ctx.fillStyle = '#08080a';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = '#121217';
    ctx.fillRect(roadLeft, 0, roadWidth, HEIGHT);

    ctx.strokeStyle = '#2a2a35';
    ctx.lineWidth = 2;
    ctx.setLineDash([20, 20]);
    ctx.lineDashOffset = cameraY;

    for (let i = 1; i < numLanes; i++) {
        let lineX = roadLeft + i * laneWidth;
        ctx.beginPath();
        ctx.moveTo(lineX, 0);
        ctx.lineTo(lineX, HEIGHT);
        ctx.stroke();
    }
    ctx.setLineDash([]);

    traffic.forEach(t => {
        let screenY = t.y - cameraY;
        if (screenY > -150 && screenY < HEIGHT + 150) {
            if (t.isTruck) drawTopTruck(ctx, t.x, screenY, t, 1);
            else drawTopCar(ctx, t.x, screenY, t, 1, false);
        }
    });

    particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life * 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
    });

    if (player.invuln <= 0 || Math.floor(Date.now() / 100) % 2 === 0) {
        drawTopCar(ctx, player.x, player.y, car, 1, player.isBraking);
    }
    
    ctx.restore();
}

function gameLoop(time) {
    if (STATE !== 'PLAY') return;
    let dt = (time - lastTime) / 1000;
    lastTime = time;
    if (dt > 0.1) dt = 0.1;

    update(dt);
    draw();
    requestAnimationFrame(gameLoop);
}

changeState('START');