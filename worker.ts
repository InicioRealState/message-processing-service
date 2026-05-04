import Redis from "ioredis";
import mongoose from "mongoose";

const redis = new Redis(process.env.REDIS_URL!);

export const startWorker = async () => {
  while (true) {
    const data = await redis.brpop("queue:messages", 0);
    const message = JSON.parse(data![1]);

    await mongoose.connection.collection("messages").insertOne(message);

    await redis.publish("messages", JSON.stringify(message));
  }
};