import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const ACCESS_KEY =
  "51aa33ecf4cda186b8f717f2d353b26dedeff24b8219375fb387c73edb4a209a";

const initialForm = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(event.currentTarget);
    if (!formData.has("accessKey")) {
      formData.set("accessKey", ACCESS_KEY);
    }

    try {
      const response = await fetch("https://silentforms.com/api/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Failed to submit form.");
      }

      event.currentTarget.reset();
      setForm(initialForm);
      setSubmitted(true);
    } catch (error) {
      console.error("Form submission error:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section>
        <Container className="py-24 sm:py-32">
          <Reveal>
            <div className="mx-auto max-w-2xl rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-8 text-center sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10">
                <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              </div>

              <h2 className="mt-7 text-3xl font-semibold tracking-tight text-zinc-100">
                Message sent.
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-zinc-500">
                Thanks for reaching out. I've received your inquiry and will
                get back to you soon.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setErrorMessage(null);
                  setForm(initialForm);
                }}
                className="mt-8 text-sm text-zinc-400 underline underline-offset-4 transition hover:text-zinc-200"
              >
                Send another message
              </button>
            </div>
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section>
      <Container className="py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-indigo-400" />

                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                  Start a Project
                </span>
              </div>

              <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-zinc-100">
                Tell me what
                <span className="block text-zinc-500">you're building.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-7 text-zinc-500">
                You don't need a perfectly defined specification. Give me enough
                context to understand the problem and we'll work from there.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  "What are you trying to build?",
                  "What problem should it solve?",
                  "Where are you currently stuck?",
                  "What would success look like?",
                ].map((question, index) => (
                  <div
                    key={question}
                    className="flex gap-4 border-b border-zinc-800 pb-4"
                  >
                    <span className="font-mono text-[10px] text-indigo-400">
                      0{index + 1}
                    </span>

                    <span className="text-sm text-zinc-500">{question}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-6 sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  placeholder="Your name"
                  required
                  onChange={(value) => updateField("name", value)}
                />

                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  placeholder="you@example.com"
                  required
                  onChange={(value) => updateField("email", value)}
                />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <SelectField
                  label="Project Type"
                  name="projectType"
                  value={form.projectType}
                  required
                  onChange={(value) => updateField("projectType", value)}
                  options={[
                    "Full-Stack Development",
                    "Backend Development",
                    "Automation",
                    "Security",
                    "Other",
                  ]}
                />

                <SelectField
                  label="Budget"
                  name="budget"
                  value={form.budget}
                  onChange={(value) => updateField("budget", value)}
                  options={[
                    "Not sure yet",
                    "Under $500",
                    "$500 – $1,000",
                    "$1,000 – $5,000",
                    "$5,000+",
                  ]}
                />
              </div>

              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={7}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Tell me about the project, problem, or system..."
                  className="mt-3 w-full resize-y rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm leading-6 text-zinc-200 outline-none transition placeholder:text-zinc-700 focus:border-indigo-400/50 focus:ring-1 focus:ring-indigo-400/20"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="group mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-indigo-500 px-5 text-sm font-medium text-white transition-all duration-300 hover:bg-indigo-400 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Message"}

                {!submitting && (
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                )}
              </button>

              <p className="mt-4 text-center text-[11px] leading-5 text-zinc-700">
                Your information will only be used to respond to your inquiry.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder: string;
  required?: boolean;
  onChange: (value: string) => void;
}

function Field({
  label,
  name,
  type = "text",
  value,
  placeholder,
  required,
  onChange,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 h-12 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 text-sm text-zinc-200 outline-none transition placeholder:text-zinc-700 focus:border-indigo-400/50 focus:ring-1 focus:ring-indigo-400/20"
      />
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  required?: boolean;
  options: string[];
  onChange: (value: string) => void;
}

function SelectField({
  label,
  name,
  value,
  required,
  options,
  onChange,
}: SelectFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 h-12 w-full appearance-none rounded-lg border border-zinc-800 bg-zinc-950 px-4 text-sm text-zinc-300 outline-none transition focus:border-indigo-400/50 focus:ring-1 focus:ring-indigo-400/20"
      >
        <option value="">Select...</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
