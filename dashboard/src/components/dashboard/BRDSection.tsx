import { FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Textarea } from "../ui/Textarea";

interface BRDSectionProps {
    content: string;
}

export const BRDSection = ({ content }: BRDSectionProps) => {
    return (
        <Card className="h-full flex flex-col shadow-md">
            <CardHeader className="bg-slate-50 border-b">
                <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <CardTitle className="text-lg">Business Requirement Document (BRD)</CardTitle>
                </div>
                <p className="text-xs text-muted-foreground">
                    Input requirements used for test generation
                </p>
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <Textarea
                    readOnly
                    value={content}
                    className="h-96 w-full resize-none border-0 focus-visible:ring-0 p-6 font-mono text-sm leading-relaxed text-slate-700 bg-white"
                />
            </CardContent>
        </Card>
    );
};
