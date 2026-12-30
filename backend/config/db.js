import mongoose from "mongoose";

export const connectDB = async () => {

    await mongoose.connect('mongodb+srv://pushkarbhoge:pushkarbhoge123@cluster0.yhs9779.mongodb.net/InvoiceAI')
    .then(() => console.log("Connected to MongoDB"))
};


// AI Suggested Fix:
await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
console.log("Connected to MongoDB");
