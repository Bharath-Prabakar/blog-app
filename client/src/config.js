
export const API_URL = import.meta.env.VITE_API_URL;
export const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
export const IK_PUBLIC_KEY = import.meta.env.VITE_IK_PUBLIC_KEY;
export const IK_URL_ENDPOINT = import.meta.env.VITE_IK_URL_ENDPOINT;
export const CLERK_SECRET_KEY = import.meta.env.VITE_CLERK_SECRET_KEY;
export const IK_PRIVATE_KEY = import.meta.env.VITE_IK_PRIVATE_KEY;

if (!API_URL) {
  console.error(
    "FATAL ERROR: VITE_API_URL is not defined. Your app cannot connect to the backend. \n" +
    "1. Check your /client/.env file. \n" +
    "2. Make sure the variable is spelled correctly: VITE_API_URL (with a capital 'L'). \n" +
    "3. Restart your Vite development server after making changes."
  );
}

if (!CLERK_PUBLISHABLE_KEY) {
    console.error(
      "ERROR: VITE_CLERK_PUBLISHABLE_KEY is not defined. Please check your /client/.env file."
    );
}

if (import.meta.env.VITE_IK_PRIVATE_KEY) {
    console.error(
      "!!! MAJOR SECURITY WARNING !!! \n" +
      "Your ImageKit Private Key (VITE_IK_PRIVATE_KEY) is exposed to the public. \n" +
      "Remove the 'VITE_' prefix from this variable in your /client/.env file immediately. It should only exist in your /backend/.env file."
    );
}

if (import.meta.env.VITE_CLERK_SECRET_KEY) {
     console.error(
      "!!! MAJOR SECURITY WARNING !!! \n" +
      "Your Clerk Secret Key (VITE_CLERK_SECRET_KEY) is exposed to the public. \n" +
      "Remove the 'VITE_' prefix from this variable in your /client/.env file immediately. It should only exist in your /backend/.env file."
    );
}
