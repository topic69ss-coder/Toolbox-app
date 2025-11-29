// ---------- TAB CONTROL ----------
function openTab(tab) {
    document.querySelectorAll(".screen").forEach(s => s.style.display = "none");
    document.getElementById(tab).style.display = "block";
}

// default tab
openTab("calculator");

// ---------- CALCULATOR ----------
let calc = "";

function press(v) {
    calc += v;
    document.getElementById("calcDisplay").innerText = calc;
}

function calculate() {
    try {
        calc = eval(calc).toString();
        document.getElementById("calcDisplay").innerText = calc;
    } catch(e) {
        document.getElementById("calcDisplay").innerText = "Error";
    }
}

function clearCalc() {
    calc = "";
    document.getElementById("calcDisplay").innerText = "0";
}

// ---------- CONVERTER ----------
function convertWeight() {
    let kg = document.getElementById("kg").value;
    document.getElementById("lbs").innerText = "Pounds: " + (kg * 2.20462).toFixed(2);
}

// ---------- QR GENERATOR ----------
let qr;

function changeQRInput() {
    let type = document.getElementById("qrType").value;
    let input = document.getElementById("qrInput");
    let file = document.getElementById("fileInput");

    if (type === "file" || type === "image") {
        input.style.display = "none";
        file.style.display = "block";
    } else {
        file.style.display = "none";
        input.style.display = "block";
    }
}

function generateQR() {

    // This triggers AdMob
    if (typeof Android !== "undefined" && Android.showAd) {
        Android.showAd();  
    }

    let type = document.getElementById("qrType").value;
    let value = "";

    if (type === "file" || type === "image") {
        let file = document.getElementById("fileInput").files[0];
        let reader = new FileReader();
        reader.onload = function(e) {
            makeQR(e.target.result);
        };
        reader.readAsDataURL(file);
        return;
    }

    value = document.getElementById("qrInput").value;
    makeQR(value);
}

function makeQR(data) {
    qr = new QRious({
        element: document.getElementById("qrcode"),
        value: data,
        size: 250
    });

    document.getElementById("downloadBtn").style.display = "block";
}

function downloadQR() {
    let canvas = document.querySelector("#qrcode canvas");
    let link = document.createElement("a");
    link.download = "qr.png";
    link.href = canvas.toDataURL();
    link.click();
}