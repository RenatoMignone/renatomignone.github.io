import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { profileMarkdown, contentReviewedAt } from '../data/profile-story.js';
export default function Profile() {
  return <article className="section-space mx-auto max-w-3xl">
    <p className="eyebrow">Background</p><h1 className="section-title">My path into AI safety and security.</h1>
    <p className="mt-4 text-sm text-textTertiary">{`Reviewed ${contentReviewedAt} · `}<a className="text-link" href="/profile.md">Read as Markdown</a></p>
    <div className="profile-story mt-10"><ReactMarkdown remarkPlugins={[remarkGfm]}>{profileMarkdown}</ReactMarkdown></div>
  </article>;
}
