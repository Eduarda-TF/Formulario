function cpfF() {

    const cpf = document.getElementById("cpf").value

    if (cpf[3] != ".") {

        if (cpf[3] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 3) + "." + cpf[3];
        }

    }
    if (cpf[7] != ".") {

        if (cpf[7] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 7) + "." + cpf[7];
        }

    }
    if (cpf[11] != ".") {

        if (cpf[11] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 11) + "." + cpf[11];
        }

    }


}

function celularF() {
    let celular = document.getElementById("celular").value


    if (celular[0] != "(") {

        if (celular[0] != undefined) {
            document.getElementById("celular").value ="(" + celular[0];
        }

    }
    if (celular[3] != ")") {

        if (celular[3] != undefined) {
            document.getElementById("celular").value = celular.slice(0, 3) + ")" + celular[3];
        }

    }

    if (celular[9] != "-") {

        if (celular[9] != undefined) {
            document.getElementById("celular").value = celular.slice(0, 9) + "-" + celular[9];
        }

    }



}
function cepF() {
    let cep = document.getElementById("cep").value


    if (cep[2] != ".") {

        if (cep[2] != undefined) {
            document.getElementById("cep").value = cep.slice(0, 2) +"." + cep[2];
        }

    }
    if (cep[6] != "-") {

        if (cep[6] != undefined) {
            document.getElementById("cep").value = cep.slice(0, 6) +"-" + cep[6];
        }

    }
   



}

function cnpjF() {
    let cnpj = document.getElementById("cnpj").value


    if (cnpj[2] != ".") {

        if (cnpj[2] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 2) +"." + cnpj[2];
        }

    }
    if (cnpj[6] != ".") {

        if (cnpj[6] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 6) +"." + cnpj[6];
        }

    }
    if (cnpj[10] != "/") {

        if (cnpj[10] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 10) +"/" + cnpj[10];
        }

    }
    if (cnpj[15] != "-") {

        if (cnpj[15] != undefined) {
            document.getElementById("cnpj").value = cnpj.slice(0, 15) +"-" + cnpj[15];
        }

    }
   



}


function codigoF() {
    let codigo = document.getElementById("codigo").value


    if (codigo[2] != "_") {

        if (codigo[2] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 2) +"_" + codigo[2];
        }

    }
    if (codigo[6] != "/") {

        if (codigo[6] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 6) +"/" + codigo[6];
        }

    }
    if (codigo[11] != "-") {

        if (codigo[11] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 11) +"-" + codigo[11];
        }

    }
    if (codigo[15] != ".9.") {

        if (codigo[15] != undefined) {
            document.getElementById("codigo").value = codigo.slice(0, 15) +".9." + codigo[15];
        }   

    }

}

function alerta(){
    alert("Enviado!!!")
}