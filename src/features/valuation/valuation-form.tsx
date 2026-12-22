import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, MapPin, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "@/components/language-provider";
import { propertiesDictionaries } from "@/lib/i18n/properties";
import { valuationCopy } from "@/lib/i18n/valuation";
import { exampleProperty } from "./data/sample-valuation";

const filters = propertiesDictionaries.en.filters;
const allowed = (items: { value: string }[]) => items.map(item => item.value);
const counts = ["0", "1", "2", "3", "4", "5", "6+"];
const floors = Array.from({ length: 21 }, (_, i) => String(i));
const ages = ["under5", "5-10", "11-20", "over20"];
const conditions = ["new", "good", "renovate"];
const schema = z.object({
  propertyType: z.enum(allowed(filters.propertyTypes).filter(value => value !== "all")),
  location: z.enum(["west-assiut", ...allowed(filters.locations).filter(value => value !== "all-assiut")]),
  area: z.number().positive().multipleOf(0.01).max(Math.floor(Number.MAX_SAFE_INTEGER / 100000)),
  bedrooms: z.enum(["", ...counts]),
  bathrooms: z.enum(["", ...counts]),
  floor: z.enum(["", ...floors, "other"]),
  age: z.enum(["", ...ages]),
  condition: z.enum(["", ...conditions]),
});

export type PropertyInput = z.infer<typeof schema>;

export function ValuationForm({ onEdit, onCalculate }: {
  onEdit: () => void;
  onCalculate: (value: PropertyInput) => void;
}) {
  const { language } = useLanguage();
  const t = valuationCopy[language];
  const choices = propertiesDictionaries[language].filters;
  const { register, handleSubmit, formState: { errors } } = useForm<PropertyInput>({
    resolver: zodResolver(schema), defaultValues: exampleProperty,
  });
  const numeric = (values: string[]) => values.map(value => ({ value, label: value }));
  const options = {
    propertyType: choices.propertyTypes.filter(item => item.value !== "all"),
    location: [{ value: "west-assiut", label: t.west }, ...choices.locations.filter(item => item.value !== "all-assiut")],
    bedrooms: numeric(counts), bathrooms: numeric(counts),
    floor: [{ value: "0", label: t.ground }, ...numeric(floors.slice(1)), { value: "other", label: t.other }],
    age: ages.map((value, i) => ({ value, label: t.ages[i] })),
    condition: conditions.map((value, i) => ({ value, label: t.conditions[i] })),
  };
  const control = "h-12 w-full min-w-0 rounded-lg border border-current/20 bg-white px-2 text-[0.95rem] transition-colors hover:border-current/50 xl:pe-3 focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:border-red-600 dark:bg-[#263B35]";
  return (
    <form noValidate onChange={onEdit} onSubmit={handleSubmit(onCalculate)}
      className="flex flex-col justify-between gap-7 rounded-2xl border border-current/5 bg-white/80 p-5 shadow-sm sm:p-7 dark:bg-white/10">
      <h2 className="flex items-center gap-3 font-serif text-2xl font-semibold tracking-tight xl:text-3xl rtl:tracking-normal">
        <Building2 className="size-8 shrink-0 text-[var(--color-terracotta)]" aria-hidden="true" />{t.heading}
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-6 lg:gap-x-3 xl:gap-x-5 xl:gap-y-6">
        {(Object.keys(t.labels) as (keyof PropertyInput)[]).map(key => {
          const wide = key === "propertyType" || key === "location";
          const required = wide || key === "area";
          const Icon = key === "location" ? MapPin : Building2;
          const attrs = {
            id: key, required, "aria-invalid": !!errors[key],
            "aria-describedby": errors[key] ? key + "-error" : undefined,
          };
          return (
            <div key={key} className={wide ? "col-span-2 sm:col-span-3" : "min-w-0 sm:col-span-2"}>
              <label htmlFor={key} className="mb-2 block text-sm font-semibold xl:text-base">
                {t.labels[key]}{required && <span aria-hidden="true" className="text-[var(--color-terracotta)]"> *</span>}
              </label>
              {key === "area" ? (
                <input {...attrs} type="number" defaultValue={exampleProperty.area} min="0.01" step="0.01" inputMode="decimal"
                  className={control} {...register(key, { valueAsNumber: true })} />
              ) : (
                <div className="relative">
                  {wide && <Icon className="pointer-events-none absolute start-3 top-3.5 size-5" aria-hidden="true" />}
                  <select {...attrs} defaultValue={exampleProperty[key]} {...register(key)} className={control + (wide ? " ps-10" : "")}>
                    {!required && <option value="">{t.unknown}</option>}
                    {options[key].map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
                  </select>
                </div>
              )}
              {errors[key] && <p id={key + "-error"} role="alert" className="mt-1 text-sm text-red-800 dark:text-red-200">
                {key === "area" ? t.invalidArea : t.invalid}
              </p>}
            </div>
          );
        })}
      </div>
      <div className="border-t border-current/10 pt-5">
        <button className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#a44312] px-3 font-bold text-white transition hover:bg-[#89360b] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline-offset-4 sm:text-lg">
          <Sparkles aria-hidden="true" />{t.submit}
        </button>
      </div>
    </form>
  );
}
