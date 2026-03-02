import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express'
import { connectDB } from './config/db.js';
import path from 'path';
import invoiceRouter from './routes/invoiceRouter.js';
import businessProfileRouter from './routes/businessProfileRouter.js';
import aiInvoiceRouter from './routes/aiinvoiceRouter.js';




const app = express();
const port = 4000;

// MIDDLEWARES
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json({limit: '20mb'}));
app.use(clerkMiddleware());
app.use(express.urlencoded({ limit: '20mb', extended: true }));

// DB
connectDB();


// ROUTES
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/api/invoices', invoiceRouter);
app.use('/api/businessProfile', businessProfileRouter);
app.use('/api/ai', aiInvoiceRouter);


app.get('/', (req, res) => {
    res.send('Api working');
});

app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
});
