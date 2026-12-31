"use client";

import { Send } from "lucide-react";
import { email, topics } from "./contact";

export default function ContactForm() {
  return (
    <form
      action={`https://formsubmit.co/${email}`}
      method="post"
      target="_blank"
      rel="noopener"
      className="inquiry"
    >
      <fieldset>
        <label>Your name
          <input name="name" autoComplete="name" maxLength={80} required pattern=".*\S.*" />
        </label>
        <label>Email address
          <input type="email" name="email" autoComplete="email" maxLength={254} required />
        </label>
        <label>What’s this about?
          <select name="_subject">
            {topics.map(topic => <option key={topic} value={`Portfolio - ${topic}`}>{topic}</option>)}
          </select>
        </label>
        <label>Message
          <textarea name="message" rows={5} required maxLength={3000}
            placeholder="Tell me about your project or the role you’re hiring for."
            onInput={event => {
              const field = event.currentTarget;
              field.setCustomValidity(field.value.trim() ? "" : "Enter a message.");
            }} />
        </label>
        <input name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" className="btn primary">
          Send message <Send />
        </button>
      </fieldset>
      <p className="form-note">FormSubmit opens in a new tab. Check that tab to confirm your submission.</p>
    </form>
  );
}
