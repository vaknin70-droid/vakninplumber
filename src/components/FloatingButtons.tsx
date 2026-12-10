import { Phone, MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  return (
    <>
      {/* סרגל שיחה נייד */}
      <div className="safe-bottom fixed bottom-0 left-0 right-0 z-50 flex gap-2 border-t border-[rgba(11,31,58,.12)] bg-white/95 px-3 pt-3 backdrop-blur md:hidden">
        <a href="tel:+972528126653" className="btn btn-call flex-1 !min-h-[52px]">
          <Phone className="h-5 w-5" aria-hidden="true" />
          התקשרו עכשיו
        </a>
        <a
          href="https://wa.me/972528126653"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="שלחו הודעה בוואטסאפ"
          className="btn btn-wa !min-h-[52px] !px-5"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>

      {/* כפתור וואטסאפ צף - דסקטופ */}
      <a
        href="https://wa.me/972528126653"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-draft transition-transform hover:scale-105 md:flex"
        aria-label="שלחו הודעה בוואטסאפ"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </>
  );
};

export default FloatingButtons;
