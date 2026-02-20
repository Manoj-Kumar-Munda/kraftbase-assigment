import avatar1 from "../assets/avatar-1.jpg";
import avatar2 from "../assets/avatar-2.jpg";
import avatar3 from "../assets/avatar-3.jpg";

const avatars = [avatar1, avatar2, avatar3];

const Avatar = ({ src, alt }: { src: string; alt?: string }) => {
  return (
    <div className="size-12.5 rounded-full border-2 border-white overflow-hidden shrink-0 -ml-3 first:ml-0">
      <img
        src={src}
        alt={alt ?? "avatar"}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const AvatarGroup = () => {
  return (
    <div className="flex items-center">
      {avatars.map((src, i) => (
        <Avatar key={i} src={src} alt={`User-${i + 1}`} />
      ))}

      <div className="relative -ml-3 shrink-0">
        <div className="size-12.5 border-2 border-white rounded-full bg-[#62A6DE] flex items-center justify-center">
          <span className="text-white text-base font-extrabold">+5K</span>
        </div>
      </div>
    </div>
  );
};

export default AvatarGroup;
