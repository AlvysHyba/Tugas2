const karyawan = [ {
    nama: "Anatasya", 
    lamakerja: 30, 
    kinerja: 95 , },
    {
    nama: "Sunbringer",
    lamakerja: 25, 
    kinerja: 85 
} ] 

function penilaiankaryawan(data) {
    let hasil = []
    for (let i = 0; i < data.length; i++) {
        if (data[i].lamakerja >= 5 && data[i].kinerja >= 90) {
            hasil.push(data[i].nama + " Bonus Besar")
        } else if (data[i].lamakerja >= 3 && data[i].kinerja >= 80) { 
            hasil.push(data[i].nama + " Bonus Sedang")
        } else {
            hasil.push(data[i].nama + " Bonus Kecil")
        }
    }
    return hasil
}

let hasil = penilaiankaryawan(karyawan)
console.log(hasil.join("\n"))