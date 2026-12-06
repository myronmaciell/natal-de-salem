
import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

async function testarBanco() {

    console.log("Iniciando teste do Firestore...");

    try {

        const referencia = collection(db, "teste_conexao");

        const resultado = await getDocs(referencia);

        if (resultado.empty) {
            console.log("Banco conectado, mas não existem documentos.");
            return;
        }

        resultado.forEach((documento) => {

            console.log("Documento encontrado:");

            console.log(documento.id, documento.data());

        });

        console.log("Teste do Firestore concluído com sucesso!");

    } catch (erro) {

        console.error("Erro ao consultar Firestore:", erro);

    }

}

testarBanco();
