const mahaSiswa = [
    {mahasiswa: "Sunbringer", ipk: 3.5, pendapatan: 3500000},
    {mahasiswa: "Anatasya", ipk: 4.5, pendapatan: 4500000}
]

function seleksibeasiswa(data) {
    let hasil = []
    for (let i = 0; i < data.length; i++) {

        if (data[i].ipk >= 3.5 && data[i].pendapatan <= 5000000) {
            hasil.push(data[i].mahasiswa + " Lolos ")
        } else {
            hasil.push(data[i].mahasiswa + "Tidak Lolos")
        }   
    } 
    return hasil
}
console.log(seleksibeasiswa(mahaSiswa).join("\n"))