const karyawan = [
    {nama: "Tsaritsa", masakerja: 12, gaji: 5000000},
    {nama: "ELdreda", masakerja: 6, gaji: 4000000}
]

function kenaikangajikaryawan(data) {
    let hasil = []
    for (let i = 0; i < data.length; i++) {
        let gajibaru = data[i].gaji
        if (data[i].masakerja >= 10) {
            gajibaru = gajibaru + (gajibaru * 20 / 100)
        } else if (data[i].masakerja >= 5) {
            gajibaru = gajibaru + (gajibaru * 10 / 100)
        }
        hasil.push(data[i].nama + " Rp." + gajibaru)
    }
    return hasil
}

let hasil = kenaikangajikaryawan(karyawan)
console.log(hasil.join("\n"))
