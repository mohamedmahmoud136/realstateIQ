"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "@/components/language-provider";
import { pageWidth } from "@/components/layout/page-width";
import { contactDictionaries } from "@/lib/i18n/contact";

const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z
    .string()
    .trim()
    .refine((val) => val === "" || (val.length >= 7 && val.length <= 20)),
  subject: z.enum(["general", "viewing", "valuation", "investment"]),
  message: z.string().trim().min(10),
});

type ContactInput = z.infer<typeof contactSchema>;

export function ContactPageContent() {
  const { language } = useLanguage();
  const dict = contactDictionaries[language];
  const [submitted, setSubmitted] = React.useState<{
    name: string;
    subject: ContactInput["subject"];
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "general",
      message: "",
    },
  });

  const onSubmit = (data: ContactInput) => {
    setSubmitted({ name: data.name, subject: data.subject });
  };

  const submittedSubjectLabel = submitted
    ? dict.form.subjects.find((s) => s.value === submitted.subject)?.label ??
      submitted.subject
    : "";

  const inputClass =
    "h-11 w-full rounded-lg border border-[#263B35]/20 bg-white px-3 text-sm text-[#263B35] transition-colors focus:border-[#263B35] focus:outline-2 focus:outline-offset-0 focus:outline-[#263B35] aria-invalid:border-red-600";

  return (
    <div className="min-h-screen bg-[#F3F0E8] text-[#263B35]">
      {/* Page Banner */}
      <section className="border-b border-[#263B35]/10 bg-[#F3F0E8] py-10 sm:py-14">
        <div className={pageWidth}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B77956]">
            {dict.banner.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#263B35] sm:text-5xl">
            {dict.banner.heading}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#263B35]/80 sm:text-lg">
            {dict.banner.description}
          </p>

          <div
            role="note"
            className="mt-6 flex flex-wrap items-center gap-2.5 rounded-lg border border-[#263B35]/15 bg-white/80 px-4 py-3 text-xs text-[#263B35]/85 sm:text-sm"
          >
            <span className="rounded-sm bg-[#B77956] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
              {dict.banner.demoBadge}
            </span>
            <span>{dict.banner.demoNotice}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={`${pageWidth} py-10 sm:py-14`}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-[#263B35]/15 bg-white/85 p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-[#263B35]">
              {dict.form.heading}
            </h2>
            <p className="mt-1.5 text-sm text-[#263B35]/75">
              {dict.form.subheading}
            </p>

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.form.nameLabel}{" "}
                    <span aria-hidden="true" className="text-[#B77956]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder={dict.form.namePlaceholder}
                    aria-invalid={!!errors.name}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={inputClass}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {dict.form.errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.form.emailLabel}{" "}
                    <span aria-hidden="true" className="text-[#B77956]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder={dict.form.emailPlaceholder}
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={inputClass}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {dict.form.errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.form.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder={dict.form.phonePlaceholder}
                    aria-invalid={!!errors.phone}
                    aria-describedby={
                      errors.phone ? "contact-phone-error" : undefined
                    }
                    className={inputClass}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {dict.form.errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.form.subjectLabel}
                  </label>
                  <select
                    id="contact-subject"
                    className={inputClass}
                    {...register("subject")}
                  >
                    {dict.form.subjects.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                >
                  {dict.form.messageLabel}{" "}
                  <span aria-hidden="true" className="text-[#B77956]">
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder={dict.form.messagePlaceholder}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className="w-full rounded-lg border border-[#263B35]/20 bg-white p-3 text-sm text-[#263B35] transition-colors focus:border-[#263B35] focus:outline-2 focus:outline-offset-0 focus:outline-[#263B35] aria-invalid:border-red-600"
                  {...register("message")}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1 text-xs text-red-700"
                  >
                    {dict.form.errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#B77956] px-6 text-sm font-medium text-white transition-colors hover:bg-[#a36846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35] sm:w-auto"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{dict.form.submitLabel}</span>
              </button>
            </form>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-lg border border-[#B77956]/45 bg-[#F3F0E8] p-4 text-sm text-[#263B35]"
              >
                <span className="me-2 inline-block rounded-sm bg-[#B77956] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {dict.form.demoResultBadge}
                </span>
                <span>
                  {dict.form.demoResultText(
                    submitted.name,
                    submittedSubjectLabel
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Contact Information & Location/Map */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-2xl border border-[#263B35]/15 bg-white/85 p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-[#263B35]">
                  {dict.info.heading}
                </h2>
                <span className="rounded-sm bg-[#A7A99A]/30 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#263B35]">
                  {dict.info.demoBadge}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#263B35]/75">
                {dict.info.demoNote}
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B77956]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/65">
                      {dict.info.addressLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#263B35]">
                      {dict.info.addressValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B77956]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/65">
                      {dict.info.emailLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#263B35]">
                      {dict.info.emailValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B77956]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/65">
                      {dict.info.phoneLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#263B35]" dir="ltr">
                      {dict.info.phoneValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B77956]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/65">
                      {dict.info.hoursLabel}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#263B35]">
                      {dict.info.hoursValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </section>

            <section className="rounded-2xl border border-[#263B35]/15 bg-white/85 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#263B35]">
                    {dict.map.heading}
                  </h2>
                  <p className="mt-1 text-xs text-[#263B35]/75">
                    {dict.map.subtitle}
                  </p>
                </div>
                <span className="rounded-sm bg-[#A7A99A]/30 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#263B35]">
                  {dict.map.badge}
                </span>
              </div>

              <div className="mt-4 flex min-h-44 flex-col items-center justify-center rounded-xl border border-dashed border-[#263B35]/25 bg-gradient-to-br from-[#F3F0E8] to-[#A7A99A]/20 p-5 text-center">
                <MapPin
                  className="h-7 w-7 text-[#B77956]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <p className="mt-2 font-serif text-base font-medium text-[#263B35]">
                  {dict.map.subtitle}
                </p>
                <p className="mt-1 text-xs text-[#263B35]/75">
                  {dict.map.caption}
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
