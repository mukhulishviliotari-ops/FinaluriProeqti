import { Suspense } from "react";
import UserProfile from "@/components/UserProfile/UserProfile";
import Footer from "@/components/Footer/Footer";

async function UserPageContent({ params }) {
  const { username } = await params;
  return <UserProfile username={username} />;
}

export default function UserPage({ params }) {
  return (
    <>
      <Suspense fallback={<main aria-live="polite">ანგარიში იტვირთება...</main>}>
        <UserPageContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}