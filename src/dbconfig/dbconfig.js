import mongoose from "mongoose";

const MAX_RETRIES = 3;
const RETRY_DELAY = 5000;

class DatabaseConnection{
    constructor(){
        this.isConnected = false;
        this.retryCount = 0;

        // configure mongoose
        mongoose.set("strictQuery", true);

        mongoose.connection.on("connected", () => {
            this.isConnected = true;
            console.log("Connected to MongoDB");
        });

        mongoose.connection.on("disconnected", () => {
            this.isConnected = false;
            console.log("Disconnected from MongoDB");
            this.handleDisconnection();
        });

        mongoose.connection.on("error", (error) => {
            this.isConnected = false;
            console.error("MongoDB connection error:", error);
        });
    };

    async connect() {
        try {
            if (!process.env.MONGODB_URI) {
                throw new Error("MONGODB_URI is not defined");
            }

            const connectionOptions = {
                useNewUrlParser: true,
                useUnifiedTopology: true,
                maxPoolSize: 6,
                serverSelectionTimeoutMS: 5000,
                socketTimoutMS: 45000,

            };

            if (process.env.NODE_ENV === "development") {
                mongoose.set("debug", true);
            }

            await mongoose.connect(process.env.MONGODB_URI, connectionOptions);
            this.retryCount = 0;

        } catch (error) {
            console.error(error.message);
            await this.handleConnectionError();
        }

    }

    async handleConnectionError() {
        if (this.retryCount < MAX_RETRIES) {
            this.retryCount++;
            console.error("Retrying connection to MongoDB...");
            setTimeout(() => this.connect(), RETRY_DELAY);
        }
    }

    async handleDisconnection() {
        if (!this.isConnected) {
            console.log("Attempting to reconnect from MongoDB...");
            this.connect();
        }
    }

async handleApptermination() {
        try {
            await mongoose.connection.close();
            console.log("MongoDB connection closed");
            process.exit(0);
        } catch (error) {
            console.error("Error closing MongoDB disconnection:", error);
            process.exit(1);

        }
    }

    getconnectionSatus() {
        return {
            isConnected :this.isConnected,
            readyState : mongoose.connection.readyState,
            host : mongoose.connection.host,
            name : mongoose.connection.name,
        }


    }

}

const dbConnection = new DatabaseConnection();

export default dbConnection.connect.bind(dbConnection);
export const getDbStatus = dbConnection.getconnectionSatus.bind(dbConnection);