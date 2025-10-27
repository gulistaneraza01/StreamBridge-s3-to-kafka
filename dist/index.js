import kafkaClient from "./config/kafkaClient.js";
async function init() {
    const consumer = kafkaClient.consumer({ groupId: "email-group" });
    try {
        await consumer.connect();
        console.log("✅Connected to Kafka successfully");
        await consumer.subscribe({ topic: "video-uploads", fromBeginning: true });
        await consumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                console.log({
                    topic,
                    partition,
                    value: message.value?.toString(),
                });
            },
        });
    }
    catch (error) {
        console.error("Error connecting to Kafka:", error);
        process.exit(1);
    }
}
init();
//# sourceMappingURL=index.js.map