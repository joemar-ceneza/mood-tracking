import Logo from "@/components/ui/Logo";
import ProfileMenu from "@/components/mood/ProfileMenu";

interface MoodHeaderProps {
  initial: string;
  name: string;
  email: string;
}

export default function MoodHeader({ initial, name, email }: MoodHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <Logo />
      <ProfileMenu initial={initial} name={name} email={email} />
    </header>
  );
}
