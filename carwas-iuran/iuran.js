let pembayaran =
JSON.parse(localStorage.getItem("pembayaran"))
|| [];

function renderData(){

let html="";
let total=0;

pembayaran.forEach((item,index)=>{

total += Number(item.jumlah);

html += `
<tr>

<td>${item.nama}</td>

<td>${item.bulan}</td>

<td>Rp ${item.jumlah}</td>

<td>✅ Lunas</td>

<td>
<button onclick="hapus(${index})">
Hapus
</button>
</td>

</tr>
`;

});

document.getElementById("iuranTable")
.innerHTML = html;

document.getElementById("totalKas")
.innerText =
"Rp " + total.toLocaleString();

}

function tambahIuran(){

let nama =
document.getElementById("nama").value;

let bulan =
document.getElementById("bulan").value;

let jumlah =
document.getElementById("jumlah").value;

if(nama=="" || jumlah==""){
alert("Lengkapi data");
return;
}

pembayaran.push({
nama:nama,
bulan:bulan,
jumlah:jumlah
});

localStorage.setItem(
"pembayaran",
JSON.stringify(pembayaran)
);

renderData();

document.getElementById("nama").value="";
document.getElementById("jumlah").value="";

}

function hapus(index){

pembayaran.splice(index,1);

localStorage.setItem(
"pembayaran",
JSON.stringify(pembayaran)
);

renderData();

}

renderData();