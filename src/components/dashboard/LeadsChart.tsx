import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getLeads, type Range } from "./data";

const subtitles: Record<Range, string> = {
  "Hoje": "Hoje, por horário",
  "7 dias": "Últimos 7 dias",
  "30 dias": "Últimos 30 dias (semanal)",
  "90 dias": "Últimos 90 dias (mensal)",
};

export function LeadsChart({ range }: { range: Range }) {
  const data = getLeads(range);
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">Evolução de Leads e Conversões</h3>
        <p className="text-xs text-muted-foreground">{subtitles[range]}</p>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="label"
              stroke="var(--muted-foreground)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="var(--muted-foreground)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" />
            <Line
              type="monotone"
              dataKey="leads"
              name="Total de Leads"
              stroke="var(--primary)"
              strokeWidth={2.5}
              dot={{ r: 4, strokeWidth: 0, fill: "var(--primary)" }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="conversoes"
              name="Convertidos"
              stroke="var(--success)"
              strokeWidth={2.5}
              dot={{ r: 4, strokeWidth: 0, fill: "var(--success)" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
