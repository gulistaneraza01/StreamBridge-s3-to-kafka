import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "mail-app",
  brokers: [process.env.KAFKA_BROKER],
  ssl: {
    rejectUnauthorized: false,
  },
  sasl: {
    mechanism: process.env.KAFKA_USERNAME,
    username: process.env.KAFKA_PASSWORD,
    password: process.env.KAFKA_MECHANISM,
  },
});

const producer = kafka.producer();

export const handler = async (event) => {
  console.log("S3 Event:", JSON.stringify(event, null, 2));

  const record = event.Records[0];
  const bucket = record.s3.bucket.name;
  const key = decodeURIComponent(record.s3.object.key.replace(/\+/g, " "));

  const message = {
    bucket,
    key,
    eventTime: record.eventTime,
  };

  await producer.connect();
  await producer.send({
    topic: "video-uploads",
    messages: [{ value: JSON.stringify(message) }],
  });

  console.log("✅ Message sent to Kafka:", message);
  await producer.disconnect();

  return { statusCode: 200, body: "Kafka message sent successfully" };
};
