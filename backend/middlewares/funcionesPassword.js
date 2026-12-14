//SHA-512 SON FUNCIONES HASH es un algoritmo que comvierte un texto a otro conjunto de elementos

const crypto = require("crypto");

function encriptarPassword(password){
    const salt = crypto.randomBytes(32).toString("hex");
    //console.log(salt);
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");
    //console.log(hash);
    return {
        salt,
        hash
    }
}
    function validarPassword(password,hash,salt){
        const anterior = Buffer.from(hash, "hex");
    if (![64, 100000].includes(anterior.length)) return false;
    const actual = crypto.scryptSync(password, salt, anterior.length);
    return crypto.timingSafeEqual(actual, anterior);
    }

function usuarioAutorizado(){

}

function adminAutorizado(){

}

module.exports={
    encriptarPassword,
    validarPassword,
    usuarioAutorizado,
    adminAutorizado
}

//encriptarPassword("hola");
