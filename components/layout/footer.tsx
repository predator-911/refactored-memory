import { Text } from "@/components/ui/typography";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-divider px-24 py-48 md:px-64">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 text-center">
        <Text variant="caption" tone="muted">
          Built by Lakshya Kumar
        </Text>
        <Text variant="caption" tone="muted">
          Designed with curiosity. Powered by AI.
        </Text>
        <Text variant="caption" tone="muted">
          &copy; {year}
        </Text>
      </div>
    </footer>
  );
}
