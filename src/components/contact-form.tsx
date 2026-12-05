import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contactEnquirySchema, projectTypes } from "@/lib/contact-schema";
import { submitContactEnquiry } from "@/lib/contact.functions";

const initialFields = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  projectType: "",
  projectDescription: "",
  expectedProjectDate: "",
  website: "",
};

export function ContactForm() {
  const sendEnquiry = useServerFn(submitContactEnquiry);
  const [fields, setFields] = useState(initialFields);
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);

  function updateField(name: keyof typeof initialFields, value: string) {
    setFields((current) => ({ ...current, [name]: value }));
    setFeedback("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    const validation = contactEnquirySchema.safeParse(fields);
    if (!validation.success) {
      setFeedback(validation.error.issues[0]?.message ?? "Check the form and try again.");
      return;
    }

    setIsSending(true);
    try {
      const result = await sendEnquiry({ data: validation.data });
      if (!result.accepted) {
        setFeedback("We couldn’t save your enquiry just now. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setFeedback("We couldn’t save your enquiry just now. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  if (sent) {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <span className="form-success-icon"><Check aria-hidden="true" /></span>
        <span className="eyebrow">ENQUIRY RECEIVED</span>
        <h2>Thank you, {fields.fullName.trim().split(/\s+/)[0]}.</h2>
        <p>Your project details have been saved with the SHOOTIX team.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field-grid">
        <label className="form-field">
          <span>Full name <span aria-hidden="true">*</span></span>
          <Input
            name="fullName"
            autoComplete="name"
            value={fields.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            maxLength={100}
            required
            placeholder="Your name"
          />
        </label>
        <label className="form-field">
          <span>Company / brand</span>
          <Input
            name="companyName"
            autoComplete="organization"
            value={fields.companyName}
            onChange={(event) => updateField("companyName", event.target.value)}
            maxLength={160}
            placeholder="Company or brand name"
          />
        </label>
        <label className="form-field">
          <span>Email address <span aria-hidden="true">*</span></span>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => updateField("email", event.target.value)}
            maxLength={254}
            required
            placeholder="you@company.com"
          />
        </label>
        <label className="form-field">
          <span>Contact number</span>
          <Input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            maxLength={40}
            placeholder="Phone number"
          />
        </label>
        <label className="form-field form-field--wide">
          <span>Type of project <span aria-hidden="true">*</span></span>
          <Select value={fields.projectType} onValueChange={(value) => updateField("projectType", value)}>
            <SelectTrigger aria-label="Type of project">
              <SelectValue placeholder="Choose a project type" />
            </SelectTrigger>
            <SelectContent>
              {projectTypes.map((projectType) => (
                <SelectItem key={projectType} value={projectType}>{projectType}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <label className="form-field form-field--wide">
          <span>Project description <span aria-hidden="true">*</span></span>
          <Textarea
            name="projectDescription"
            value={fields.projectDescription}
            onChange={(event) => updateField("projectDescription", event.target.value)}
            minLength={20}
            maxLength={2500}
            rows={5}
            required
            placeholder="Tell us about the story, audience, and what you have in mind."
          />
        </label>
        <label className="form-field form-field--wide">
          <span>Expected project date</span>
          <Input
            name="expectedProjectDate"
            type="date"
            value={fields.expectedProjectDate}
            onChange={(event) => updateField("expectedProjectDate", event.target.value)}
          />
        </label>
      </div>
      <label className="honeypot-field" aria-hidden="true">
        Website
        <Input
          name="website"
          value={fields.website}
          onChange={(event) => updateField("website", event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
      {feedback && <p className="form-feedback" role="alert">{feedback}</p>}
      <div className="form-submit-row">
        <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
        <Button type="submit" size="lg" disabled={isSending}>
          {isSending ? "Sending…" : "Send enquiry"}
          {!isSending && <ArrowUpRight aria-hidden="true" />}
        </Button>
      </div>
    </form>
  );
}