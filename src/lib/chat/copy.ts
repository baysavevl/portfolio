import type {Locale} from "@/i18n/locale";

export interface ChatCopy {
  launcher: string;
  title: string;
  subtitle: string;
  greeting: string;
  suggestions: string[];
  placeholder: string;
  send: string;
  close: string;
  thinking: string;
  error: string;
  disclaimer: string;
}

const en: ChatCopy = {
  launcher: "Ask about Vincent",
  title: "Ask about Vincent",
  subtitle: "A quick concierge — answers & navigation",
  greeting:
    "Hi 👋 I'm Vincent's site concierge. Ask about his work, skills, or FDE fit — or I can take you to the right page.",
  suggestions: [
    "What is Vincent's FDE experience?",
    "Show me his best work",
    "How do I contact him?"
  ],
  placeholder: "Ask a question…",
  send: "Send",
  close: "Close",
  thinking: "Thinking…",
  error: "Something went wrong. Try again in a moment.",
  disclaimer: "AI concierge · answers only from Vincent's published info"
};

const vi: ChatCopy = {
  launcher: "Hỏi về Vincent",
  title: "Hỏi về Vincent",
  subtitle: "Trợ lý nhanh — trả lời & điều hướng",
  greeting:
    "Chào bạn 👋 Mình là trợ lý của trang Vincent. Cứ hỏi về công việc, kỹ năng, hay độ phù hợp FDE — hoặc mình dẫn bạn tới đúng trang.",
  suggestions: [
    "Kinh nghiệm FDE của Vincent?",
    "Xem các dự án nổi bật",
    "Làm sao để liên hệ?"
  ],
  placeholder: "Nhập câu hỏi…",
  send: "Gửi",
  close: "Đóng",
  thinking: "Đang trả lời…",
  error: "Có lỗi xảy ra. Thử lại sau giây lát.",
  disclaimer: "Trợ lý AI · chỉ trả lời từ thông tin đã công bố của Vincent"
};

const byLocale: Record<Locale, ChatCopy> = {en, vi};

export function getChatCopy(locale: Locale): ChatCopy {
  return byLocale[locale] ?? en;
}
