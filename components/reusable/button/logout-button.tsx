import { LogOut } from "lucide-react";

export default function LogoutButton({onClick}:{onClick:()=>void}) {
  return (
    <button className="font-normal justify-center mr-5 rounded-sm bg-red-500 text-xs flex gap-2 text-white hover:bg-red-700 w-[90px] h-6 p-2 items-center" onClick={onClick}>
      <LogOut size={10} />
      <span className="text-xs">Logout</span>
    </button>
  );
}