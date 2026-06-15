import express from 'express';
import { EtlOrchestrator } from './services/EtlOrchestrator.js';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', async (req, res) => {
  const etl = new EtlOrchestrator();
  await etl.executePipeline();
  res.json({
    message: "ETL Pipeline Process Completed",
    status: etl.getPipelineStatus()
  });
});

app.listen(port, () => console.log(`Server running on port ${port}`));