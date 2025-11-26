const fs = require("fs");
//LOCAL
// require('dotenv').config({ path: './src/.env' });
// REMOTE
require('dotenv').config();

process.env.AWS_SDK_JS_SUPPRESS_MAINTENANCE_MODE_MESSAGE = '1';

// Importa l'SDK AWS
const AWS = require('aws-sdk');
const {SMSAPI} = require("smsapi");

AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_KEY,
    region: 'eu-central-1',
    // signatureVersion: 'v4',
});

// Crea un'istanza di SNS
const sns = new AWS.SNS();

// Parametri per l'invio dell'SMS
const params = {
    Message: 'Questo è un messaggio di prova www.ciccio.com/g5v6h8b inviato 8564 gli 84668852 tramite AWS SNS 3552126666',
    PhoneNumber: '+393333333333',
    MessageAttributes: {
        'AWS.SNS.SMS.SenderID': {
            DataType: 'String',
            // BinaryValue: Buffer.from('...') || 'STRING_VALUE' /* Strings will be Base-64 encoded on your behalf */,
            StringValue: 'Ciccio'
        },
        // 'AWS.SNS.SMS.MaxPrice': {
        //     DataType: 'Number',
        //     StringValue: '0.10' // Costo massimo per SMS in USD
        // },
        'AWS.SNS.SMS.SMSType': {
            DataType: 'String',
            // StringValue: 'Promotional',
            StringValue: 'Transactional',
        },
        // 'AWS.SNS.SMS.OriginationIdentity': {
        //     DataType: 'String',
        //     StringValue: 'String'
        // },
    },
    // MessageDeduplicationId: 'STRING_VALUE',
    // MessageGroupId: 'STRING_VALUE',
    // MessageStructure: 'STRING_VALUE',
    // Subject: 'subject otp',
    // TargetArn: 'STRING_VALUE',
    // TopicArn: 'STRING_VALUE'
};

// Invia l'SMS
sns.publish(params, (err, data) => {
    if (err) {
        console.error("Errore nell'invio dell'SMS:");
        console.error(err);
    } else {
        console.log("SMS inviato con successo! ID messaggio:");
        console.log(data);
    }
});

