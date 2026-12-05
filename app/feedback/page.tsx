import type { Metadata } from "next";
import { MessageCircle, ExternalLink, Lightbulb } from "lucide-react";

export const metadata: Metadata = {
  title: "Visitor Feedback",
  description: "Help improve the Narangala visitor guide by sharing your feedback and suggestions.",
};

export default function FeedbackPage() {
  const formUrl = process.env.NEXT_PUBLIC_VISITOR_FEEDBACK_FORM_URL;
  return (
    <div className="visitor-feedback-page">
      <header>
        <div className="section-eyebrow">Help us improve</div>
        <h1>Share your Narangala experience.</h1>
        <p>Your feedback helps make this guide more useful for future visitors and supports a more informed, responsible way to explore the mountain.</p>
      </header>
      <section className="feedback-panel">
        <div className="feedback-icon"><MessageCircle size={25}/></div>
        <h2>Tell us what you think</h2>
        <p>Have you visited Narangala, or are you planning a trip? Share what information was useful, what was missing and what you would like us to improve.</p>
        {formUrl ? (
          <a className="feedback-action" href={formUrl} target="_blank" rel="noreferrer">Open visitor feedback form <ExternalLink size={16}/></a>
        ) : (
          <div className="feedback-setup"><strong>Feedback form setup required</strong><span>Connect your Google Form using the environment variable shown in the Phase 5 instructions. This keeps responses in your own Google account.</span></div>
        )}
      </section>
      <section className="feedback-prompt"><Lightbulb size={20}/><div><strong>What feedback is most helpful?</strong><ul><li>Was the trail and access information clear?</li><li>What practical details would have helped before your visit?</li><li>Did you notice outdated or incorrect information?</li><li>What would make this website more useful?</li></ul></div></section>
    </div>
  );
}
