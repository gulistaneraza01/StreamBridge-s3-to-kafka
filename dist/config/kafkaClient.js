import { Kafka } from "kafkajs";
import { KAFKA_BROKER, KAFKA_PASSWORD, KAFKA_USER, } from "../utils/constaints.js";
const kafkaClient = new Kafka({
    clientId: "mail-app",
    brokers: [KAFKA_BROKER],
    ssl: {
        rejectUnauthorized: false,
    },
    sasl: {
        mechanism: "plain",
        username: KAFKA_USER,
        password: KAFKA_PASSWORD,
    },
});
export default kafkaClient;
//# sourceMappingURL=kafkaClient.js.map