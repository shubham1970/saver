import { Search, Upload, Grid3x3, List, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";

interface HeaderProps {
  currentView: "timeline" | "grid" | "calendar";
  onViewChange: (view: "timeline" | "grid" | "calendar") => void;
  onUploadClick: () => void;
  onSearchChange: (query: string) => void;
}

export function Header({ currentView, onViewChange, onUploadClick, onSearchChange }: HeaderProps) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearchChange(value);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Calendar className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">TimeArchive</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-2">
            <Button
              variant={currentView === "timeline" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onViewChange("timeline")}
              data-testid="button-view-timeline"
              className="gap-2"
            >
              <List className="h-4 w-4" />
              <span>Timeline</span>
            </Button>
            <Button
              variant={currentView === "grid" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onViewChange("grid")}
              data-testid="button-view-grid"
              className="gap-2"
            >
              <Grid3x3 className="h-4 w-4" />
              <span>Grid</span>
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className={`transition-all duration-200 ${searchExpanded ? "w-64" : "w-10"}`}>
            {searchExpanded ? (
              <Input
                type="search"
                placeholder="Search entries..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onBlur={() => !searchQuery && setSearchExpanded(false)}
                autoFocus
                data-testid="input-search"
                className="w-full"
              />
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchExpanded(true)}
                data-testid="button-search-expand"
              >
                <Search className="h-5 w-5" />
              </Button>
            )}
          </div>
          
          <Button
            onClick={onUploadClick}
            data-testid="button-upload"
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            <span className="hidden sm:inline">Upload</span>
          </Button>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
