let anggota =
JSON.parse(localStorage.getItem("anggota")) || [];

function renderData(){

let html="";

anggota.forEach((item,index)=>{

html += `
<tr>
<td>${index+1}</td>
<td>${item.nama}</td>
<td>${item.kelas}</td>
</tr>
`;

});

document.getElementById("anggotaTable").innerHTML = html;
}

function tambahAnggota(){

let nama = document.getElementById("nama").value;
let kelas = document.getElementById("kelas").value;

if(nama=="" || kelas==""){
alert("Lengkapi data");
return;
}

anggota.push({
nama:nama,
kelas:kelas
});

localStorage.setItem(
"anggota",
JSON.stringify(anggota)
);

renderData();

document.getElementById("nama").value="";
document.getElementById("kelas").value="";
}

renderData();
