import Exercise6Card from "./Exercise6";
import "./Exercise7.css";

export function Exercise7Avatar({ src, alt }) {
  return <img className="exercise7-avatar" src={src} alt={alt} />;
}

export function Exercise7UserInfo({ name, role }) {
  return (
    <div className="exercise7-user-info">
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

export function Exercise7UserCard({ user: { name, role, avatar } }) {
  return (
    <Exercise6Card>
      <Exercise7Avatar src={avatar} alt={"Avatar of " + name} />
      <Exercise7UserInfo name={name} role={role} />
    </Exercise6Card>
  );
}
