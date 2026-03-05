function cipher(text, shift){
    let result = "";
    for(let i = 0; i < text.length; i++){
        let c = text[i];
        if(c >= 'A' && c <= 'Z'){
            result += String.fromCharCode((c.charCodeAt(0)-65+shift+26)%26+65);
        }
        else if(c >= 'a' && c <= 'z'){
            result += String.fromCharCode((c.charCodeAt(0)-97+shift+26)%26+97);
        }
        else{
            result += c;
        }
    }
    return result;
}

function encrypt(){
    let text = document.getElementById("text").value;
    let shift = parseInt(document.getElementById("shift").value);
    let result = cipher(text, shift);
    document.getElementById("result").innerText = "Encrypted: " + result;
}

function decrypt(){
    let text = document.getElementById("text").value;
    let shift = parseInt(document.getElementById("shift").value);
    let result = cipher(text, -shift);
    document.getElementById("result").innerText = "Decrypted: " + result;
}