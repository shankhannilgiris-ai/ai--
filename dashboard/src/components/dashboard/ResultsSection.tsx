import { CheckCircle2, FileSearch, ShieldCheck, XCircle } from "lucide-react";
import type { TestResult } from "../../types";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { cn } from "../../lib/utils";

interface ResultsSectionProps {
    result: TestResult | null;
}

export const ResultsSection = ({ result }: ResultsSectionProps) => {
    if (!result) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Test Status Card */}
            <Card className={cn(
                "border-l-4 shadow-md",
                result.status === 'PASS'
                    ? "border-l-green-500"
                    : "border-l-red-500"
            )}>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-bold uppercase text-slate-500">Test Execution Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-3">
                        {result.status === 'PASS' ? (
                            <CheckCircle2 className="w-8 h-8 text-green-500" />
                        ) : (
                            <XCircle className="w-8 h-8 text-red-500" />
                        )}
                        <div>
                            <div className="text-2xl font-bold">{result.status}</div>
                            {result.failureReason && (
                                <p className="text-sm text-red-600 mt-1">{result.failureReason}</p>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Log Analysis Card */}
            <Card className="border-l-4 border-l-blue-400 shadow-md">
                <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                        <FileSearch className="w-4 h-4 text-slate-500" />
                        <CardTitle className="text-sm font-bold uppercase text-slate-500">Log Analysis</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-700 leading-relaxed">
                        {result.logSummary || "No logs analyzed."}
                    </p>
                </CardContent>
            </Card>

            {/* Self Healing Card */}
            <Card className="border-l-4 border-l-purple-500 shadow-md">
                <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-purple-600" />
                        <CardTitle className="text-sm font-bold uppercase text-slate-500">Self-Healing Action</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    {result.selfHealingAction ? (
                        <div className="bg-purple-50 p-3 rounded-md border border-purple-100">
                            <span className="text-sm font-medium text-purple-900">{result.selfHealingAction}</span>
                        </div>
                    ) : (
                        <span className="text-sm text-slate-400 italic">No self-healing required.</span>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
