export type WorkflowStepRole = "source" | "process" | "decision" | "ai" | "output";

export type WorkflowPath = {
  label: string;
  steps: string[];
};

/** Straight pipeline — most workflows */
export type LinearWorkflow = {
  type: "linear";
  steps: string[];
};

/** Decision splits into paths, then merges into a shared tail */
export type ForkWorkflow = {
  type: "fork";
  head: string[];
  decision: string;
  paths: WorkflowPath[];
  tail: string[];
};

export type Workflow = LinearWorkflow | ForkWorkflow;
