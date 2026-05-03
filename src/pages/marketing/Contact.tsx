import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  return (
    <div className="py-24 bg-white">
      <div className="mx-auto max-w-2xl px-6">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-8">Contact Support</h1>
        <p className="text-slate-600 mb-8">We offer email support Monday through Friday. Ensure your workspace ID is included if applicable.</p>
        
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid sm:grid-cols-2 gap-6">
            <Input label="First Name" />
            <Input label="Last Name" />
          </div>
          <Input label="Work Email" type="email" />
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
            <textarea 
              rows={5}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            ></textarea>
          </div>
          
          <Button type="submit">Submit Request</Button>
        </form>
      </div>
    </div>
  );
}
