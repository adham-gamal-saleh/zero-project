import { WRAP } from "../config";

export default function Footer({ t }) {
  return (
    <footer className="relative border-t border-white/10 py-7">
      <div className={`${WRAP} text-center text-sm text-gray-500`}>{t.footer}</div>
    </footer>
  );
}
