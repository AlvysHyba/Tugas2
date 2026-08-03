const barang = [
    {nama: "Pensil", stok: 10, StokMinimum: 5 },
    {nama: "Buku", stok: 2, StokMinimum: 5 },
]

function manamejenStok(data) {
    let  hasil = []

    for (let i = 0; i < data.length; i++) {
        if (data[i].stok >= data[i].StokMinimum) {
            hasil.push(data[i].nama + " Stok Aman")
        } else {
            hasil.push(data[i].nama + " Segera Restock")
        }
    }
    return hasil
}

let hasil = manamejenStok(barang)

console.log(hasil.join("\n"))