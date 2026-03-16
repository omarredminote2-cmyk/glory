import { Badge } from "@/components/ui/badge";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <div>
            <h1 className="font-bold text-slate-900">Glory Cookware</h1>
            <p className="text-xs text-slate-600">Marketing Strategy</p>
          </div>
        </div>
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">SOSTAC® Plan</Badge>
      </div>
    </header>
  );
}
