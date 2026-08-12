import { AnimatePresence, motion } from "framer-motion";
import Tilt3D from "./Tilt3D";
import { triggerRipple } from "../utils/ripple";

/**
 * Premium profile experience — a glass, tilt-on-hover 3D card showing the
 * signed-in user's avatar, details and real listening stats, with logout.
 * Self-contained: any page can render <ProfileModal /> and control it with
 * a simple `open` boolean, so it can be triggered from the topbar avatar,
 * the sidebar, or anywhere else a "Profile" entry point lives.
 */
function ProfileModal({ open, onClose, currentUser, logOut, stats }) {
  if (!currentUser) return null;

  const initial = currentUser.name.charAt(0).toUpperCase();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="profile-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.94, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 18, scale: 0.96, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${currentUser.name}'s profile`}
          >
            <Tilt3D className="profile-card-3d liquid-glass-strong" maxTilt={6}>
              <button
                className="profile-modal-close"
                onClick={onClose}
                aria-label="Close profile"
              >
                ✕
              </button>

              <div
                className="profile-card-glow"
                style={{ background: currentUser.avatarColor }}
                aria-hidden="true"
              />

              <div className="profile-card-avatar-ring">
                <div
                  className="profile-card-avatar"
                  style={{ background: currentUser.avatarColor }}
                >
                  {initial}
                </div>
              </div>

              <h2 className="profile-card-name">{currentUser.name}</h2>
              <p className="profile-card-email">{currentUser.email}</p>

              <div className="profile-card-stats">
                <div className="profile-stat">
                  <span className="profile-stat-value">{stats.liked}</span>
                  <span className="profile-stat-label">Liked</span>
                </div>
                <div className="profile-stat">
                  <span className="profile-stat-value">{stats.total}</span>
                  <span className="profile-stat-label">In Library</span>
                </div>
                <div className="profile-stat">
                  <span className="profile-stat-value">{stats.added}</span>
                  <span className="profile-stat-label">Uploaded</span>
                </div>
              </div>

              <button
                className="profile-card-logout ripple-container"
                onClick={(e) => {
                  triggerRipple(e);
                  logOut();
                  onClose();
                }}
              >
                Log Out
              </button>
            </Tilt3D>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProfileModal;
