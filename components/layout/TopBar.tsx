import ApartmentIcon from "@mui/icons-material/Apartment";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

const orgs = ["Gracia Advisory Group", "ABC Advisory Group"];

export default function TopBar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-[#ECEAF4] bg-white px-6 py-3">
      <div className="flex items-center gap-3">
        {orgs.map((org) => (
          <button
            key={org}
            className="flex items-center gap-2 rounded-lg border border-[#E4E1F0] px-3 py-2 text-sm text-[#3F3B54] hover:bg-[#F7F6FC]"
          >
            <ApartmentIcon sx={{ fontSize: 18 }} className="text-[#8B87A0]" />
            <span>{org}</span>
            <KeyboardArrowDownIcon sx={{ fontSize: 18 }} className="text-[#8B87A0]" />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 hover:bg-[#F7F6FC]" aria-label="Notifications">
          <NotificationsNoneOutlinedIcon className="text-[#5B5772]" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-medium text-white">
            2
          </span>
        </button>
        <div className="h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white text-sm font-medium">
          A
        </div>
      </div>
    </header>
  );
}
