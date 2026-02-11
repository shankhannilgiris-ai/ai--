export type AgentStatus = 'idle' | 'running' | 'completed' | 'failed';

export interface Agent {
    id: string;
    name: string;
    description: string;
    status: AgentStatus;
}

export interface TestResult {
    status: 'PASS' | 'FAIL' | null;
    failureReason?: string;
    logSummary?: string;
    selfHealingAction?: string;
}

export const AGENTS: Agent[] = [
    {
        id: 'grooming',
        name: 'Requirement Grooming Agent',
        description: 'Analyzes BRD and extracts test scenarios',
        status: 'idle'
    },
    {
        id: 'generation',
        name: 'Test Case Generation Agent',
        description: 'Generates detailed test cases from scenarios',
        status: 'idle'
    },
    {
        id: 'automation',
        name: 'Automation Agent',
        description: 'Converts test cases into executable scripts',
        status: 'idle'
    },
    {
        id: 'pass-fail',
        name: 'Pass / Fail Agent',
        description: 'Executes tests and determines pass/fail status',
        status: 'idle'
    },
    {
        id: 'log-detection',
        name: 'Log Detection Agent',
        description: 'Monitors logs for errors during execution',
        status: 'idle'
    },
    {
        id: 'self-healing',
        name: 'Self-Healing Agent',
        description: 'Attempts to fix identified issues automatically',
        status: 'idle'
    }
];
