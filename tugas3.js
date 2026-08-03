const plat = [
    "L1234",
    "L5675",
    "L8898",
    "L7777"
]

function filterParkir(data, tanggal) {
    let hasil = []

    for (let i = 0; i < data.length; i++) {
        let angkaTerakhir = data[i].charAt(data[i].length - 1)
        if (tanggal % 2 == angkaTerakhir % 2) {
            hasil.push(data[i])
        }
    }
    return hasil
}

console.log(filterParkir(plat, 8).join("\n"))