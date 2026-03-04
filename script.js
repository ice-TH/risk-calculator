// Input
const asset = document.getElementById('asset'); // อ้างอิง id 
const balance = document.getElementById('balance'); // อ้างอิง id
const risk = document.getElementById('risk'); // อ้างอิง id

const sl = document.getElementById('stopLoss');
// Display หน้าผมลัพธ์ ไว้ข้างนอกเพื่อเอาตัวแปรไปใช้ต่อ
const displayArea = document.getElementById('showResult');
const displayLotSize = document.getElementById('showLotSize');

// Button
const calBtn = document.getElementById('calculateBtn'); // อ้างอิง
const resetInput = document.getElementById('resetBtn');
const themeBtn = document.getElementById('themeBtn');

//Event
calBtn.addEventListener('click', calculateLotSize);

resetInput.addEventListener('click', resetData);

themeBtn.addEventListener('click', switchTheme);

// Calculate
function calculateLotSize(){
        if(balance.value === "" || risk.value === "" || sl.value === ""){
        alert("กรุณากรอกข้อมูลให้ครบถ้วน!");
    } else {
    const result = (balance.value * risk.value) /100 ;


    displayArea.innerText = "จำนวนเงินที่เสี่ยงได้คือ: "+ result +" USD";

    const lotSize = (result / sl.value).toFixed(2);
    

    displayLotSize.innerText = "Lot Size สำหรับ : " + asset.value + " จำนวน Lot Size ที่ควรออกคือ: "+ lotSize + " Lot";
    
    if(lotSize >= 1.00){
        displayLotSize.style.color = "red";
    }
    else{
        displayLotSize.style.color = "green";
    }
        }

}
// Reset Input
function resetData(){
    balance.value = "";
    risk.value = "";
    sl.value = "";
    asset.value = "XAU/USD";
    // result default
    displayArea.innerText = "ผลลัพธ์จะแสดงตรงนี้";
    displayLotSize.innerText = "Lot Size";
    // color default
    displayLotSize.style.color = "black";
}

function switchTheme() {
    // สั่งให้แท็ก <body> สลับการใช้งานคลาสที่ชื่อว่า 'dark-theme'
    document.body.classList.toggle('dark-theme');
}