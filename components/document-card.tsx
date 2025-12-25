import type { DocumentEntry } from "@/lib/knowledge-base"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface DocumentCardProps {
  document: DocumentEntry
}

export function DocumentCard({ document }: DocumentCardProps) {
  // Color coding for source types
  const sourceTypeColors = {
    Law: "bg-primary/10 text-primary border-primary/20",
    SOP: "bg-secondary/10 text-secondary border-secondary/20",
    Policy: "bg-accent/10 text-accent border-accent/20",
    Regulation: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  }

  // Calculate confidence color
  const getConfidenceColor = (score: number) => {
    if (score >= 0.9) return "text-chart-4"
    if (score >= 0.8) return "text-secondary"
    return "text-muted-foreground"
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{document.caseReference}</p>
            <CardTitle className="text-lg font-semibold leading-tight text-balance">{document.documentName}</CardTitle>
          </div>
          <Badge variant="outline" className={`shrink-0 ${sourceTypeColors[document.sourceType]}`}>
            {document.sourceType}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Metadata grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div>
            <span className="text-muted-foreground">Jurisdiction:</span>
            <span className="ml-2 font-medium">{document.jurisdiction}</span>
          </div>
          <div>
            <span className="text-muted-foreground">State/Region:</span>
            <span className="ml-2 font-medium">{document.stateRegion}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Claim Type:</span>
            <span className="ml-2 font-medium">{document.claimType}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Section:</span>
            <span className="ml-2 font-mono text-xs">{document.section}</span>
          </div>
        </div>

        {/* Clause and Page */}
        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Clause:</span>
            <span className="ml-2 font-medium">{document.clause}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Page:</span>
            <span className="ml-2 font-medium">{document.pageNumber}</span>
          </div>
        </div>

        {/* Paragraph extract */}
        <div className="rounded-md bg-muted/50 p-3">
          <p className="text-sm leading-relaxed text-pretty">{document.paragraphExtract}</p>
        </div>

        {/* Relevance explanation */}
        <div className="rounded-md border border-primary/20 bg-primary/5 p-3">
          <p className="text-sm font-medium text-primary">{document.relevance}</p>
        </div>

        {/* Footer metadata */}
        <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
          <span>Last Updated: {new Date(document.lastUpdated).toLocaleDateString()}</span>
          <span className={`font-semibold ${getConfidenceColor(document.confidenceScore)}`}>
            Confidence: {(document.confidenceScore * 100).toFixed(0)}%
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
