// Frontend is Google-login ready. Populate with a real OAuth Client ID
// (from Google Cloud Console -> APIs & Services -> Credentials) to activate.
const GOOGLE_CLIENT_ID = "";

export default function GoogleSignInButton({ onUnconfigured }) {
  const handleClick = () => {
    if (!GOOGLE_CLIENT_ID) {
      onUnconfigured("Google Sign-In is not configured yet.");
      return;
    }
    // Real Google OAuth flow would be initiated here using GOOGLE_CLIENT_ID.
  };

  return (
    <button type="button" className="btn google-btn w-100" onClick={handleClick}>
      <i className="bi bi-google" />
      <span>Sign in with Google</span>
    </button>
  );
}
