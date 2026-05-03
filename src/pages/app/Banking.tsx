import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Landmark, ArrowRight, RefreshCw, Key } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function Banking() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Connected Accounts</h1>
          <p className="text-slate-500">Manage real-time bank feeds and credentials.</p>
        </div>
        <Button className="gap-2"><Landmark className="h-4 w-4" /> Link New Bank</Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Chase Business Checking</CardTitle>
              <Badge variant="success">Syncing</Badge>
            </div>
            <CardDescription className="font-mono text-xs mt-1">...4492</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm font-medium text-slate-500">Current Balance</p>
                <p className="text-3xl font-bold font-mono tracking-tight text-slate-900">$84,210.50</p>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1"><RefreshCw className="h-3 w-3" /> Updated 2m ago</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="w-full">View Transactions</Button>
              <Button variant="ghost" size="sm" className="px-3"><Key className="h-4 w-4" /></Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Brex Corporate Card</CardTitle>
              <Badge variant="danger">Auth Required</Badge>
            </div>
            <CardDescription className="font-mono text-xs mt-1">...1002</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm font-medium text-slate-500">Current Balance</p>
                <p className="text-3xl font-bold font-mono tracking-tight text-slate-900">$4,302.21</p>
              </div>
              <p className="text-xs text-red-500 flex items-center gap-1">Sync failed yesterday</p>
            </div>
            <div className="flex gap-2">
              <Button variant="danger" size="sm" className="w-full">Reconnect via Plaid</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
