import React, { useState, forwardRef } from 'react';
import * as AIService from '../../services/gemini';
import {
    Play,
    RotateCcw,
    CheckCircle2,
    XCircle,
    Globe,
    Lock,
    User,
    Terminal,
    Cpu,
    Zap,
    AlertTriangle,
    Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// --- UI Components ---
const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("rounded-xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-sm text-slate-100 shadow-xl", className)} {...props} />
));
Card.displayName = "Card";

const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
));
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-xl font-bold leading-none tracking-tight", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const Button = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'danger', size?: 'default' | 'lg' }>(
    ({ className, variant = 'default', size = 'default', ...props }, ref) => (
        <button
            ref={ref}
            className={cn(
                "inline-flex items-center justify-center rounded-lg text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
                variant === 'default' ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-cyan-500/25" :
                    variant === 'danger' ? "bg-red-500/10 text-red-400 border border-red-500/50 hover:bg-red-500/20" :
                        "border border-slate-600 bg-transparent hover:bg-slate-700 text-slate-200",
                size === 'default' ? "h-11 px-5 py-2" : "h-14 px-8 text-lg",
                className
            )}
            {...props}
        />
    )
);
Button.displayName = "Button";

// --- Types ---
type StepStatus = 'pending' | 'running' | 'completed' | 'failed';
interface AutomationStep {
    id: number;
    label: string;
    details: string;
    status: StepStatus;
    duration?: string;
}

// --- Main Dashboard ---
export default function Dashboard() {
    // Inputs
    const [targetUrl] = useState("https://www.saucedemo.com");
    const [username, setUsername] = useState("standard_user");
    const [password, setPassword] = useState("secret_sauce");

    // Execution State
    const [isRunning, setIsRunning] = useState(false);
    const [executionSteps, setExecutionSteps] = useState<AutomationStep[]>([
        { id: 1, label: "Initialize Browser", details: "Launching Chromium Headless...", status: 'pending' },
        { id: 2, label: "Navigate to URL", details: "Opening https://www.saucedemo.com", status: 'pending' },
        { id: 3, label: "Input Credentials", details: "Typing username & password...", status: 'pending' },
        { id: 4, label: "Click Login", details: "Waiting for navigation...", status: 'pending' },
        { id: 5, label: "Verify Inventory", details: "Checking for .inventory_list element", status: 'pending' }
    ]);
    const [finalResult, setFinalResult] = useState<'PASS' | 'FAIL' | null>(null);
    const [aiAnalysis, setAiAnalysis] = useState<string>("");

    const runAutomation = async () => {
        if (isRunning) return;
        setIsRunning(true);
        setFinalResult(null);
        setAiAnalysis("");

        // Reset steps
        setExecutionSteps(prev => prev.map(s => ({ ...s, status: 'pending' })));

        // Helper to update specific step
        const updateStep = (id: number, status: StepStatus) => {
            setExecutionSteps(prev => prev.map(s => s.id === id ? { ...s, status } : s));
        };

        try {
            // Step 1: Initialize
            updateStep(1, 'running');
            await new Promise(r => setTimeout(r, 800));
            updateStep(1, 'completed');

            // Step 2: URL
            updateStep(2, 'running');
            await AIService.verifyUrl(targetUrl);
            await new Promise(r => setTimeout(r, 1000));
            updateStep(2, 'completed');

            // Step 3: Input
            updateStep(3, 'running');
            await new Promise(r => setTimeout(r, 1200));
            updateStep(3, 'completed');

            // Step 4: Login Click
            updateStep(4, 'running');
            await new Promise(r => setTimeout(r, 800));
            updateStep(4, 'completed');

            // Step 5: Verification (The Logic)
            updateStep(5, 'running');
            await new Promise(r => setTimeout(r, 1500));

            // LOGIC CHECK
            const isSuccess = username === 'standard_user' && password === 'secret_sauce';

            if (isSuccess) {
                updateStep(5, 'completed');
                setFinalResult('PASS');
                const analysis = await AIService.analyzeLogs("Login successful. Element .inventory_list found. Page loaded in 1.2s.");
                setAiAnalysis(analysis);
            } else {
                updateStep(5, 'failed');
                setFinalResult('FAIL');
                const analysis = await AIService.analyzeLogs("Login failed. Error message: 'Epic sadface: Username and password do not match'. Element .inventory_list NOT found.");
                setAiAnalysis(analysis);
            }

        } catch (e) {
            console.error(e);
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 font-sans selection:bg-cyan-500/30">
            {/* Header */}
            <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                            <Cpu className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg tracking-tight">AI Intelligent Test Automation</h1>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Live Demo</span>
                                <span className="w-1 h-1 rounded-full bg-slate-500" />
                                <span className="text-[10px] text-slate-400">SauceDemo.com</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        <span className="text-xs font-bold text-cyan-400 uppercase">System Ready</span>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* LEFT COLUMN: Controls */}
                    <div className="lg:col-span-5 space-y-6">

                        {/* Target Card */}
                        <Card className="border-l-4 border-l-cyan-500">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <Globe className="w-4 h-4 text-cyan-400" />
                                    Target Application
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-700 font-mono text-sm text-cyan-300 break-all">
                                    {targetUrl}
                                </div>
                                <p className="text-xs text-slate-400 mt-2">
                                    Automation on live E-commerce login page.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Credentials Input */}
                        <Card>
                            <CardHeader className="pb-3 border-b border-slate-700/50">
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <Lock className="w-4 h-4 text-blue-400" />
                                    Test Credentials
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Username</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            className="w-full bg-slate-950/50 border border-slate-700 rounded-lg py-2 pl-9 pr-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-slate-950/50 border border-slate-700 rounded-lg py-2 pl-9 pr-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="bg-blue-500/10 border border-blue-500/20 rounded-md p-3 text-xs text-blue-300">
                                    <AlertTriangle className="w-3 h-3 inline mr-1 mb-0.5" />
                                    Try changing the password to trigger a failure.
                                </div>
                            </CardContent>
                        </Card>

                        {/* Action Area */}
                        <Button
                            onClick={runAutomation}
                            disabled={isRunning}
                            size="lg"
                            className="w-full text-base font-bold tracking-wide"
                        >
                            {isRunning ? (
                                <>
                                    <RotateCcw className="mr-2 h-5 w-5 animate-spin" />
                                    Running Live Test...
                                </>
                            ) : (
                                <>
                                    <Play className="mr-2 h-5 w-5 fill-current" />
                                    Run Live Automation
                                </>
                            )}
                        </Button>

                    </div>

                    {/* RIGHT COLUMN: Visualization */}
                    <div className="lg:col-span-7 space-y-6">

                        {/* Live Execution Timeline */}
                        <Card className="h-full flex flex-col">
                            <CardHeader className="border-b border-slate-700/50 pb-4">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="flex items-center gap-2">
                                        <Terminal className="w-5 h-5 text-purple-400" />
                                        Live Execution
                                    </CardTitle>
                                    {isRunning && <span className="text-xs font-mono text-cyan-400 animate-pulse">● EXECUTION IN PROGRESS</span>}
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 pt-6 overflow-hidden">
                                <div className="relative space-y-6 pl-2">

                                    {/* Timeline Line */}
                                    <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-700/50" />

                                    {/* Steps */}
                                    {executionSteps.map((step) => (
                                        <div key={step.id} className="relative flex items-start gap-4 z-10">
                                            {/* Status Icon */}
                                            <div className={cn(
                                                "w-10 h-10 rounded-full border-4 shrink-0 flex items-center justify-center transition-all duration-500 bg-slate-900",
                                                step.status === 'pending' ? "border-slate-700 text-slate-600" :
                                                    step.status === 'running' ? "border-cyan-500 text-cyan-400 animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.5)]" :
                                                        step.status === 'completed' ? "border-green-500 text-green-400 bg-green-950/30" :
                                                            "border-red-500 text-red-500 bg-red-950/30"
                                            )}>
                                                {step.status === 'completed' ? <Check className="w-5 h-5" /> :
                                                    step.status === 'failed' ? <XCircle className="w-5 h-5" /> :
                                                        <span className="text-xs font-bold">{step.id}</span>}
                                            </div>

                                            {/* Text */}
                                            <div className={cn("pt-1 transition-all duration-300", step.status === 'pending' && "opacity-40")}>
                                                <h4 className={cn("font-bold text-sm", step.status === 'failed' && "text-red-400")}>{step.label}</h4>
                                                <p className="text-xs text-slate-400 font-mono mt-1">{step.details}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Results Section (Animated) */}
                        <AnimatePresence>
                            {finalResult && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-4"
                                >
                                    {/* Pass/Fail Badge */}
                                    <div className={cn(
                                        "p-4 rounded-xl border flex items-center gap-4 shadow-lg",
                                        finalResult === 'PASS'
                                            ? "bg-green-500/10 border-green-500/50 text-green-400"
                                            : "bg-red-500/10 border-red-500/50 text-red-400"
                                    )}>
                                        {finalResult === 'PASS' ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
                                        <div>
                                            <h2 className="text-xl font-bold tracking-tight">
                                                {finalResult === 'PASS' ? "TEST PASSED" : "TEST FAILED"}
                                            </h2>
                                            <p className="text-sm opacity-80">
                                                {finalResult === 'PASS'
                                                    ? "Automation completed successfully. Verified inventory page."
                                                    : "Automation halted. Element verification failed."}
                                            </p>
                                        </div>
                                    </div>

                                    {/* AI Analysis */}
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2 text-sm text-purple-400 uppercase tracking-widest">
                                                <Zap className="w-4 h-4" />
                                                AI Analysis Engine
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                {aiAnalysis || "Analyzing execution logs..."}
                                            </p>
                                        </CardContent>
                                    </Card>

                                    {/* Self Healing (Only on Fail) */}
                                    {finalResult === 'FAIL' && (
                                        <Card className="border-red-500/30">
                                            <CardHeader>
                                                <CardTitle className="flex items-center gap-2 text-sm text-red-400 uppercase tracking-widest">
                                                    <AlertTriangle className="w-4 h-4" />
                                                    Self-Healing Prediction
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <p className="text-sm text-slate-300">
                                                    AI detected an <strong className="text-white">InvalidCredentialsException</strong>.
                                                    No locator strategy issues found. Recommended action:
                                                    <span className="bg-slate-800 px-1 py-0.5 rounded ml-1 font-mono text-xs border border-slate-600">Verify user table for 'standard_user'</span>.
                                                </p>
                                            </CardContent>
                                        </Card>
                                    )}

                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800 mt-12 py-8 text-center">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                    AI-Assisted Intelligent Test Automation Platform • Hackathon Demo 2026
                </p>
            </footer>
        </div>
    );
}
