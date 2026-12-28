import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({
    origin: "",
    credentials: true
}));

const port = 8000;
app.listen(port, () => {
    console.log(`server is listen at : ${port}`);
});