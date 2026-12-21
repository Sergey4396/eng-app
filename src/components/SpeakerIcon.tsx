// Иконка динамика: сам контур описан один раз в спрайте layout.tsx (#speaker-icon),
// а кнопки озвучки ссылаются на него — так HTML страниц со словарём и уроками заметно легче.
export default function SpeakerIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <use href="#speaker-icon" />
    </svg>
  );
}
