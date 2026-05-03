import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { UploadCloud, FileText, Image as ImageIcon } from "lucide-react";

export default function Receipts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Document Proofs</h1>
          <p className="text-slate-500">Immutable store of receipts and invoices for audit compliance.</p>
        </div>
        <Button className="gap-2"><UploadCloud className="h-4 w-4" /> Upload Document</Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { id: 1, name: "aws-invoice-apr26.pdf", date: "May 3, 2026", type: "pdf", size: "1.2 MB", linked: true },
          { id: 2, name: "sf-office-supply.jpg", date: "May 2, 2026", type: "image", size: "3.4 MB", linked: false },
          { id: 3, name: "uber-receipt-1029.pdf", date: "May 1, 2026", type: "pdf", size: "0.1 MB", linked: false },
          { id: 4, name: "wework-rent-may.pdf", date: "Apr 28, 2026", type: "pdf", size: "2.1 MB", linked: true },
        ].map((doc) => (
          <Card key={doc.id} className="overflow-hidden flex flex-col">
            <div className="h-32 bg-slate-100 flexitems-center justify-center border-b border-slate-200 relative flex items-center">
              {doc.type === 'pdf' ? <FileText className="h-10 w-10 text-slate-400 mx-auto" /> : <ImageIcon className="h-10 w-10 text-slate-400 mx-auto" />}
            </div>
            <CardContent className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-medium text-slate-900 truncate" title={doc.name}>{doc.name}</p>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>{doc.date}</span>
                  <span>{doc.size}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className={`text-xs font-medium ${doc.linked ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {doc.linked ? 'Linked to Txn' : 'Unlinked'}
                </span>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">View Original</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
