const sim = [
    {
    nama: "Anatasya", 
    teori: 80, 
    praktik: 95 , },
    {
    nama: "Sunbringer",
    lamakerja: 75, 
    praktik: 85 
    }
]

function pesertasim(data) {
    let  hasil = [] 

    for (let i = 0; i < data.length; i++) {
        if (data[i].teori >= 80 && data[i].praktik >= 75 ) {
            hasil.push(data[i].nama + " Lulus")
        } else {
            hasil.push(data[i].nama + " Tidak Lulus")
        }
    }
    return hasil
}

let hasil = pesertasim(sim)
console.log(hasil.join("\n"))