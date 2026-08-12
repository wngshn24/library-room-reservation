import React from "react";
import { Link, useLocation } from "wouter";
import { useReservation } from "../contexts/ReservationContext";
import { BookOpen, Calendar, MapPin, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Navbar: React.FC = () => {
  const [location] = useLocation();
  const { reservations } = useReservation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems = [
    { label: "Browse Rooms", href: "/", icon: MapPin },
    { label: "My Reservations", href: "/reservations", icon: Calendar, badge: reservations.length },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpen size={20} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary font-display">
              Campus<span className="text-foreground">Library</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary cursor-pointer relative",
                  location === item.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon size={16} />
                {item.label}
                {item.badge !== undefined && item.badge > 0 && (
                  <Badge variant="default" className="ml-1 h-5 min-w-5 justify-center px-1 text-[10px] font-bold">
                    {item.badge}
                  </Badge>
                )}
                {location === item.href && (
                  <span className="absolute -bottom-[21px] left-0 h-[2px] w-full bg-primary" />
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background animate-in slide-in-from-top duration-200">
          <div className="container py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                    location === item.href ? "bg-primary/10 text-primary" : "hover:bg-muted"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    {item.label}
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <Badge variant="default" className="h-6 w-6 justify-center rounded-full p-0">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
