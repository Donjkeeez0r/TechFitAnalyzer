import { useState } from 'react';
import axios from 'axios';
import { LoaderCircle, Sparkles } from 'lucide-react';

import { useChromeStorage } from '@/hooks/useChromeStorage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const USER_STACK_KEY = 'userStack';

type AnalyzeResponse = {
  match_percentage: number;
  found_skills: string[];
  missing_skills: string[];
  advice: string;
};

type ParseVacancyResponse = {
  text?: string;
};

async function requestVacancyText(tabId: number): Promise<string> {
  return new Promise((resolve, reject) => {
    globalThis.chrome.tabs.sendMessage(
      tabId,
      { action: 'PARSE_VACANCY' },
      (response: ParseVacancyResponse) => {
        const runtimeError = globalThis.chrome.runtime.lastError;
        if (runtimeError) {
          reject(new Error(runtimeError.message));
          return;
        }

        const text = response?.text?.trim();
        if (!text) {
          reject(new Error('Make sure you are on a vacancy page'));
          return;
        }

        resolve(text);
      },
    );
  });
}

async function getStoredStackFromChrome(defaultValue: string[]) {
  if (!globalThis.chrome?.storage?.local) {
    return defaultValue;
  }

  const result = await globalThis.chrome.storage.local.get([USER_STACK_KEY]);
  const fromStorage = result[USER_STACK_KEY];

  return Array.isArray(fromStorage)
    ? fromStorage.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : defaultValue;
}

function getMatchColorClasses(matchPercentage: number) {
  if (matchPercentage > 75) {
    return {
      stroke: 'stroke-emerald-400',
      value: 'text-emerald-300',
      glow: 'shadow-[0_0_35px_rgba(16,185,129,0.35)]',
    };
  }

  if (matchPercentage > 50) {
    return {
      stroke: 'stroke-amber-400',
      value: 'text-amber-300',
      glow: 'shadow-[0_0_35px_rgba(251,191,36,0.35)]',
    };
  }

  return {
    stroke: 'stroke-red-400',
    value: 'text-red-300',
    glow: 'shadow-[0_0_35px_rgba(248,113,113,0.35)]',
  };
}

function CircularMatchProgress({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = 44;
  const strokeWidth = 9;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;
  const colors = getMatchColorClasses(clamped);

  return (
    <div className="relative mx-auto h-28 w-28">
      <svg className="h-28 w-28 -rotate-90" viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
        <circle
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="fill-transparent stroke-zinc-800"
        />
        <circle
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={`fill-transparent transition-all duration-700 ease-out ${colors.stroke}`}
        />
      </svg>

      <div className="absolute inset-0 grid place-items-center">
        <div
          className={`grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-zinc-900/80 text-lg font-semibold ${colors.value} ${colors.glow}`}
        >
          {Math.round(clamped)}%
        </div>
      </div>
    </div>
  );
}

export function Analyzer() {
  const { value: userStack, isLoading: isProfileLoading } = useChromeStorage<string[]>(USER_STACK_KEY, []);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<AnalyzeResponse | null>(null);

  const analyzeCurrentPage = async () => {
    setIsAnalyzing(true);
    setError(null);
    setLastResult(null);

    try {
      const tabs = await globalThis.chrome.tabs.query({ active: true, currentWindow: true });
      const activeTab = tabs[0];

      if (!activeTab?.id) {
        throw new Error('Make sure you are on a vacancy page');
      }

      const vacancyText = await requestVacancyText(activeTab.id);

      const storedStack = await getStoredStackFromChrome(userStack);
      if (storedStack.length === 0) {
        throw new Error('Please fill out your profile first');
      }

      const response = await axios.post<AnalyzeResponse>('http://localhost:3000/ai/analyse-job', {
        text: vacancyText,
        vacancyText,
        userStack: storedStack,
      });

      setLastResult(response.data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const backendMessage = err.response?.data?.message;
        const normalizedMessage = Array.isArray(backendMessage)
          ? backendMessage.join(', ')
          : backendMessage;

        setError(normalizedMessage ?? err.message ?? 'Unknown error while analyzing vacancy.');
      } else {
        setError(err instanceof Error ? err.message : 'Unknown error while analyzing vacancy.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
  <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Analyzer</CardTitle>
        <CardDescription>
          Нажми кнопку, чтобы отправить текущую вакансию на AI-анализ.
        </CardDescription>
      </CardHeader>

  <CardContent className="space-y-4">
        <Button
          onClick={analyzeCurrentPage}
          disabled={isProfileLoading || isAnalyzing}
          className="h-11 w-full rounded-xl bg-violet-500 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(139,92,246,0.45)] hover:bg-violet-400"
        >
          {isAnalyzing ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Analyze Current Page
            </>
          )}
        </Button>

        <div className="rounded-lg border border-white/10 bg-zinc-950/60 p-3">
          <p className="text-xs text-zinc-400">Используемые навыки из профиля:</p>
          <p className="mt-1 text-sm text-zinc-200">
            {userStack.length > 0 ? userStack.join(', ') : 'Профиль пока пустой. Добавь навыки во вкладке Profile.'}
          </p>
        </div>

        {error && <p className="text-xs text-red-400">{error}</p>}

        {lastResult && (
          <div className="space-y-4 rounded-xl border border-white/10 bg-zinc-950/60 p-4">
            <div className="space-y-2 text-center">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Match score</p>
              <CircularMatchProgress value={lastResult.match_percentage} />
            </div>

            <div className="space-y-3">
              <div className="space-y-2">
                <p className="text-xs font-medium text-zinc-400">Found skills</p>
                <div className="flex flex-wrap gap-2">
                  {lastResult.found_skills.length > 0 ? (
                    lastResult.found_skills.map((skill) => (
                      <Badge key={skill} variant="success">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-xs text-zinc-500">Совпадений пока нет</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-zinc-400">Missing skills</p>
                <div className="flex flex-wrap gap-2">
                  {lastResult.missing_skills.length > 0 ? (
                    lastResult.missing_skills.map((skill) => (
                      <Badge key={skill} variant="destructive">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <Badge variant="secondary">Missing skills not detected</Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-violet-400/20 bg-violet-500/10 p-3">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-violet-300">Advice</p>
              <p className="text-sm text-zinc-200">{lastResult.advice}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
