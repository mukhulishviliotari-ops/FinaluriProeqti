const POSTS_API_URL = "https://jsonplaceholder.typicode.com/posts";
const FALLBACK_POST = {
  userId: 1,
  id: 1,
  title:
    "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
};

async function requestPosts(path) {
  const response = await fetch(`${POSTS_API_URL}${path}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`The post service returned ${response.status}.`);
  }

  return response.json();
}

export async function getInitialPosts() {
  try {
    const firstPost = await requestPosts("/1");
    if (!firstPost || typeof firstPost !== "object") {
      throw new Error("The post service returned invalid data.");
    }
    return [firstPost];
  } catch {
    return [FALLBACK_POST];
  }
}
