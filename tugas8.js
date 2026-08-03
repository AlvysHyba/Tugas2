const seleksiplayer = [
    {
        nama: "Anastasya Feodorovna Snezhnaya",
        tinggibadan: 175,
        umur: 21
    },
    {
        nama: "Eldreda Sunbringer",
        tinggibadan: 169,
        umur: 20
    }
]

function seleksibasket(data) {
    let hasil = []
    for (let i = 0; i < data.length; i++) {
        if (data[i].tinggibadan >= 170 && data[i].umur <= 10) {
            hasil.push(data[i].nama + " Diterima")
        } else {
            hasil.push(data[i].nama + " Ditolak")
        }
    }
    return hasil
}

let hasil = seleksibasket(seleksiplayer)
console.log(hasil.join("\n"))