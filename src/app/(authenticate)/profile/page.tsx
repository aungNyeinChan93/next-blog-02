import {
  getServerSession,
  type ServerSession,
} from "@/features/auth/auth-actions";
import { redirect } from "next/navigation";
import React from "react";

const ProfilePage = async () => {
  const session: ServerSession = await getServerSession();

  if (!session) {
    return redirect("/sign-in");
  }
  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(session, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default ProfilePage;
