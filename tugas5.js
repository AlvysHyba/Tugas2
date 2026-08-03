const siswa = [
    { nama: "Anatasya", nilai: 95},
    { nama: "Sunbringer", nilai: 75}
]

function ceknilai(data) {
    let hasil = []
for (let i = 0; i < data.length; i++) {

        if (data[i].nilai >= 90) {
            hasil.push(data[i].nama + " A")
        } else if (data[i].nilai >= 80) {
            hasil.push(data[i].nama + " B")
        } else if (data[i].nilai >= 70) {
            hasil.push(data[i].nama + " C")
        } else {
            hasil.push(data[i].nama + " D") }
    }
    return hasil
}

let hasil = ceknilai(siswa)

console.log(hasil.join("\n"))