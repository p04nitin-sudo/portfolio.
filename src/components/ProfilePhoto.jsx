
import { profile } from "../data.js";

export default function ProfilePhoto({ className = "" }) {
  return (
    <div className={`profile-frame-wrapper ${className}`}>
      <div className="profile-frame">
        <div className="profile-frame-inner">
          <img
            src={profile.photo || "/profile.jpg"}
            alt={profile.photoAlt || `${profile.name} profile photo`}
            className="profile-frame-image"
          />
        </div>
      </div>

      <div className="profile-frame-caption">
        <span className="profile-frame-dot" />
        <span>FULL-STACK DEVELOPER</span>
      </div>
    </div>
  );
}
