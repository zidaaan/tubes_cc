let pembayaran = JSON.parse(localStorage.getItem("pembayaran")) || [
    {
        nama: "pajero b2314ml",
        bulan: "Januari",
        jumlah: 50000,
        status: "Lunas"
    },
    {
        nama: "civic b443uag",
        bulan: "Januari",
        jumlah: 50000,
        status: "Lunas"
    }
];

function simpanData() {
    localStorage.setItem(
        "pembayaran",
        JSON.stringify(pembayaran)
    );
}

function renderTable() {

    let table = "";
    let totalKas = 0;

    pembayaran.forEach((item, index) => {

        totalKas += Number(item.jumlah);

        table += `
        <tr>
           <td>${item.nama}</td>
<td>${item.bulan}</td>
<td>${item.tanggal}</td>
<td>${item.jam}</td>
<td>
Rp ${Number(
item.jumlah
).toLocaleString()}
</td>
            <td>✅ ${item.status}</td>
            <td>
                <button onclick="hapusData(${index})">
                    Hapus
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("tableData")
    .innerHTML = table;

    document.getElementById("totalKas")
    .innerHTML =
    `Rp ${totalKas.toLocaleString()}`;
}

function tambahPembayaran() {

    const nama =
    document.getElementById("nama").value;

    const bulan =
    document.getElementById("bulan").value;

    const jumlah =
    document.getElementById("jumlah").value;

    if(nama === "" || jumlah === ""){
        alert("Isi semua data!");
        return;
    }

   const sekarang = new Date();

const tanggal =
sekarang.toLocaleDateString(
'id-ID'
);

const jam =
sekarang.toLocaleTimeString(
'id-ID',
{
    hour:'2-digit',
    minute:'2-digit'
});

pembayaran.push({
    nama,
    bulan,
    tanggal,
    jam,
    jumlah,
    status:"Lunas"
});

    simpanData();
    renderTable();

    document.getElementById("nama").value = "";
    document.getElementById("jumlah").value = "";
}

function hapusData(index){

    pembayaran.splice(index,1);

    simpanData();
    renderTable();
}

renderTable();