import { useMemo, useState } from 'react';
import { Check, LoaderCircle } from 'lucide-react';

import { useChromeStorage } from '@/hooks/useChromeStorage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

const USER_STACK_KEY = 'userStack';

function normalizeSkills(rawValue: string) {
  return rawValue
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function Profile() {
  const { value: stack, setValue, isLoading, error } = useChromeStorage<string[]>(
    USER_STACK_KEY,
    [],
  );
  const [draft, setDraft] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentSkillsPreview = useMemo(() => stack.join(', '), [stack]);

  const saveProfile = async () => {
    setIsSaving(true);
    setSaved(false);

    const source = draft.trim().length > 0 ? draft : currentSkillsPreview;
    const parsed = normalizeSkills(source);

    await setValue(parsed);
    setDraft(parsed.join(', '));

    setIsSaving(false);
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 1200);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>
          Добавь стек через запятую: React, Node.js, TypeScript, Docker.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={isLoading ? 'Загрузка профиля...' : 'Например: React, Node, NestJS, PostgreSQL'}
          disabled={isLoading || isSaving}
          className="min-h-28"
        />

        {stack.length > 0 && !draft && (
          <p className="text-xs text-zinc-400">
            Текущий профиль: <span className="text-zinc-200">{currentSkillsPreview}</span>
          </p>
        )}

        {error && <p className="text-xs text-red-400">{error}</p>}

        <Button onClick={saveProfile} disabled={isLoading || isSaving} className="w-full">
          {isSaving ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : saved ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Saved
            </>
          ) : (
            'Save Profile'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
