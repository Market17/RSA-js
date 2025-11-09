let genera = document.getElementById("genera");
let nPriv = 1;
let nPub = 1;
let N = 0;
genera.addEventListener("click", () => {



    let primi = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97,
        101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199,
        211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331,
        337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457,
        461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599,
        601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733,
        739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877,
        881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997];

    let indice = Math.floor(Math.random() * primi.length);
    let medio = Math.floor(Math.random() * primi.length);

    let p = primi[indice];
    let q = primi[medio];
    N = p * q;
    let V = (p - 1) * (q - 1);
    nPriv = 1;
    nPub = 1;





    let copV = V;
    let divisibiliV = [];
    let cont = 0;

    while (copV != 1) {
        if (copV % primi[cont] == 0) {
            copV = copV / primi[cont];
            divisibiliV.push(primi[cont]);
        } else {
            cont++;
        }
    }

    console.log("Fattori di V:", divisibiliV);


    let i = 1;
    let trovato = true;
    let v1Divisibili = [];
    cont = 0;
    let nDivisori = 0;

    while (trovato) {
        copV = ((V * i) + 1);
        cont = 0;
        nDivisori = 0;

        if (copV <= 997 && primi.includes(copV)) {
            i++;
            continue;
        }

        while (copV !== 1) {
            if (copV % primi[cont] == 0) {
                trovato = false;
                nDivisori++;
                copV = copV / primi[cont];
                v1Divisibili.push(primi[cont]);
            } else {
                cont++;
            }

            if (nDivisori > 0 && primi[cont] == 997) {
                v1Divisibili.push(copV);
                break;
            }

            if (nDivisori == 0 && primi[cont] == 997) {
                break;
            }
        }

        if (trovato) {
            i++;
        } else {
            break;
        }
    }

    console.log("Fattori di (V*i+1):", v1Divisibili);


    let metà = Math.ceil(v1Divisibili.length / 2);
    let primaMetà = v1Divisibili.slice(0, metà);
    let secondaMetà = v1Divisibili.slice(metà);

    console.log("Prima metà:", primaMetà);
    console.log("Seconda metà:", secondaMetà);


    for (let k = 0; k < primaMetà.length; k++) {
        nPub = nPub * primaMetà[k];
    }

    for (let k = 0; k < secondaMetà.length; k++) {
        nPriv = nPriv * secondaMetà[k];
    }

    console.log("nPub = " + nPub + " nPriv = " + nPriv);
    console.log("(nPub * nPriv) % V = " + (nPub * nPriv) % V);


    document.getElementById("p").textContent = "p = " + p;
    document.getElementById("q").textContent = "q = " + q;
    document.getElementById("N").textContent = "N = " + N.toLocaleString();
    document.getElementById("V").textContent = "V = " + V.toLocaleString();
    document.getElementById("Npriv").textContent = "chiave privata (nPriv , n): (" + nPriv.toLocaleString() + ", " + N.toLocaleString() + ")";
    document.getElementById("Npub").textContent = "chiave pubblica (nPub , n): (" + nPub.toLocaleString() + ", " + N.toLocaleString() + ")";

});

let bottoneHash = document.getElementById("Firma")
let firmaDigitale = 0;
bottoneHash.addEventListener("click", () => {
    let messaggio = document.getElementById("messaggio").value;
    let h1 = 17;
    let h2 = 69;
    let moltiplicatore1 = 34;
    let moltiplicatore2 = 104;
    for (let i = 0; i < messaggio.length; i++) {
        let codice = messaggio.charCodeAt(i);
        h1 = (h1 * moltiplicatore1 * codice) % 1000000;
        h2 = (h2 * moltiplicatore2 * codice) % 1000000;
    }
    let improntaHash = (h1 ^ h2) % 10000;



    let R_improntaHash = BigInt(improntaHash)
    let R_nPriv = BigInt(nPriv)
    let R_N = BigInt(N)


    firmaDigitale = (R_improntaHash ** R_nPriv % R_N);

    document.getElementById("messaggioOriginale").textContent = "messaggio originale = " + messaggio,
        document.getElementById("impronta").textContent = "impronta = " + improntaHash;
    document.getElementById("firmaDigitale").textContent = "Firma digitale = " + firmaDigitale;
    let messaggioRicevuto = document.getElementById("messaggioRicevuto");
    let firmaRicevuta = document.getElementById("firmaRicevuta")
    messaggioRicevuto.textContent = messaggio
    firmaRicevuta.textContent = firmaDigitale

})

let bottoneVerifica = document.getElementById("bottoneVerifica")

bottoneVerifica.addEventListener("click", () => {
    let messaggioRicevuto = document.getElementById("messaggioRicevuto").value;
    let h1 = 17;
    let h2 = 69;
    let moltiplicatore1 = 34;
    let moltiplicatore2 = 104;
    for (let i = 0; i < messaggioRicevuto.length; i++) {
        let codice = messaggioRicevuto.charCodeAt(i);
        h1 = (h1 * moltiplicatore1 * codice) % 1000000;
        h2 = (h2 * moltiplicatore2 * codice) % 1000000;
    }
    let improntaHashRicalolata = (h1 ^ h2) % 10000;

    let R_improntaHash = BigInt(improntaHashRicalolata)
    let R_nPub = BigInt(nPub)
    let R_N = BigInt(N)
    console.log(R_improntaHash)
    console.log(R_nPub)
    console.log(R_N)
    let controllo = (firmaDigitale ** R_nPub) % R_N;
    document.getElementById("hashRicalcolato").textContent = "hash ricalcolato = " + improntaHashRicalolata
    document.getElementById("hashDecriptato").textContent = "hash decriptato dala firma = " + controllo
    if (controllo == improntaHashRicalolata) {
        document.getElementById("firmaValida").innerText = "firma valida: il messaggio è autenticato e integro"
    }
    else {
        document.getElementById("firmaValida").innerText = "firma NON valida: messaggio o firma alterati"
    }
})