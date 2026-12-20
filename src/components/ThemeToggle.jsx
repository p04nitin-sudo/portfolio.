
const themeNames = {
  light: "Light",
  dark: "Dark",
  purple: "Purple",
  ocean: "Ocean Blue",
  forest: "Forest Green",
  sunset: "Sunset Orange",
  rose: "Rose Pink",
};

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <select
      value={theme}
      onChange={(e) => onToggle(e.target.value)}
      aria-label="Choose website colour theme"
      className="h-10 max-w-[125px] rounded-full border border-ink/20 bg-paper px-3 text-sm text-ink outline-none transition-colors hover:border-accent"
    >
      {Object.entries(themeNames).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
