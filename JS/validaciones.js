function validarUsuario(usuario) {
    if (!usuario || usuario.trim().length === 0) {
        return false;
    }

    const texto = usuario.trim();
    if (texto.length < 4) {
        return false;
    }

    for (let i = 0; i < texto.length; i++) {
        const letra = texto[i];
        if (letra === ' ') {
            return false;
        }
    }

    return true;
}


function validarCorreo(correo) {
    if (!correo || correo.trim().length === 0) {
        return false;
    }

    let encontradoArroba = false;
    let antesArroba = 0;
    let despuesArroba = 0;
    let tienePuntoDespues = false;

    for (let i = 0; i < correo.length; i++) {
        const letra = correo[i];

        if (letra === ' ') {
            return false;
        }

        if (letra === '@') {
            if (encontradoArroba) {
                return false;
            }
            encontradoArroba = true;
            if (i === 0 || i === correo.length - 1) {
                return false;
            }
            continue;
        }

        if (!encontradoArroba) {
            antesArroba++;
        } else {
            despuesArroba++;
            if (letra === '.') {
                tienePuntoDespues = true;
            }
        }
    }

    return encontradoArroba && antesArroba > 0 && despuesArroba > 1 && tienePuntoDespues;
}

function validarPassword(password) {
    if (!password || password.length < 8) {
        return false;
    }

    let tieneLetra = false;
    let tieneNumero = false;

    for (let i = 0; i < password.length; i++) {
        const letra = password[i];

        if (letra === ' ') {
            return false;
        }

        if (letra >= '0' && letra <= '9') {
            tieneNumero = true;
            continue;
        }

        if ((letra >= 'A' && letra <= 'Z') || (letra >= 'a' && letra <= 'z')) {
            tieneLetra = true;
            continue;
        }
    }

    return tieneLetra && tieneNumero;
}

function validarConfirmPassword(password, confirmarPassword) {
    if (!confirmarPassword || confirmarPassword.length === 0) {
        return false;
    }
    return password === confirmarPassword;
}

