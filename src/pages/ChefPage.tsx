import Button from "@/components/Button";
import ChipInput, { type Chip } from "@/components/ChipInput";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import ImageUploader from "@/components/ImageUploader";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import StepList from "@/components/StepList";
import { TagList } from "@/components/TechTag";
import ThinkingIndicator from "@/components/ThinkingIndicator";
import chefMock, { CHEF_TAGS } from "@/constants/chefMock";
import useTranslation from "@/hooks/useTranslation";
import MainLayout from "@/layout/MainLayout";
import { useEffect, useState, type ReactNode } from "react";

const MAX_BYTES = 10 * 1024 * 1024;
const STEPS = ["chef.step_1", "chef.step_2", "chef.step_3"];
const STEP_MS = 900;

type Status = "empty" | "loading" | "result";
type UploadError = "type" | "size" | null;

interface Photo {
  url: string;
  name: string;
  size: string;
}

const ZoneLabel = ({ n, children }: { n: number; children: ReactNode }) => (
  <h2 className="mb-4 flex items-center gap-2.5 font-display text-h4 font-bold">
    <b
      aria-hidden
      className="grid size-8 place-items-center border-3 border-line bg-primary font-display text-body font-extrabold text-on-primary"
    >
      {n}
    </b>
    {children}
  </h2>
);

export default function ChefPage() {
  const { t, language } = useTranslation();
  const mock = chefMock[language];

  const [status, setStatus] = useState<Status>("empty");
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [error, setError] = useState<UploadError>(null);
  const [ingredients, setIngredients] = useState<Chip[]>([]);
  const [recipeIndex, setRecipeIndex] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (status !== "loading") return;
    const id = setTimeout(() => {
      if (step < STEPS.length - 1) setStep(step + 1);
      else setStatus("result");
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [status, step]);

  useEffect(() => {
    const url = photo?.url;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [photo]);

  const startLoading = () => {
    setStep(0);
    setStatus("loading");
  };

  const onFile = (file: File) => {
    if (!file.type.startsWith("image/")) return setError("type");
    if (file.size > MAX_BYTES) return setError("size");
    setError(null);
    setPhoto({
      url: URL.createObjectURL(file),
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
    });
    setIngredients(mock.ingredients);
    setRecipeIndex(0);
    startLoading();
  };

  const reset = () => {
    setPhoto(null);
    setIngredients([]);
    setStatus("empty");
  };

  const another = () => {
    setRecipeIndex((i) => (i + 1) % mock.recipes.length);
    startLoading();
  };

  const isLoading = status === "loading";
  const recipe = mock.recipes[recipeIndex];

  const input = (
    <div className="grid gap-6">
      {error && (
        <ErrorMessage
          code={t(`chef.error_${error}_code`)}
          title={t(`chef.error_${error}_title`)}
          text={t(`chef.error_${error}_text`)}
          actions={
            <Button variant="primary" onClick={() => setError(null)}>
              {t("chef.retry")}
            </Button>
          }
        />
      )}
      {photo ? (
        <>
          <Panel className="grid gap-4">
            <img
              src={photo.url}
              alt={photo.name}
              className="aspect-[4/3] w-full border-3 border-line object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-small font-semibold [overflow-wrap:anywhere]">
                {photo.name} · {photo.size}
              </p>
              <Button variant="secondary" onClick={reset} disabled={isLoading}>
                {t("chef.change")}
              </Button>
            </div>
          </Panel>
          <Panel variant="flat" className="grid gap-4 !shadow-hard-md">
            <ChipInput
              label={t("chef.detected")}
              placeholder={t("chef.add_ingredient")}
              items={ingredients}
              onChange={setIngredients}
              disabled={isLoading}
            />
            <p className="text-small font-medium text-ink-muted">
              {t("chef.unsure_note")}
            </p>
            <Button
              variant="primary"
              className="justify-self-start"
              disabled={isLoading || ingredients.length === 0}
              onClick={startLoading}
            >
              {t("chef.update")}
            </Button>
          </Panel>
        </>
      ) : (
        <ImageUploader title={t("chef.drop")} hint={t("chef.hint")} onFile={onFile} />
      )}
    </div>
  );

  const result =
    status === "loading" ? (
      <ThinkingIndicator
        label={t("chef.thinking")}
        total={STEPS.length}
        current={step}
        detail={t(STEPS[step])}
      />
    ) : status === "result" ? (
      <Panel className="grid gap-6">
        <div className="grid gap-3">
          <p className="font-mono text-label font-semibold uppercase text-ink-muted">
            {t("chef.recipe_eyebrow")} · {t("chef.option")} {recipeIndex + 1}
          </p>
          <h3 className="font-display text-h2 font-extrabold">{recipe.name}</h3>
          <TagList
            tags={[recipe.time, recipe.difficulty, recipe.servings, recipe.equipment]}
          />
          <p>{recipe.summary}</p>
        </div>
        <div className="grid gap-4">
          <h4 className="font-display text-h4 font-bold">{t("chef.steps")}</h4>
          <StepList steps={recipe.steps} />
        </div>
        <p className="border-3 border-dashed border-line bg-surface-alt p-3 text-small font-medium">
          {recipe.tip}
        </p>
        <Button variant="secondary" className="justify-self-start" onClick={another}>
          {t("chef.another")}
        </Button>
      </Panel>
    ) : (
      <EmptyState title={t("chef.empty_title")} text={t("chef.empty_text")} />
    );

  return (
    <MainLayout>
      <header className="grid justify-items-start gap-4 pb-8">
        <PageHero
          eyebrow={t("app.eyebrow")}
          title={t("chef.name")}
          lead={t("chef.description")}
          size="h1"
        />
        <TagList tags={CHEF_TAGS} highlightFirst />
        <p className="max-w-[60ch] border-3 border-dashed border-line px-3 py-2 text-small font-medium">
          {t("chef.mock_note")}
        </p>
      </header>
      <div className="grid items-start gap-6 pb-16 lg:grid-cols-2">
        <div className="grid min-w-0 gap-6">
          <section aria-labelledby="chef-input">
            <div id="chef-input">
              <ZoneLabel n={1}>{t("chef.photo_title")}</ZoneLabel>
            </div>
            {input}
          </section>
          <Panel variant="note" aria-labelledby="chef-how">
            <h2 id="chef-how" className="mb-4 font-display text-h4 font-bold">
              {t("app.how_title")}
            </h2>
            <StepList
              quiet
              steps={[t("chef.how_1"), t("chef.how_2"), t("chef.how_3")].map(
                (text) => ({ text }),
              )}
            />
          </Panel>
        </div>
        <section aria-labelledby="chef-result" className="min-w-0">
          <div id="chef-result">
            <ZoneLabel n={2}>{t("chef.recipe_title")}</ZoneLabel>
          </div>
          <div aria-live="polite" className="grid gap-6">
            {result}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
