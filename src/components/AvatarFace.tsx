import { isImageAvatar } from "../lib/avatar";

export function AvatarFace({ value }: { value: string }) {
  if (isImageAvatar(value)) {
    return <img className="avatar-face" src={value} alt="" />;
  }
  return <span aria-hidden="true">{value}</span>;
}
