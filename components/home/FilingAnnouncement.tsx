import { Icon } from "@/components/ui";

export function FilingAnnouncement() {
  return (
    <aside className="filing-announcement" aria-label="Filing season update">
      <span className="filing-announcement-badge">New</span>
      <strong>2027 Filing Season Ready</strong>
      <a href="#features">
        <span>See how AI OCR cuts document processing time by 80%</span>
        <Icon href="/assets/icons/ui.svg#icon-arrow" />
      </a>
    </aside>
  );
}
