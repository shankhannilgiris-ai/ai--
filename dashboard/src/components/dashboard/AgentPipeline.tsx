import type { Agent } from "../../types";
import { AgentCard } from "./AgentCard";
import { ArrowRight } from "lucide-react";

interface AgentPipelineProps {
    agents: Agent[];
}

export const AgentPipeline = ({ agents }: AgentPipelineProps) => {
    return (
        <div className="w-full overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max items-stretch px-1">
                {agents.map((agent, index) => (
                    <div key={agent.id} className="flex items-center gap-4">
                        <AgentCard agent={agent} />
                        {index < agents.length - 1 && (
                            <div className="text-slate-300 shrink-0">
                                <ArrowRight className="w-6 h-6" />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
