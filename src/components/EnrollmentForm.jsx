import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "./Icon";
import Modal from "./Modal";
import FormInput from "./FormInput";
import FormError from "./FormError";
import { EDUCATION_LEVELS, canEnroll } from "../data/courses";
import {
  FIELD_LABELS,
  LIMITS,
  REQUIRED_FIELDS,
  initialEnrollment,
  validateEnrollment,
} from "../utils/validateEnrollment";

const STEPS = [
  { label: "Personal", fields: ["fullName", "email", "phone"] },
  { label: "Education", fields: ["institution", "educationLevel"] },
  { label: "Course", fields: ["courseId", "motivation"] },
  { label: "Confirm", fields: ["consent"] },
];

// Enrollment progress: overall bar + one indicator per form step.
function FormProgress({ errors }) {
  const done = REQUIRED_FIELDS.filter((field) => !errors[field]).length;
  const percent = Math.round((done / REQUIRED_FIELDS.length) * 100);

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between text-sm">
        <p className="font-bold text-brand-900">Application progress</p>
        <p className="font-semibold text-brand-700" aria-live="polite">
          {done} of {REQUIRED_FIELDS.length} required fields complete
        </p>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-brand-100"
        role="progressbar"
        aria-label="Application progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-teal-500"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
      <ol className="mt-4 grid grid-cols-4 gap-2">
        {STEPS.map((step, i) => {
          const complete = step.fields.every((field) => !errors[field]);
          return (
            <li key={step.label} className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:text-left">
              <motion.span
                animate={{ scale: complete ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.35 }}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  complete ? "bg-brand-600 text-white" : "bg-white text-muted ring-1 ring-inset ring-line"
                }`}
              >
                {complete ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
              </motion.span>
              <span className={`text-[11px] font-semibold sm:text-xs ${complete ? "text-brand-800" : "text-muted"}`}>
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Fieldset({ step, title, description, children }) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-1 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
          {step}
        </span>
        <span>
          <span className="block text-lg font-extrabold text-brand-900">{title}</span>
          {description && <span className="block text-sm text-muted">{description}</span>}
        </span>
      </legend>
      {children}
    </fieldset>
  );
}

function SummaryList({ values, course }) {
  const rows = [
    ["Course", course?.title ?? "-"],
    [FIELD_LABELS.fullName, values.fullName],
    [FIELD_LABELS.email, values.email],
    [FIELD_LABELS.phone, values.phone],
    [FIELD_LABELS.institution, values.institution],
    [FIELD_LABELS.educationLevel, values.educationLevel],
    ["Motivation", values.motivation],
    [FIELD_LABELS.experience, values.experience || "Not provided"],
  ];
  return (
    <dl className="divide-y divide-line rounded-2xl border border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-3 sm:gap-4">
          <dt className="font-semibold text-muted">{label}</dt>
          <dd className="whitespace-pre-line break-words font-medium text-ink sm:col-span-2">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Controlled enrollment form: useState for values, onChange / onBlur / onSubmit handlers,
// inline validation, error summary, progress indicator, confirmation dialog, and reset.
function EnrollmentForm({ courses, initialCourseId = "", onCourseChange }) {
  const navigate = useNavigate();
  const startValues = useMemo(() => ({ ...initialEnrollment, courseId: initialCourseId }), [initialCourseId]);

  const [values, setValues] = useState(startValues);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [summaryFocus, setSummaryFocus] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const summaryRef = useRef(null);
  const timerRef = useRef(null);

  // Errors are derived from the current values, so they are always up to date.
  const errors = useMemo(() => validateEnrollment(values, courses), [values, courses]);
  const visibleError = (name) => (touched[name] || submitAttempted ? errors[name] : "");
  const isValid = (name) => Boolean(touched[name] && !errors[name] && values[name]);
  const errorList = Object.keys(errors).filter((name) => submitAttempted && errors[name]);
  const selectedCourse = courses.find((c) => c.id === values.courseId);

  // Move focus to the error summary after a failed submit so keyboard / screen-reader users hear it.
  useEffect(() => {
    if (summaryFocus) summaryRef.current?.focus();
  }, [summaryFocus]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setResetNotice(false);
    if (type === "checkbox" || event.target.tagName === "SELECT") {
      setTouched((prev) => ({ ...prev, [name]: true }));
    }
    if (name === "courseId") onCourseChange?.(value);
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    if (Object.keys(errors).length > 0) {
      setSummaryFocus((n) => n + 1);
      return;
    }
    setConfirmOpen(true);
  };

  const handleReset = () => {
    setValues(startValues);
    setTouched({});
    setSubmitAttempted(false);
    setResetNotice(true);
    onCourseChange?.(startValues.courseId);
  };

  const confirmSubmission = () => {
    setIsSubmitting(true);
    const enrollment = {
      reference: `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      course: {
        id: selectedCourse.id,
        title: selectedCourse.title,
        category: selectedCourse.category,
        level: selectedCourse.level,
        duration: selectedCourse.duration,
        mode: selectedCourse.mode,
        schedule: selectedCourse.schedule,
        startDate: selectedCourse.startDate,
      },
      applicant: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        institution: values.institution.trim(),
        educationLevel: values.educationLevel,
        motivation: values.motivation.trim(),
        experience: values.experience.trim(),
      },
    };
    // Short simulated delay so the "submitting" state is visible. Nothing is sent anywhere.
    timerRef.current = setTimeout(() => {
      navigate("/enrollment-success", { state: { enrollment } });
    }, 900);
  };

  const sortedCourses = useMemo(() => [...courses].sort((a, b) => a.title.localeCompare(b.title)), [courses]);

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-10" aria-label="Course enrollment form">
        <FormProgress errors={errors} />

        <AnimatePresence>
          {errorList.length > 0 && (
            <motion.div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, x: summaryFocus % 2 ? [0, -8, 8, -5, 5, 0] : [0, 8, -8, 5, -5, 0] }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              key="summary"
              className="rounded-2xl border border-red-200 bg-red-50 p-5 focus:outline-none focus:ring-4 focus:ring-red-500/20"
            >
              <p className="flex items-center gap-2 font-bold text-red-800">
                <Icon name="alert" className="h-5 w-5" />
                Please fix {errorList.length} {errorList.length === 1 ? "issue" : "issues"} before submitting
              </p>
              <ul className="mt-3 space-y-1.5 pl-7 text-sm text-red-700">
                {errorList.map((name) => (
                  <li key={name} className="list-disc">
                    <a href={`#${name}`} className="font-medium underline decoration-red-300 underline-offset-2 hover:decoration-red-600">
                      {FIELD_LABELS[name]}
                    </a>
                    : {errors[name]}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
          {resetNotice && (
            <motion.p
              key="reset"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="status"
              className="flex items-center gap-2 rounded-2xl border border-sky-200 bg-sky-50 px-5 py-3 text-sm font-medium text-sky-800"
            >
              <Icon name="refresh" className="h-4 w-4" /> The form has been cleared.
            </motion.p>
          )}
        </AnimatePresence>

        <Fieldset step={1} title="Personal Information" description="How we can identify and contact you.">
          <FormInput
            id="fullName"
            label="Full Name"
            icon="user"
            required
            placeholder="e.g. Ayesha Rahman"
            autoComplete="name"
            maxLength={LIMITS.fullName.max}
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError("fullName")}
            isValid={isValid("fullName")}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput
              id="email"
              label="Email Address"
              type="email"
              icon="mail"
              required
              placeholder="name@example.com"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={visibleError("email")}
              isValid={isValid("email")}
            />
            <FormInput
              id="phone"
              label="Phone Number"
              type="tel"
              icon="phone"
              required
              placeholder="+880 1712-345678"
              autoComplete="tel"
              inputMode="tel"
              hint="10–15 digits. Spaces, dashes, and a leading + are allowed."
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={visibleError("phone")}
              isValid={isValid("phone")}
            />
          </div>
        </Fieldset>

        <Fieldset step={2} title="Education" description="Your current academic background.">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput
              id="institution"
              label="Institution / University"
              icon="building"
              required
              placeholder="e.g. University of Dhaka"
              autoComplete="organization"
              maxLength={LIMITS.institution.max}
              value={values.institution}
              onChange={handleChange}
              onBlur={handleBlur}
              error={visibleError("institution")}
              isValid={isValid("institution")}
            />
            <FormInput
              id="educationLevel"
              as="select"
              label="Current Education Level"
              icon="graduation"
              required
              value={values.educationLevel}
              onChange={handleChange}
              onBlur={handleBlur}
              error={visibleError("educationLevel")}
            >
              <option value="">Select your level</option>
              {EDUCATION_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </FormInput>
          </div>
        </Fieldset>

        <Fieldset step={3} title="Course & Motivation" description="Tell us which course you want and why.">
          <FormInput
            id="courseId"
            as="select"
            label="Course Selection"
            icon="bookOpen"
            required
            value={values.courseId}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError("courseId")}
            hint={initialCourseId && values.courseId === initialCourseId ? "Pre-selected from the course you were viewing." : undefined}
          >
            <option value="">Select a course</option>
            {sortedCourses.map((course) => (
              <option key={course.id} value={course.id} disabled={!canEnroll(course)}>
                {course.title}
                {canEnroll(course) ? ` (${course.level}, ${course.duration})` : ` (${course.enrollmentStatus})`}
              </option>
            ))}
          </FormInput>

          <FormInput
            id="motivation"
            as="textarea"
            label="Why do you want to join this course?"
            required
            rows={5}
            placeholder="Share your goals, what you hope to learn, and how this course will help you…"
            value={values.motivation}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError("motivation")}
            isValid={isValid("motivation")}
            counter={{ current: values.motivation.trim().length, min: LIMITS.motivation.min, max: LIMITS.motivation.max }}
            hint={`At least ${LIMITS.motivation.min} characters.`}
          />

          <FormInput
            id="experience"
            as="textarea"
            label="Relevant Experience"
            optional
            rows={4}
            placeholder="Any related courses, projects, volunteering, or work experience (optional)"
            value={values.experience}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError("experience")}
            isValid={isValid("experience")}
            counter={{ current: values.experience.trim().length, max: LIMITS.experience.max }}
            hint={`Optional. If you fill it in, use at least ${LIMITS.experience.min} characters.`}
          />
        </Fieldset>

        <Fieldset step={4} title="Confirm">
          <div>
            <label
              htmlFor="consent"
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                visibleError("consent")
                  ? "border-red-300 bg-red-50/50"
                  : values.consent
                    ? "border-brand-300 bg-brand-50"
                    : "border-line bg-white hover:border-brand-200"
              }`}
            >
              <input
                id="consent"
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={handleChange}
                aria-invalid={Boolean(visibleError("consent"))}
                aria-describedby={visibleError("consent") ? "consent-error" : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-brand-600"
              />
              <span className="text-sm leading-relaxed text-ink">
                I understand this is a <strong>demonstration form</strong>. My application will not be sent
                to, stored by, or reviewed by YSSE.
                <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>
              </span>
            </label>
            <FormError id="consent-error" message={visibleError("consent")} />
          </div>
        </Fieldset>

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-muted transition hover:bg-surface hover:text-brand-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
          >
            <Icon name="refresh" className="h-4 w-4" /> Clear form
          </button>
          <motion.button
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-card transition-colors hover:bg-brand-700 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
          >
            Review & Submit <Icon name="send" className="h-4 w-4" />
          </motion.button>
        </div>
      </form>

      <Modal
        open={confirmOpen}
        onClose={() => !isSubmitting && setConfirmOpen(false)}
        size="lg"
        labelId="confirm-title"
        title="Review your application"
        description="Please check your details before submitting this demonstration application."
        footer={
          <>
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-line bg-white px-6 py-2.5 text-sm font-semibold text-ink transition hover:border-brand-300 disabled:opacity-50"
            >
              <Icon name="pen" className="h-4 w-4" /> Edit application
            </button>
            <button
              type="button"
              onClick={confirmSubmission}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700 disabled:opacity-80"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                  Submitting…
                </>
              ) : (
                <>
                  <Icon name="check" className="h-4 w-4" strokeWidth={3} /> Confirm & Submit
                </>
              )}
            </button>
          </>
        }
      >
        <SummaryList values={values} course={selectedCourse} />
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
          <Icon name="info" className="mt-0.5 h-4 w-4" />
          This is a frontend demonstration. Confirming will show a confirmation page, but nothing is sent to
          or stored by YSSE.
        </p>
      </Modal>
    </>
  );
}

export default EnrollmentForm;
