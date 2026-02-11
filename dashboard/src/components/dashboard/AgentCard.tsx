import { motion } from "framer-motion";
import { CheckCircle, Circle, Loader2, XCircle } from "lucide-react";
import type { Agent } from "../../types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { cn } from "../../lib/utils";

interface AgentCardProps {
    agent: Agent;
}

export const AgentCard = ({ agent }: AgentCardProps) => {
    const isRunning = agent.status === 'running';
    const isCompleted = agent.status === 'completed';
    const isFailed = agent.status === 'failed';

    return (
        <motion.div
            layout
            transition={{ duration: 0.3 }}
            className="flex-1 min-w-[200px]"
        >
            <Card className={cn(
                "h-full border-l-4 transition-all duration-300",
                {
                    "border-l-slate-200 opacity-70": agent.status === 'idle',
                    "border-l-blue-500 shadow-md ring-1 ring-blue-100": isRunning,
                    "border-l-green-500 bg-green-50/50": isCompleted,
                    "border-l-red-500 bg-red-50/50": isFailed
                }
            )}>
                <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-700">
                            {agent.name}
                        </CardTitle>
                        <div className="shrink-0">
                            {agent.status === 'idle' && <Circle className="w-4 h-4 text-slate-300" />}
                            {isRunning && <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />}
                            {isCompleted && <CheckCircle className="w-4 h-4 text-green-500" />}
                            {isFailed && <XCircle className="w-4 h-4 text-red-500" />}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-xs text-slate-500 mb-2">{agent.description}</p>
                    <div className="flex items-center justify-between">
                        <span className={cn(
                            "text-xs font-medium px-2 py-1 rounded-full",
                            {
                                "bg-slate-100 text-slate-600": agent.status === 'idle',
                                "bg-blue-100 text-blue-700 animate-pulse": isRunning,
                                "bg-green-100 text-green-700": isCompleted,
                                "bg-red-100 text-red-700": isFailed
                            }
                        )}>
                            {agent.status.toUpperCase()}
                        </span>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};
