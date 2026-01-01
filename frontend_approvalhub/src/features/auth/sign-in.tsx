import { LeftSideSignIn } from "./components/left-side-signin";
import { FormSignIn } from "./components/form-signin";

export function SignInContent() {
  return (
    <div className="flex min-h-screen bg-background">
      <LeftSideSignIn />
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <FormSignIn />
        </div>
      </div>
    </div>
  );
}
