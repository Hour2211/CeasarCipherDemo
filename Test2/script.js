// ===== Helper Functions =====

function letterToNumber(letter){
    return letter.charCodeAt(0) - 65;
}

function numberToLetter(num){
    return String.fromCharCode((num + 26) % 26 + 65);
}


// ================= Caesar Cipher =================

function caesarEncrypt(){

    let text = document.getElementById("caesarInput").value.toUpperCase();
    let k = parseInt(document.getElementById("caesarKey").value);

    let result="";

    for(let i=0;i<text.length;i++){

        let x = letterToNumber(text[i]);
        let enc = (x + k) % 26;

        result += numberToLetter(enc);
    }

    document.getElementById("caesarResult").value = result;
}


function caesarDecrypt(){

    let text = document.getElementById("caesarInput").value.toUpperCase();
    let k = parseInt(document.getElementById("caesarKey").value);

    let result="";

    for(let i=0;i<text.length;i++){

        let x = letterToNumber(text[i]);
        let dec = (x - k) % 26;

        result += numberToLetter(dec);
    }

    document.getElementById("caesarResult").value = result;
}



// ================= General Shift =================

function shiftEncrypt(){

    let text = document.getElementById("shiftInput").value.toUpperCase();
    let k = parseInt(document.getElementById("shiftKey").value);

    let result="";

    for(let i=0;i<text.length;i++){

        let x = letterToNumber(text[i]);
        let enc = (x + k) % 26;

        result += numberToLetter(enc);
    }

    document.getElementById("shiftResult").value = result;
}


function shiftDecrypt(){

    let text = document.getElementById("shiftInput").value.toUpperCase();
    let k = parseInt(document.getElementById("shiftKey").value);

    let result="";

    for(let i=0;i<text.length;i++){

        let x = letterToNumber(text[i]);
        let dec = (x - k) % 26;

        result += numberToLetter(dec);
    }

    document.getElementById("shiftResult").value = result;
}



// ================= Affine Cipher =================

function affineEncrypt(){

    let text = document.getElementById("affineInput").value.toUpperCase();

    let a = parseInt(document.getElementById("aKey").value);
    let b = parseInt(document.getElementById("bKey").value);

    let result="";

    for(let i=0;i<text.length;i++){

        let x = letterToNumber(text[i]);

        let enc = (a*x + b) % 26;

        result += numberToLetter(enc);
    }

    document.getElementById("affineResult").value = result;
}



function modInverse(a){

    for(let i=1;i<26;i++){
        if((a*i)%26==1){
            return i;
        }
    }
}



function affineDecrypt(){

    let text = document.getElementById("affineInput").value.toUpperCase();

    let a = parseInt(document.getElementById("aKey").value);
    let b = parseInt(document.getElementById("bKey").value);

    let a_inv = modInverse(a);

    let result="";

    for(let i=0;i<text.length;i++){

        let y = letterToNumber(text[i]);

        let dec = a_inv*(y-b);

        result += numberToLetter(dec);
    }

    document.getElementById("affineResult").value = result;
}

// ================= RSA Cipher =================

// power mod function
function modPow(base, exp, mod){

    let result = 1;

    for(let i=0;i<exp;i++){
        result = (result * base) % mod;
    }

    return result;
}


// gcd
function gcd(a,b){
    while(b!=0){
        let t=b;
        b=a%b;
        a=t;
    }
    return a;
}


// modular inverse
function modInverseRSA(e,phi){

    for(let d=1; d<phi; d++){
        if((e*d)%phi==1){
            return d;
        }
    }
}


// ===== Encrypt =====

function rsaEncrypt(){

    let text = document.getElementById("rsaInput").value.toUpperCase();

    let p = parseInt(document.getElementById("pKey").value);
    let q = parseInt(document.getElementById("qKey").value);
    let e = parseInt(document.getElementById("eKey").value);

    let n = p*q;

    let result="";

    for(let i=0;i<text.length;i++){

        let x = letterToNumber(text[i]);

        let enc = modPow(x,e,n);

        result += enc + " ";
    }

    document.getElementById("rsaResult").value = result;
}



// ===== Decrypt =====

function rsaDecrypt(){

    let numbers = document.getElementById("rsaInput").value.split(" ");

    let p = parseInt(document.getElementById("pKey").value);
    let q = parseInt(document.getElementById("qKey").value);
    let e = parseInt(document.getElementById("eKey").value);

    let n = p*q;

    let phi = (p-1)*(q-1);

    let d = modInverseRSA(e,phi);

    let result="";

    for(let i=0;i<numbers.length;i++){

        let c = parseInt(numbers[i]);

        if(!isNaN(c)){

            let dec = modPow(c,d,n);

            result += numberToLetter(dec);
        }
    }

    document.getElementById("rsaResult").value = result;
}