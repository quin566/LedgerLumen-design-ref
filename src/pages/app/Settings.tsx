import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function Settings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Workspace Settings</h1>
        <p className="text-slate-500">Manage business profile, team roles, and billing structure.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-1">
          <div className="px-3 py-2 text-sm font-medium rounded-md bg-slate-100 text-slate-900">Business Profile</div>
          <div className="px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 cursor-pointer">Team & Access</div>
          <div className="px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 cursor-pointer">Billing & Subscription</div>
          <div className="px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 cursor-pointer">Data Export</div>
          <div className="px-3 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-50 cursor-pointer">Security</div>
        </div>
        
        <div className="md:col-span-3 space-y-8">
          <div className="bg-white p-6 rounded-lg border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Entity Details</h3>
            <form className="space-y-4 max-w-lg">
              <Input label="Legal Entity Name" defaultValue="LedgerLumen LLC" />
              <Input label="Employer Identification Number (EIN)" defaultValue="XX-XXXXXXX" type="password" />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">State of Incorporation</label>
                  <select className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm">
                    <option>California</option>
                    <option>Delaware</option>
                    <option>Wyoming</option>
                  </select>
                </div>
                <Input label="Fiscal Year End" defaultValue="December 31" />
              </div>
              <Button className="mt-2">Save Parameters</Button>
            </form>
          </div>
          
          <div className="bg-white p-6 rounded-lg border border-red-200 border-dashed">
            <h3 className="text-lg font-semibold text-red-600 mb-2">Danger Zone</h3>
            <p className="text-sm text-slate-600 mb-4">Permanently purge all ledger data. This action is irreversible and violates standard retention policies unless authorized.</p>
            <Button variant="danger">Delete Workspace</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
