import { Github, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <a href="#home" className="text-2xl font-bold tracking-tighter">
            Jasmin  DEV<span className="text-primary">.</span>
          </a>
          <p className="text-muted text-sm">
            Building the future, one line at a time.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-muted hover:text-primary transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            className="text-muted hover:text-primary transition-colors"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            className="text-muted hover:text-primary transition-colors"
          >
            <Twitter size={20} />
          </a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2">
          <p className="text-muted text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" />{" "}
            by Jasmin
          </p>
          <p className="text-[10px] uppercase tracking-widest text-muted/50">
            &copy; {year} All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
