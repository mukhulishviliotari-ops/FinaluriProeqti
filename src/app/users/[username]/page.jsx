import UserProfile from "@/components/UserProfile/UserProfile";

export default async function UserPage({ params }) {
  const { username } = await params;
  return <UserProfile username={username} />;
}