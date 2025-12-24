export interface QuoteData {
  epId: string;
  epTitle: string;
  quoteId: number;
  quote: string;
  quoteEndDisplay: string;
  commentVol: number;
  seconds: number;
}

export interface ChartProps {
  data: QuoteData[];
  onQuoteClick?: (id: number) => void;
  highlightedId?: number | null;
}