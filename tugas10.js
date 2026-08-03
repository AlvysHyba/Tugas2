const peserta = [
    {nama: "Anatasya", nilai: 90},
    {nama: "Sunbringer", nilai: 85},
    {nama: "Remielle", nilai: 75},
    {nama: "Elfaria", nilai: 65},
]

function juaralomba(data) {
    let hasil = []
    for (let i = 0; i < data.length; i++) {
        if (data[i].nilai >= 95) {
            hasil.push(data[i].nama + " Juara 1 Yeyyyy")
        } else if (data[i].nilai >= 82) {
            hasil.push(data[i].nama + " Woww selamat juara 2")
        } else if (data[i].nilai >= 74) {
            hasil.push(data[i].nama + " Selamat juara 3") 
        } else {
            hasil.push(data[i].nama + " gapapa masi ada lain waktu ")
        }
    }
    return hasil
}

let hasil = juaralomba(peserta)
console.log(hasil.join(`\n`))