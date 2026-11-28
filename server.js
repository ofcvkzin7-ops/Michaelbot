const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let mensagensRecebidas = [];

app.post('/api/michaelofc/chat', (req, res) => {
    const textoUsuario = req.body.texto.toLowerCase().trim();
    let respostaBot;

    if(textoUsuario.includes("oi") || textoUsuario.includes("olá") || textoUsuario.includes("e aí")){
        respostaBot = "E aí! Eu sou o BOT‑MICHAEL WEB! Clica no botão verde se quiser falar diretamente comigo no WhatsApp!";
    }
    else if(textoUsuario.includes("pack") || textoUsuario.includes("drum kit")){
        respostaBot = "✅ Confira a aba de downloads para pegar os packs gratuitos!";
    }
    else if(textoUsuario.includes("preço") || textoUsuario.includes("quanto custa")){
        respostaBot = "💸 Clica no botão verde do WhatsApp para saber os valores!";
    }
    else{
        respostaBot = "✅ Mensagem recebida! Clica no botão verde para mandar sua mensagem completa no WhatsApp!";
    }

    mensagensRecebidas.push({
        mensagemUsuario: req.body.texto,
        data: new Date().toLocaleString("pt-BR")
    });

    res.json({
        resposta: respostaBot
    });
});

app.get('/api/michaelofc/mensagens', (req, res) => {
    res.json(mensagensRecebidas);
});

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
    console.log("✅ API MICHAELOFC RODANDO!");
});
