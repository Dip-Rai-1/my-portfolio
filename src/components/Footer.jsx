export default function Footer() {
  return (
    <footer className="px-6 md:px-10 py-6 border-t border-border-default text-sm text-text-secondary flex flex-col sm:flex-row justify-between items-center gap-2">
      <p>© {new Date().getFullYear()} Dip Rai. All rights reserved.</p>
      <p>Built with React, Vite &amp; Tailwind CSS</p>
    </footer>
  );
}
