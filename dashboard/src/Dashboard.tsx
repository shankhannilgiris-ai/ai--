import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { AGENTS } from "./types";
import type { Agent, AgentStatus, TestResult } from "./types";
import { Button } from "./components/ui/Button";
import { Header } from "./components/dashboard/Header";
import { BRDSection } from "./components/dashboard/BRDSection";
import { AgentPipeline } from "./components/dashboard/AgentPipeline";
import { ResultsSection } from "./components/dashboard/ResultsSection";

// Default BRD Content
const DEFAULT_BRD = `1. Introduction
The purpose of this document is to define the business requirements for an Online Shopping Web Application. The application allows users to browse products, manage their accounts, and place orders securely.

2. Business Objective
- Provide a smooth and secure online shopping experience
- Allow users to search, purchase, and manage orders efficiently
- Ensure system reliability through proper testing and automation

3. Scope of the Application
In-Scope Features:
- User Registration and Login
- Product Search and Viewing
- Cart Management
- Order Placement
- Logout functionality

4. Functional Requirements
5.1 User Authentication
- The system shall allow users to register using email and password.
- The system shall allow users to login with valid credentials.
- The system shall display an error message for invalid login attempts.

5.2 Product Search and Viewing
- The system shall allow users to search for products using keywords.
- The system shall display product details such as name, price, and description.

...`;

export default function Dashboard() {
    const [agents, setAgents] = useState<Agent[]>(AGENTS);
    const [isSimulating, setIsSimulating] = useState(false);
    const [testResult, setTestResult] = useState<TestResult | null>(null);

    const runSimulation = async () => {
        if (isSimulating) return;
        setIsSimulating(true);
        setTestResult(null);

        // Reset agents
        setAgents(prev => prev.map(a => ({ ...a, status: 'idle' })));

        // Helper to update agent status
        const updateAgentStatus = (id: string, status: AgentStatus) => {
            setAgents(prev => prev.map(a => a.id === id ? { ...a, status } : a));
        };

        const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

        // Simulation Sequence
        try {
            // 1. Grooming
            updateAgentStatus('grooming', 'running');
            await delay(1500);
            updateAgentStatus('grooming', 'completed');

            // 2. Generation
            updateAgentStatus('generation', 'running');
            await delay(1500);
            updateAgentStatus('generation', 'completed');

            // 3. Automation
            updateAgentStatus('automation', 'running');
            await delay(2000);
            updateAgentStatus('automation', 'completed');

            // 4. Pass/Fail
            updateAgentStatus('pass-fail', 'running');
            await delay(1500);
            updateAgentStatus('pass-fail', 'completed');

            // 5. Log Detection
            updateAgentStatus('log-detection', 'running');
            await delay(1500);
            updateAgentStatus('log-detection', 'completed');

            // 6. Self-Healing (Run briefly to show it's active/checking)
            updateAgentStatus('self-healing', 'running');
            await delay(1500);
            updateAgentStatus('self-healing', 'completed');

            // Final Result
            setTestResult({
                status: 'PASS',
                logSummary: 'Log analysis complete. No critical errors found. 2 minor warnings auto-resolved.',
                selfHealingAction: 'Selector update validated successfully.'
            });

        } catch (error) {
            console.error("Simulation error", error);
        } finally {
            setIsSimulating(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
            <Header />

            <main className="flex-1 container mx-auto px-4 py-8 space-y-8">

                {/* Top Section: BRD and Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <BRDSection content={DEFAULT_BRD} />
                    </div>

                    <div className="space-y-6">
                        {/* Action Card */}
                        <div className="bg-white p-6 rounded-lg border shadow-sm space-y-4">
                            <h2 className="text-xl font-semibold mb-4">Control Center</h2>
                            <p className="text-sm text-slate-500 mb-6">
                                Initiate the autonomous testing pipeline. Agents will sequentially parse requirements, generate tests, and execute them.
                            </p>
                            <Button
                                size="lg"
                                className="w-full text-md h-14 shadow-lg hover:shadow-xl transition-all"
                                onClick={runSimulation}
                                disabled={isSimulating}
                            >
                                {isSimulating ? (
                                    <>
                                        <RotateCcw className="mr-2 h-5 w-5 animate-spin" />
                                        Running AI Agents...
                                    </>
                                ) : (
                                    <>
                                        <Play className="mr-2 h-5 w-5" />
                                        Run AI Test Automation
                                    </>
                                )}
                            </Button>
                        </div>

                        {/* System Status / Mini Metrics */}
                        <div className="bg-white p-6 rounded-lg border shadow-sm">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">System Metrics</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-600">Active Agents</span>
                                    <span className="font-mono font-medium">6</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-600">Test Coverage</span>
                                    <span className="font-mono font-medium text-green-600">98.5%</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-600">Self-Healing Rate</span>
                                    <span className="font-mono font-medium text-blue-600">100%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pipeline Visualization */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Agent Pipeline Real-time View</h2>
                        {isSimulating && (
                            <span className="text-xs font-mono text-blue-600 animate-pulse">
                                LIVE EXECUTION IN PROGRESS...
                            </span>
                        )}
                    </div>
                    <AgentPipeline agents={agents} />
                </section>

                {/* Results Section */}
                {testResult && (
                    <section className="pt-4 border-t">
                        <h2 className="text-xl font-bold mb-6">Execution Results</h2>
                        <ResultsSection result={testResult} />
                    </section>
                )}

            </main>

            {/* Footer */}
            <footer className="bg-white border-t py-6 text-center text-slate-400 text-sm">
                <p>© 2026 AI-Assisted Intelligent Test Automation Platform. Deepmind / Antigravity Demo.</p>
            </footer>
        </div>
    );
}
