// Client-side validation rules for the course enrollment form.
import { canEnroll } from "../data/courses";

export const LIMITS = {
  fullName: { min: 3, max: 80 },
  institution: { min: 3, max: 120 },
  motivation: { min: 50, max: 1000 },
  experience: { min: 20, max: 1000 },
  phoneDigits: { min: 10, max: 15 },
};

const NAME_PATTERN = /^[\p{L}][\p{L}\s.'-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s()-]+$/;

export const initialEnrollment = {
  fullName: "",
  email: "",
  phone: "",
  institution: "",
  educationLevel: "",
  courseId: "",
  motivation: "",
  experience: "",
  consent: false,
};

// Required fields in the order they appear (used for progress + error summary order).
export const REQUIRED_FIELDS = [
  "fullName",
  "email",
  "phone",
  "institution",
  "educationLevel",
  "courseId",
  "motivation",
  "consent",
];

export const FIELD_LABELS = {
  fullName: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  institution: "Institution / University",
  educationLevel: "Current Education Level",
  courseId: "Course Selection",
  motivation: "Why do you want to join this course?",
  experience: "Relevant Experience",
  consent: "Demonstration acknowledgement",
};

// Validates one field. Returns an error message, or "" when the value is valid.
export function validateField(name, values, courses = []) {
  const value = typeof values[name] === "string" ? values[name].trim() : values[name];

  switch (name) {
    case "fullName":
      if (!value) return "Please enter your full name.";
      if (value.length < LIMITS.fullName.min) return `Full name must be at least ${LIMITS.fullName.min} characters.`;
      if (value.length > LIMITS.fullName.max) return `Full name must be ${LIMITS.fullName.max} characters or fewer.`;
      if (!NAME_PATTERN.test(value)) return "Full name can only contain letters, spaces, hyphens, apostrophes, and full stops.";
      return "";

    case "email":
      if (!value) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email address, e.g. name@example.com.";
      return "";

    case "phone": {
      if (!value) return "Please enter your phone number.";
      if (!PHONE_PATTERN.test(value)) return "Phone number can only contain digits, spaces, dashes, brackets, and a leading +.";
      const digits = value.replace(/\D/g, "").length;
      if (digits < LIMITS.phoneDigits.min || digits > LIMITS.phoneDigits.max)
        return `Phone number must contain ${LIMITS.phoneDigits.min}–${LIMITS.phoneDigits.max} digits (you entered ${digits}).`;
      return "";
    }

    case "institution":
      if (!value) return "Please enter your institution or university.";
      if (value.length < LIMITS.institution.min)
        return `Institution name must be at least ${LIMITS.institution.min} characters.`;
      if (value.length > LIMITS.institution.max)
        return `Institution name must be ${LIMITS.institution.max} characters or fewer.`;
      return "";

    case "educationLevel":
      return value ? "" : "Please select your current education level.";

    case "courseId": {
      if (!value) return "Please select the course you want to join.";
      const course = courses.find((c) => c.id === value);
      if (!course) return "The selected course could not be found. Please choose another course.";
      if (!canEnroll(course)) return `Enrollment for “${course.title}” is not open. Please choose another course.`;
      return "";
    }

    case "motivation":
      if (!value) return "Please tell us why you want to join this course.";
      if (value.length < LIMITS.motivation.min)
        return `Please write at least ${LIMITS.motivation.min} characters (${LIMITS.motivation.min - value.length} more needed).`;
      if (value.length > LIMITS.motivation.max)
        return `Please keep your answer under ${LIMITS.motivation.max} characters.`;
      return "";

    case "experience":
      // Optional, but if provided it should be meaningful.
      if (!value) return "";
      if (value.length < LIMITS.experience.min)
        return `If you add experience, please write at least ${LIMITS.experience.min} characters, or leave it blank.`;
      if (value.length > LIMITS.experience.max)
        return `Please keep this under ${LIMITS.experience.max} characters.`;
      return "";

    case "consent":
      return value ? "" : "Please confirm you understand this is a demonstration form.";

    default:
      return "";
  }
}

// Validates the whole form. Returns { fieldName: message } for every invalid field.
export function validateEnrollment(values, courses) {
  return Object.keys(initialEnrollment).reduce((errors, name) => {
    const message = validateField(name, values, courses);
    if (message) errors[name] = message;
    return errors;
  }, {});
}
