
export class EtlOrchestrator {
  private pipelineSteps = [
    { name: 'Extract', status: 'pending', retryCount: 0, latency: 0 },
    { name: 'Transform', status: 'pending', retryCount: 0, latency: 0 },
    { name: 'Load', status: 'pending', retryCount: 0, latency: 0 },
    { name: 'Aggregate', status: 'pending', retryCount: 0, latency: 0 }
  ];

  async executePipeline() {
    for (const step of this.pipelineSteps) {
      const start = Date.now();
      step.status = 'processing';

      try {
        await this.runStep(step.name);
        step.status = 'success';
        step.latency = Date.now() - start;
        console.log(`${step.name} completed in ${step.latency} ms`);
      } catch {
        step.status = 'failed';
        step.latency = Date.now() - start;
        console.error(`Step ${step.name} failed. Rolling back...`);
        await this.rollbackPipeline();
        break;
      }
    }

    console.table(this.pipelineSteps);
  }

  private async runStep(name: string) {
    await new Promise(resolve => setTimeout(resolve, 100));

    if (name === 'Transform' && Math.random() < 0.3) {
      throw new Error('Data validation and formatting failure.');
    }
  }

  private async rollbackPipeline() {
    for (let i = this.pipelineSteps.length - 1; i >= 0; i--) {
      const step = this.pipelineSteps[i];

      if (step.status === 'success' || step.status === 'processing') {
        step.status = 'compensated';
        console.log(`Rollback: ${step.name}`);
      }
    }
  }

  getPipelineStatus() {
    return this.pipelineSteps;
  }
}
