"use client";

import { profile } from "@/data/profile";

/** There's no server behind this. It opens the visitor's email app with the message ready to send. */
export default function ContactForm() {
  const write = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("topic")} (from ${data.get("name")})`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="form" onSubmit={write}>
      <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
      <label>
        Topic
        <select name="topic" defaultValue="A job or internship">
          <option>A job or internship</option>
          <option>Working on a project</option>
          <option>A question about your work</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="wide">Message<textarea name="message" rows={5} placeholder="Your message" required /></label>
      <button className="wide" type="submit">Open in your email app</button>
      <p className="wide">Or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>{profile.phone && <> or call <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></>}</p>
    </form>
  );
}
