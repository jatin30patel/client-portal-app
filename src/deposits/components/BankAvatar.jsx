import { getInitials } from "../utilities/Utilities";

export const BankAvatar = ({ url, name }) => {
  // If URL exists, show image. Otherwise, show initials.
  if (url && url.trim() !== "") {
    return (
      <img
        src={url}
        alt={name}
        className="w-10 h-10 rounded-full object-contain border border-gray-100"
      />
    );
  }

  return (
    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200">
      <span className="text-indigo-700 font-bold text-xs">
        {getInitials(name)}
      </span>
    </div>
  );
};