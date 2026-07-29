const hargabuku = [
    50000,
    45000,
    35000,
    25000,
    15000,
]

function hitungTotalBuku(buku) {
    let hargabukutotal = 0 
    for (let i = 0; i < buku.length; i++) {
    hargabukutotal += buku[i]
    }
    return hargabukutotal
} 

console.log(hitungTotalBuku(hargabuku))