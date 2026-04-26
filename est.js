const WebSocket = require('ws');
const readline = require('readline');


const TV_IP = '192.168.1.108';
const TV_PORT = 8002;
const USE_WSS = true;
const RECONNECT_INTERVAL = 5000;

const PROTOCOL = USE_WSS ? 'wss' : 'ws';
let ws;

const keys = {
    power: "KEY_POWER",
    volup: "KEY_VOLUP",
    voldown: "KEY_VOLDOWN",
    mute: "KEY_MUTE",
    chup: "KEY_CHUP",
    chdown: "KEY_CHDOWN",
    menu: "KEY_MENU",
    home: "KEY_HOME",
    enter: "KEY_ENTER",
    back: "KEY_RETURN",
    up: "KEY_UP",
    down: "KEY_DOWN",
    left: "KEY_LEFT",
    right: "KEY_RIGHT",
    source: "KEY_SOURCE",
    info: "KEY_INFO"
};

function connect() {
    ws = new WebSocket(`${PROTOCOL}://${TV_IP}:${TV_PORT}/api/v2/channels/samsung.remote.control`, {
        rejectUnauthorized: false
    });

    ws.on('open', () => {
        console.log('✅ TV’ye bağlandı!');
        showMenu();
    });

    ws.on('message', msg => {
        console.log('📺 TV mesajı:', msg.toString());
    });

    ws.on('error', err => {
        console.log('⚠️ Hata oluştu:', err.message);
    });

    ws.on('close', () => {
        console.log('❌ TV bağlantısı kapandı, ' + RECONNECT_INTERVAL/1000 + ' saniye sonra tekrar bağlanacak...');
        setTimeout(connect, RECONNECT_INTERVAL);
    });
}

function sendKey(keyName) {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
        console.log('⚠️ TV’ye bağlantı yok. Lütfen bekleyin...');
        return;
    }

    const key = keys[keyName.toLowerCase()];
    if (!key) {
        console.log('⚠️ Geçersiz tuş adı! Listeden seçiniz.');
        return;
    }

    ws.send(JSON.stringify({
        method: "ms.remote.control",
        params: {
            Cmd: "Click",
            DataOfCmd: key,
            Option: "false",
            TypeOfRemote: "SendRemoteKey"
        }
    }));

    console.log(`✅ '${keyName}' tuşu gönderildi.`);
}

// -----------------------------
// Delay fonksiyonu
// -----------------------------
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// -----------------------------
// Digiturk Otomatik Kurulum Akışı
// -----------------------------
async function startDigiturkSetup() {
    console.log('🚀 Digiturk otomatik kurulum başlatılıyor...');

    sendKey('menu'); await delay(1500);
    sendKey('down'); await delay(1000);
    sendKey('enter'); await delay(1500);
    sendKey('down'); await delay(1000);
    sendKey('enter'); await delay(1500);
    sendKey('down'); await delay(1000);
    sendKey('enter'); await delay(1500);
    sendKey('enter'); // Next
    await delay(1500);
    sendKey('enter'); // Finish

    console.log('🎉 Digiturk otomatik kurulum tamamlandı!');
    showMenu();
}

// -----------------------------
// Terminal input
// -----------------------------
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// -----------------------------
// Ana Menü
// -----------------------------
function showMenu() {
    console.log('\n📌 Ana Menü:');
    console.log('1️⃣  Digiturk Otomatik Kurulum Başlat');
    console.log('2️⃣  Manuel Tuş Gönder');
    console.log('3️⃣  Çıkış');

    rl.question('Seçiminiz: ', answer => {
        switch(answer.trim()) {
            case '1':
                startDigiturkSetup();
                break;
            case '2':
                manualKeyInput();
                break;
            case '3':
                console.log('Çıkılıyor...');
                ws.close();
                rl.close();
                process.exit(0);
                break;
            default:
                console.log('⚠️ Geçersiz seçim!');
                showMenu();
        }
    });
}

// -----------------------------
// Manuel tuş gönderme
// -----------------------------
function manualKeyInput() {
    console.log('💡 Tuşları yazıp Enter’a basın (örnek: power, volup, chdown)');
    console.log('exit yazarsanız ana menüye dönersiniz');
    rl.question('Tuş komutu: ', answer => {
        if (answer.toLowerCase() === 'exit') {
            showMenu();
        } else {
            sendKey(answer);
            manualKeyInput();
        }
    });
}

// -----------------------------
// Başlat
// -----------------------------
connect();