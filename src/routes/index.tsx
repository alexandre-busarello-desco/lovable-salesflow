import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DollarSign, Repeat, UserCheck, ClipboardList } from "lucide-react";
import { TopBar } from "@/components/dashboard/TopBar";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { LeadsChart } from "@/components/dashboard/LeadsChart";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { getKpis, type Range } from "@/components/dashboard/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — SalesFlow" },
      { name: "description", content: "Visão geral do desempenho de vendas no SalesFlow CRM." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [range, setRange] = useState<Range>("30 dias");
  const k = getKpis(range);

  return (
    <div className="space-y-6">
      <TopBar range={range} onRangeChange={setRange} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={DollarSign}
          iconBg="bg-primary/10"
          iconColor="text-primary"
          label="Receita Total"
          value={k.receita}
          delta={k.receitaDelta}
          positive={k.receitaPositive}
        />
        <KpiCard
          icon={Repeat}
          iconBg="bg-success/10"
          iconColor="text-success"
          label="Taxa de Conversão"
          value={k.conversao}
          delta={k.conversaoDelta}
          positive={k.conversaoPositive}
        />
        <KpiCard
          icon={UserCheck}
          iconBg="bg-amber-500/10"
          iconColor="text-amber-600"
          label="Clientes em Potencial"
          value={k.potencial}
          delta={k.potencialDelta}
          positive={k.potencialPositive}
        />
        <KpiCard
          icon={ClipboardList}
          iconBg="bg-blue-500/10"
          iconColor="text-blue-600"
          label="Total de Leads"
          value={k.leads}
          delta={k.leadsDelta}
          positive={k.leadsPositive}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RevenueChart range={range} />
        <LeadsChart range={range} />
      </div>

      <ActivityFeed range={range} />
    </div>
  );
}
