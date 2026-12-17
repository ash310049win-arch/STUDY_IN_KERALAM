import { useRouter } from "@tanstack/react-router";

// Goes back to the previous page; if the visitor landed here directly, goes to the home page.
export function BackButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.history.back();
    } else if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };
  return (
    <button
      type="button"
      onClick={goBack}
      className={
        "inline-flex items-center gap-2 rounded-full border border-hairline bg-offwhite px-4 py-2 text-xs font-bold text-brown shadow-sm transition-colors hover:border-gold hover:text-gold " +
        className
      }
    >
      <span aria-hidden="true">&larr;</span> Back
    </button>
  );
}
