import path from "node:path";
import express from "express";
import homeRouter from "./routes/home.js";
import articlesRouter from "./routes/articles.js";
import { startScraperJob } from "./jobs/scraperJob.js";

const app = express();

// "../public" resolves correctly from both src/ (dev) and dist/ (production)
app.use(express.static(path.join(import.meta.dirname, "..", "public")));

app.get("/health", (_req, res) => {
    res.send("ok");
});

app.use("/", homeRouter);
app.use("/api/articles", articlesRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`News API running on port ${PORT}`), 
    startScraperJob();
});;

