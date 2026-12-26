import { useState } from "react";
import { X, Github, Copy, Globe, MessageCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { CREATOR } from "@/data/creator";

/** Interactive GitHub Publishing & Owner Share Link Generator Modal. */
export default function GitHubPublishModal({ open, onClose, businesses }) {
  const [owner, setOwner] = useState(CREATOR.githubOwner);
  const [repo, setRepo] = useState(CREATOR.githubRepo);

  if (!open) return null;

  const pagesBase = `https://${owner.trim() || CREATOR.githubOwner}.github.io/${
    repo.trim() || CREATOR.githubRepo
  }`;
  const ghCmd = `cd dukaan-showcase && gh repo create ${
    repo.trim() || CREATOR.githubRepo
  } --public --source=. --push`;

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied!`);
    } catch {
      toast.info("Copy manually from the box.");
    }
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="drawer-panel github-modal">
        <div className="drawer-head">
          <div>
            <span className="eyebrow-sm">GitHub Pages CI/CD Ready</span>
            <h3 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Github size={20} /> Publish &amp; Share Live Links
            </h3>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close GitHub modal">
            <X size={18} />
          </button>
        </div>

        <div className="gh-status-banner">
          <CheckCircle2 size={16} color="#10b981" />
          <span>
            Repo initialized on <code>main</code> with{" "}
            <code>.github/workflows/deploy.yml</code> auto-deploy.
          </span>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="ghOwner">GitHub Username</label>
            <input
              id="ghOwner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="ghRepo">Repository Name</label>
            <input
              id="ghRepo"
              value={repo}
              onChange={(e) => setRepo(e.target.value)}
            />
          </div>
        </div>

        <div className="gh-cmd-box">
          <div className="pitch-head">
            <span style={{ color: "#0f172a" }}>1-Command GitHub Push</span>
            <button
              type="button"
              className="copy-btn"
              onClick={() => copyText(ghCmd, "GitHub CLI command")}
            >
              <Copy size={12} /> Copy Command
            </button>
          </div>
          <code>{ghCmd}</code>
        </div>

        <div>
          <strong style={{ fontSize: "13px", display: "block", marginBottom: "8px" }}>
            Ready WhatsApp Share Links for Each Owner
          </strong>
          <div style={{ display: "grid", gap: "8px" }}>
            {businesses.map((b) => {
              const demoUrl = `${pagesBase}/?v=live#/demo/${b.slug}`;
              const waMsg = `Namaste ${b.name} team! Main ${CREATOR.name} (${CREATOR.studio}) bol raha hoon. Maine aapki shop ke liye ek premium website demo banaya hai:\n${demoUrl}\n\nDekh kar batayein kaisa laga — aapke exact menu/rates ke hisaab se live kar denge.`;
              return (
                <div className="gh-link-row" key={b.slug}>
                  <div>
                    <strong>{b.name}</strong>
                    <div className="mono-url">{demoUrl}</div>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copyText(demoUrl, `${b.name} demo URL`)}
                    >
                      <Globe size={12} /> Link
                    </button>
                    <a
                      className="copy-btn"
                      style={{ background: "#16a34a", textDecoration: "none" }}
                      target="_blank"
                      rel="noreferrer"
                      href={`https://wa.me/${b.phoneRaw}?text=${encodeURIComponent(waMsg)}`}
                    >
                      <MessageCircle size={12} /> Send
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
