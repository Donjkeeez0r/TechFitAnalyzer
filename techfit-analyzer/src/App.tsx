import { Braces, Sparkles } from 'lucide-react';

import { Analyzer } from '@/components/Analyzer';
import { Profile } from '@/components/Profile';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function App() {
  return (
    <main className="h-[600px] w-[400px] max-w-[400px] overflow-y-auto overflow-x-hidden bg-zinc-950 p-3 text-zinc-100">
      <div className="flex min-h-full flex-col rounded-2xl border border-white/10 bg-zinc-900/65 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <header className="mb-4 flex items-center justify-between rounded-xl border border-white/10 bg-zinc-900/70 px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15">
              <Braces className="h-4 w-4 text-violet-300" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-zinc-100">TechFit Analyzer</p>
              <p className="text-xs text-zinc-400">AI-powered stack matching</p>
            </div>
          </div>
          <Sparkles className="h-4 w-4 text-violet-300" />
        </header>

    <Tabs defaultValue="profile" className="flex flex-1 flex-col">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="analyzer">Analyzer</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-0">
            <Profile />
          </TabsContent>

          <TabsContent value="analyzer" className="mt-0">
            <Analyzer />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

export default App;
