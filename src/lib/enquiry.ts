/** Shared enquiry validation, used by the contact form and the API route. */

export type EnquiryInput = {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const emptyEnquiry: EnquiryInput = {
  name: "",
  companyName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-\s\d]{7,20}$/;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2 || name.length > 100)
    errors.name = "Name should be between 2 and 100 characters.";

  if (input.companyName.trim().length > 150)
    errors.companyName = "Company name is too long.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 200)
    errors.email = "Please enter a valid email address.";

  if (phone && (!PHONE.test(phone) || phone.replace(/\D/g, "").length < 7))
    errors.phone = "Please enter a valid phone number.";

  if (input.service.length > 120) errors.service = "Please choose a service.";

  if (!message) errors.message = "Please tell us about your project.";
  else if (message.length < 10)
    errors.message = "Please add a little more detail (at least 10 characters).";
  else if (message.length > 4000)
    errors.message = "Please keep project details under 4000 characters.";

  return errors;
}

export function normaliseEnquiry(raw: Partial<Record<keyof EnquiryInput, unknown>>): EnquiryInput {
  const pick = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    name: pick(raw.name),
    companyName: pick(raw.companyName),
    email: pick(raw.email),
    phone: pick(raw.phone),
    service: pick(raw.service),
    message: pick(raw.message),
  };
}
