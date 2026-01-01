import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

type Header = {
  title: string;
  subtitle: string;
  to?: string;
  teks?: string;
  Icon?: LucideIcon;
  button?: string;
  IconButton?: LucideIcon;
  handleClick?: any;
};

export function HeaderPage({
  title,
  subtitle,
  to,
  teks,
  Icon,
  button,
  IconButton,
  handleClick,
}: Header) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="text-slate-600 mt-2">{subtitle}</p>
      </div>
      {to ? (
        <Link
          href={to}
          className="flex items-center gap-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 font-medium px-4 py-2 text-white"
        >
          {Icon && <Icon size={18} />}
          {teks}
        </Link>
      ) : null}
      {button ? (
        <Button
          onClick={handleClick}
          className="flex items-center gap-2 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 font-medium px-4 py-2 text-white"
        >
          {IconButton && <IconButton size={18} />}
          {button}
        </Button>
      ) : null}
    </div>
  );
}
