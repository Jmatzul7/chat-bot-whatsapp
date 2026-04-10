const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const IntentHandler = require('./handlers/intent-handler');
require('dotenv').config();

// Inicializar el cliente de WhatsApp
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

// Inicializar el manejador de intenciones
const intentHandler = new IntentHandler();

// Mostrar QR para autenticación
client.on('qr', (qr) => {
    console.log('📱 Escanea este QR con WhatsApp:');
    qrcode.generate(qr, { small: true });
});

// Cuando el bot está listo
client.on('ready', () => {
    console.log('Bot de WhatsApp iniciado correctamente');
});

// Función para evitar respuestas duplicadas
const processedMessages = new Set();

// Escuchar mensajes entrantes
client.on('message', async (message) => {
    try {
        // Verificar que no sea un mensaje del propio bot
        if (message.fromMe) return;

        // Evitar procesar el mismo mensaje múltiples veces
        if (processedMessages.has(message.id.id)) return;
        processedMessages.add(message.id.id);

        // Limitar el tamaño del Set para evitar memory leak
        if (processedMessages.size > 1000) {
            processedMessages.clear();
        }

        const now = new Date();

        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        const timenow = (`${hours}:${minutes}:${seconds}`);

        console.log(`📨 ${timenow}:  Mensaje recibido de ${message.from}: ${message.body}`);

        // Detectar la intención del mensaje
        const intent = intentHandler.detectIntent(message.body, message.from);
        console.log(`Intención detectada: ${intent}`);

        // Generar respuesta según la intención
        const response = intentHandler.generateResponse(intent, message.body);

        // Simular que el bot está escribiendo
        await client.sendPresenceAvailable();
        await message.reply(response);

        console.log(`Respuesta enviada a ${message.from}`);
    } catch (error) {
        console.error('Error procesando mensaje:', error);

        // Enviar mensaje de error amigable
        try {
            await message.reply('⚠️ Lo siento, hubo un error procesando tu mensaje. Por favor, intenta de nuevo más tarde.');
        } catch (replyError) {
            console.error('Error enviando respuesta de error:', replyError);
        }
    }
});

// Manejar errores del cliente
client.on('disconnected', (reason) => {
    console.log(' Cliente desconectado:', reason);
    process.exit(1);
});

// Iniciar el bot
client.initialize().catch(error => {
    console.error('Error al inicializar el bot:', error);
    process.exit(1);
});

// Manejar señales de terminación
process.on('SIGINT', () => {
    console.log('\n🛑 Apagando el bot...');
    client.destroy();
    process.exit(0);
});