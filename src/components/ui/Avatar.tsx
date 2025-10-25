import userImg from "../../assets/user-thumbnail.png";

export function Avatar() {
  return (
    <button className="cursor-pointer mx-1.5">
      <img
        src={userImg}
        alt="User Avatar"
        className="w-7.5 h-7.5 rounded-full object-cover"
      />
    </button>
  );
}
