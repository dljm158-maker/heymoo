import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { API_BASE_URL } from "./api";

const CONTACT_EMAIL = "dljm158@gmail.com";
const MAX_FILES = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const IMAGE_TYPES = ".png,.jpg,.jpeg,.gif,.webp";
const DOCUMENT_TYPES = ".pdf,.txt,.doc,.docx,.hwp";
const ALLOWED_EXTENSIONS = `${IMAGE_TYPES},${DOCUMENT_TYPES}`.split(",");

type Status = { kind: "error" | "success"; text: string } | null;

function hasErrorDetail(value: unknown): value is { detail: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "detail" in value &&
    typeof value.detail === "string"
  );
}

function isSent(value: unknown): value is { sent: true } {
  return (
    typeof value === "object" &&
    value !== null &&
    "sent" in value &&
    value.sent === true
  );
}

function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      resolve(result.slice(result.indexOf(",") + 1));
    };
    reader.onerror = () => reject(new Error(`${file.name} 파일을 읽을 수 없습니다.`));
    reader.readAsDataURL(file);
  });
}

export default function ContactModal({ onClose }: { onClose: () => void }) {
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      setStatus({ kind: "error", text: "메일 주소를 복사하지 못했습니다." });
    }
  }

  function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    setStatus(null);

    const invalid = selected.find(
      (file) =>
        !ALLOWED_EXTENSIONS.some((extension) =>
          file.name.toLowerCase().endsWith(extension),
        ),
    );
    if (invalid) {
      setStatus({
        kind: "error",
        text: "이미지 또는 PDF/TXT/DOC/HWP 파일만 첨부할 수 있습니다.",
      });
      return;
    }
    if (selected.some((file) => file.size === 0 || file.size > MAX_FILE_BYTES)) {
      setStatus({
        kind: "error",
        text: "첨부파일은 비어 있지 않아야 하며 파일당 5MB 이하여야 합니다.",
      });
      return;
    }
    if (files.length + selected.length > MAX_FILES) {
      setStatus({
        kind: "error",
        text: `첨부파일은 최대 ${MAX_FILES}개까지 가능합니다.`,
      });
      return;
    }
    setFiles([...files, ...selected]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setSending(true);

    try {
      const attachments = await Promise.all(
        files.map(async (file) => ({
          filename: file.name,
          content_base64: await readAsBase64(file),
        })),
      );
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply_to: replyTo, message, attachments }),
      });
      let responseBody: unknown;
      try {
        responseBody = await response.json();
      } catch {
        setStatus({
          kind: "error",
          text: "서버에서 올바르지 않은 응답을 받았습니다.",
        });
        return;
      }

      if (!response.ok) {
        setStatus({
          kind: "error",
          text: hasErrorDetail(responseBody)
            ? responseBody.detail
            : `메일 발송에 실패했습니다. (HTTP ${response.status})`,
        });
        return;
      }
      if (!isSent(responseBody)) {
        setStatus({
          kind: "error",
          text: "서버에서 올바르지 않은 응답을 받았습니다.",
        });
        return;
      }

      setStatus({ kind: "success", text: "메일을 보냈습니다." });
      setMessage("");
      setFiles([]);
    } catch (error) {
      setStatus({
        kind: "error",
        text:
          error instanceof TypeError
            ? "백엔드에 연결할 수 없습니다."
            : error instanceof Error
              ? error.message
              : "메일 발송 중 알 수 없는 오류가 발생했습니다.",
      });
    } finally {
      setSending(false);
    }
  }

  const canSend = replyTo.trim() !== "" && message.trim() !== "" && !sending;

  return (
    <div
      className="contact-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        aria-labelledby="contact-title"
        aria-modal="true"
        className="contact-modal"
        role="dialog"
      >
        <button
          aria-label="닫기"
          className="contact-close"
          onClick={onClose}
          type="button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <header className="contact-header">
          <img className="contact-logo" src="/logo.png" alt="" />
          <div>
            <h2 id="contact-title">메일 보내기</h2>
            <p>아래에서 바로 보내거나, 본인 메일함에서 직접 발송하셔도 됩니다.</p>
          </div>
        </header>

        <section className="contact-recipient">
          <p>받는 사람 · 클릭하면 메일 주소가 복사됩니다</p>
          <button className="contact-copy" onClick={copyEmail} type="button">
            <span>{CONTACT_EMAIL}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
          </button>
          <span className="contact-copied" role="status">
            {copied ? "복사되었습니다" : ""}
          </span>
          <p>
            메일 주소를 복사해 본인 메일함에서 발송하셔도 됩니다. 아래 양식을
            이용하면 MeetMooai에게 바로 전송됩니다.
          </p>
        </section>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-reply-to">회신받을 이메일</label>
          <input
            id="contact-reply-to"
            maxLength={254}
            onChange={(event) => setReplyTo(event.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={replyTo}
          />

          <label htmlFor="contact-message">내용</label>
          <textarea
            id="contact-message"
            maxLength={5000}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="전달할 내용을 입력하세요"
            required
            rows={6}
            value={message}
          />

          <p className="contact-file-help">
            첨부파일 (선택, 최대 {MAX_FILES}개, 파일당 5MB) — 이미지 또는
            PDF/TXT/DOC/HWP 첨부 가능
          </p>
          <div className="contact-file-buttons">
            <label className="contact-file-button">
              이미지 선택
              <input
                accept={IMAGE_TYPES}
                className="visually-hidden"
                multiple
                onChange={addFiles}
                type="file"
              />
            </label>
            <label className="contact-file-button">
              파일 선택
              <input
                accept={DOCUMENT_TYPES}
                className="visually-hidden"
                multiple
                onChange={addFiles}
                type="file"
              />
            </label>
          </div>
          {files.length > 0 && (
            <ul className="contact-files">
              {files.map((file, index) => (
                <li key={`${file.name}-${index}`}>
                  <span>{file.name}</span>
                  <button
                    aria-label={`${file.name} 첨부 취소`}
                    onClick={() =>
                      setFiles(files.filter((_, other) => other !== index))
                    }
                    type="button"
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}

          {status && (
            <p
              className={`contact-status ${status.kind}`}
              role={status.kind === "error" ? "alert" : "status"}
            >
              {status.text}
            </p>
          )}

          <button className="contact-submit" disabled={!canSend} type="submit">
            {sending ? "보내는 중" : "보내기"}
          </button>
        </form>
      </div>
    </div>
  );
}
