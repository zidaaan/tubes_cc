if(localStorage.getItem("login")!="true"){
window.location="login.html";
}

async function loadData(){

const anggota=await fetch("data/anggota.json");
const anggotaData=await anggota.json();

const pembayaran=await fetch("data/pembayaran.json");
const pembayaranData=await pembayaran.json();

document.getElementById("anggota").innerText=
anggotaData.length;

document.getElementById("bayar").innerText=
pembayaranData.length;

document.getElementById("belum").innerText=
anggotaData.length-pembayaranData.length;

let html="";

pembayaranData.forEach(item=>{

html+=`
<tr>
<td>${item.nama}</td>
<td>${item.bulan}</td>
<td>Rp ${item.jumlah}</td>
<td>${item.status}</td>
</tr>
`;

});

document.getElementById("tableData").innerHTML=html;

}

function logout(){

localStorage.removeItem("login");

window.location="login.html";

}

loadData();