import { IconButton } from "@/components/ui/icon-button";
import Logo from "@/components/ui/logo";
import { Plus } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Logo />
      <h1 className="text-2xl text-white">Spotify Clone</h1>
      <IconButton label="Create Playlist" size="md">
        <Plus className="text-white" size={18} />
      </IconButton>
    </div>
  );
}
