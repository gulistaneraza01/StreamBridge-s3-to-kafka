# Queue S3 Kafka Consumer

A TypeScript-based Kafka consumer application that connects to a Kafka broker to consume messages from the `video-uploads` topic.

## Features

- Connect to Kafka broker using SASL authentication
- Consume messages from the `video-uploads` topic
- SSL/TLS support for secure connections
- TypeScript with strict type checking
- Automatic reconnection and message handling

## Prerequisites

- Node.js (v18 or higher recommended)
- pnpm (v10.18.2 or compatible)
- Access to a Kafka broker with SASL authentication
- SSL certificate (stored in `src/secrets/`)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd queue-s3-kafka
```

2. Install dependencies:

```bash
pnpm install
```

3. Create a `.env` file in the root directory with the following environment variables:

```env
KAFKA_BROKER=your-kafka-broker-address
KAFKA_USER=your-kafka-username
KAFKA_PASSWORD=your-kafka-password
```

4. Place your SSL certificate file in `src/secrets/` directory (if required by your Kafka setup).

## Usage

### Development

Run in development mode with hot-reload:

```bash
pnpm dev
```

This will:

- Watch for TypeScript file changes
- Automatically rebuild when files change
- Restart the application using nodemon

### Build

Compile TypeScript to JavaScript:

```bash
pnpm build
```

The compiled output will be in the `dist/` directory.

### Production

Run the compiled application:

```bash
pnpm start
```

### Watch Mode

Watch for changes and rebuild:

```bash
pnpm watch
```

### Serve Mode

Start the application with nodemon (requires build first):

```bash
pnpm serve
```

## How It Works

1. The application connects to the configured Kafka broker using SASL/PLAIN authentication
2. Subscribes to the `video-uploads` topic from the beginning
3. Consumes messages and logs them to the console
4. Runs continuously, processing messages as they arrive

### Message Processing

The consumer logs each message with:

- Topic name
- Partition number
- Message value (converted to string)

## Project Structure

```
queue-s3-kafka/
├── src/
│   ├── config/
│   │   └── kafkaClient.ts     # Kafka client configuration
│   ├── utils/
│   │   └── constaints.ts      # Environment variables
│   ├── secrets/               # SSL certificates (gitignored)
│   └── index.ts               # Main entry point
├── dist/                      # Compiled JavaScript output
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

### Kafka Client

The Kafka client is configured in `src/config/kafkaClient.ts` with:

- Client ID: `mail-app`
- SASL mechanism: `plain`
- SSL enabled with `rejectUnauthorized: false`

### Consumer Group

The consumer runs with group ID: `email-group`

## Scripts

- `pnpm build` - Compile TypeScript to JavaScript
- `pnpm start` - Run the compiled application
- `pnpm watch` - Watch for changes and rebuild
- `pnpm serve` - Run with nodemon (requires build first)
- `pnpm dev` - Run in development mode (watch + serve concurrently)

## Technologies

- **TypeScript** - Type-safe JavaScript
- **KafkaJS** - Kafka client for Node.js
- **dotenv** - Environment variable management
- **nodemon** - Automatic server restarting
- **concurrently** - Run multiple commands concurrently

## Environment Variables

| Variable         | Description          | Required |
| ---------------- | -------------------- | -------- |
| `KAFKA_BROKER`   | Kafka broker address | Yes      |
| `KAFKA_USER`     | SASL username        | Yes      |
| `KAFKA_PASSWORD` | SASL password        | Yes      |
