"use client";

import Image from "next/image";
import { startTransition, useEffect, useRef, useState } from "react";
import styles from "./PostFeed.module.css";

const POSTS_STORAGE_KEY = "lizard-posts";
const LIKED_STORAGE_KEY = "lizard-liked-posts";
const SAVED_STORAGE_KEY = "lizard-saved-posts";
const COMMENTS_STORAGE_KEY = "lizard-comments";
const POST_IMAGES = [
  "photo-1470252649378-9c29740c9fa8",
  "photo-1490730141103-6cac27aaab94",
  "photo-1500530855697-b586d89ba3ee",
  "photo-1497250681960-ef046c08a56e",
  "photo-1519681393784-d120267933ba",
  "photo-1517841905240-472988babdf9",
];
const BATCH_SIZE = 5;

async function loadPostBatch({
  requestInFlight,
  nextStart,
  setPosts,
  setIsLoading,
  setHasError,
  setHasMore,
}) {
  if (requestInFlight.current) return;

  requestInFlight.current = true;
  setIsLoading(true);
  setHasError(false);

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_start=${nextStart.current}&_limit=${BATCH_SIZE}`,
    );
    if (!response.ok) throw new Error("Could not load more posts.");

    const nextPosts = await response.json();
    if (!Array.isArray(nextPosts)) throw new Error("Invalid post list.");

    setPosts((currentPosts) => [...currentPosts, ...nextPosts]);
    nextStart.current += nextPosts.length;
    if (nextPosts.length < BATCH_SIZE) setHasMore(false);
  } catch {
    setHasError(true);
  } finally {
    requestInFlight.current = false;
    setIsLoading(false);
  }
}

function PostCard({ post, liked, saved, comments, onLike, onSave, onAddComment }) {
  const [commentText, setCommentText] = useState("");
  const [imageAttempt, setImageAttempt] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);
  const commentInput = useRef(null);
  const numericPostId = Number.isFinite(Number(post.id)) ? Number(post.id) : 1;
  const imageId = POST_IMAGES[(numericPostId - 1 + imageAttempt) % POST_IMAGES.length];
  const username = post.authorName || `reader_${String(post.userId).padStart(2, "0")}`;

  function addComment(event) {
    event.preventDefault();
    const comment = commentText.trim();
    if (!comment) return;

    onAddComment(post.id, comment);
    setCommentText("");
  }

  function saveEdit(event) {
    event.preventDefault();
    const nextTitle = title.trim();
    const nextBody = body.trim();
    if (!nextTitle || !nextBody) return;
    post.onUpdate(post.id, { title: nextTitle, body: nextBody });
    setIsEditing(false);
  }

  return (
    <article className={styles.post}>
      <header className={styles.postHeader}>
        <div className={styles.author}>
          <span className={styles.avatar} aria-hidden="true">
            {post.authorName ? post.authorName.slice(0, 2).toUpperCase() : String(post.userId).padStart(2, "0")}
          </span>
          <div>
            <p className={styles.username}>{username}</p>
            <p className={styles.location}>პოსტი</p>
          </div>
        </div>
        <div className={styles.postManagement}>
          <button type="button" className={styles.editButton} onClick={() => setIsEditing((value) => !value)}>
            {isEditing ? "გაუქმება" : "რედაქტირება"}
          </button>
          <button type="button" className={styles.deleteButton} onClick={() => post.onDelete(post.id)}>
            წაშლა
          </button>
        </div>
      </header>

      <div className={styles.imageFrame}>
        {imageAttempt < POST_IMAGES.length ? (
          <Image
            src={`https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=1200&q=85`}
            alt={`პოსტი ${post.id}: ფოტოსურათი`}
            fill
            preload={post.id === 1 && imageAttempt === 0}
            unoptimized
            sizes="(max-width: 700px) 100vw, 600px"
            className={styles.postImage}
            onError={() => setImageAttempt((attempt) => attempt + 1)}
          />
        ) : (
          <div className={styles.imageFallback} role="img" aria-label="ფოტო დროებით მიუწვდომელია">
            ფოტო დროებით მიუწვდომელია
          </div>
        )}
        <span className={styles.imageNumber}>პოსტი / {String(post.id).padStart(2, "0")}</span>
      </div>

      <div className={styles.postBody}>
        <div className={styles.actions}>
          <div className={styles.actionGroup}>
            <button
              className={`${styles.iconButton} ${liked ? styles.liked : ""}`}
              type="button"
              onClick={() => onLike(post.id)}
              aria-label={liked ? "მოწონების გაუქმება" : "პოსტის მოწონება"}
              aria-pressed={liked}
            >
              <span aria-hidden="true">{liked ? "♥" : "♡"}</span>
            </button>
            <button
              className={styles.iconButton}
              type="button"
              onClick={() => commentInput.current?.focus()}
              aria-label="კომენტარის დაწერა"
            >
              <span aria-hidden="true">⌑</span>
            </button>
          </div>
          <button
            className={`${styles.iconButton} ${saved ? styles.saved : ""}`}
            type="button"
            onClick={() => onSave(post.id)}
            aria-label={saved ? "შენახულებიდან წაშლა" : "პოსტის შენახვა"}
            aria-pressed={saved}
          >
            <span aria-hidden="true">{saved ? "|_|" : "|||"}</span>
          </button>
        </div>

        <p className={styles.reactionLine}>
          {liked ? "ეს პოსტი მოგეწონა" : "მოიწონე ეს პოსტი, თუ მოგეწონა"}
        </p>
        {isEditing ? (
          <form className={styles.editForm} onSubmit={saveEdit}>
            <label htmlFor={`title-${post.id}`}>სათაური</label>
            <input id={`title-${post.id}`} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} required />
            <label htmlFor={`body-${post.id}`}>ტექსტი</label>
            <textarea id={`body-${post.id}`} value={body} onChange={(event) => setBody(event.target.value)} rows={4} maxLength={1000} required />
            <button type="submit" disabled={!title.trim() || !body.trim()}>შენახვა</button>
          </form>
        ) : (
          <>
            <p className={styles.caption}>
              <strong>{username}</strong> {post.title}
            </p>
            <p className={styles.postText}>{post.body}</p>
          </>
        )}

        {comments.length > 0 && (
          <div className={styles.comments} aria-label="კომენტარები">
            {comments.map((comment, index) => (
              <p key={`${post.id}-${index}`}>
                <strong>შენ</strong> {comment}
              </p>
            ))}
          </div>
        )}

        <form className={styles.commentForm} onSubmit={addComment}>
          <label className={styles.visuallyHidden} htmlFor={`comment-${post.id}`}>
            კომენტარის დაწერა
          </label>
          <input
            ref={commentInput}
            id={`comment-${post.id}`}
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder="არ დამაჰეითო"
          />
          <button type="submit" disabled={!commentText.trim()}>
            გაზიარება
          </button>
        </form>
      </div>
    </article>
  );
}

export default function PostFeed({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);
  const [isHydrated, setIsHydrated] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [likedPosts, setLikedPosts] = useState(() => new Set());
  const [savedPosts, setSavedPosts] = useState(() => new Set());
  const [commentsByPost, setCommentsByPost] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinel = useRef(null);
  const nextStart = useRef(initialPosts.length);
  const requestInFlight = useRef(false);

  useEffect(() => {
    try {
      const savedPosts = JSON.parse(localStorage.getItem(POSTS_STORAGE_KEY) || "null");
      if (Array.isArray(savedPosts)) {
        const largestRemoteId = savedPosts.reduce((largest, post) => {
          const id = Number(post.id);
          return Number.isInteger(id) && id > largest ? id : largest;
        }, 0);
        nextStart.current = largestRemoteId;
        startTransition(() => setPosts(savedPosts));
        if (savedPosts.length === 0) startTransition(() => setHasMore(false));
      }

      const savedLikes = JSON.parse(localStorage.getItem(LIKED_STORAGE_KEY) || "[]");
      if (Array.isArray(savedLikes)) startTransition(() => setLikedPosts(new Set(savedLikes)));

      const savedMarkers = JSON.parse(localStorage.getItem(SAVED_STORAGE_KEY) || "[]");
      if (Array.isArray(savedMarkers)) startTransition(() => setSavedPosts(new Set(savedMarkers)));

      const savedComments = JSON.parse(localStorage.getItem(COMMENTS_STORAGE_KEY) || "{}");
      if (savedComments && typeof savedComments === "object" && !Array.isArray(savedComments)) {
        startTransition(() => setCommentsByPost(savedComments));
      }
    } catch {
      localStorage.removeItem(POSTS_STORAGE_KEY);
      localStorage.removeItem(LIKED_STORAGE_KEY);
      localStorage.removeItem(SAVED_STORAGE_KEY);
      localStorage.removeItem(COMMENTS_STORAGE_KEY);
    }
    startTransition(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify([...likedPosts]));
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify([...savedPosts]));
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(commentsByPost));
  }, [isHydrated, posts, likedPosts, savedPosts, commentsByPost]);

  const requestMorePosts = () =>
    loadPostBatch({ requestInFlight, nextStart, setPosts, setIsLoading, setHasError, setHasMore });

  useEffect(() => {
    const target = sentinel.current;
    if (!target || !hasMore || !isHydrated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) requestMorePosts();
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, [hasMore, isHydrated, posts.length]);

  function createPost(event) {
    event.preventDefault();
    const title = newTitle.trim();
    const body = newBody.trim();
    if (!title || !body) return;

    setPosts((currentPosts) => [
      {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        userId: 0,
        authorName: "შენ",
        title,
        body,
      },
      ...currentPosts,
    ]);
    setNewTitle("");
    setNewBody("");
    setFormMessage("პოსტი შეიქმნა და ამ ბრაუზერში შეინახა.");
  }

  function updatePost(postId, changes) {
    setPosts((currentPosts) => currentPosts.map((post) =>
      post.id === postId ? { ...post, ...changes } : post,
    ));
    setFormMessage("ცვლილებები შენახულია.");
  }

  function deletePost(postId) {
    if (!window.confirm("ნამდვილად გსურს ამ პოსტის წაშლა?")) return;
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
    setFormMessage("პოსტი წაიშალა.");
  }

  function togglePost(setter, postId) {
    setter((currentItems) => {
      const nextItems = new Set(currentItems);
      if (nextItems.has(postId)) nextItems.delete(postId);
      else nextItems.add(postId);
      return nextItems;
    });
  }

  function addComment(postId, comment) {
    setCommentsByPost((currentComments) => ({
      ...currentComments,
      [postId]: [...(currentComments[postId] || []), comment],
    }));
  }

  return (
    <section className={styles.feed} id="feed" aria-label="საერთო პოსტების ნაკადი">
      <div className={styles.feedHeading}>
        <div>
          <p className={styles.eyebrow}>ლიზარდობა</p>
        </div>
        <span className={styles.feedCount}>{posts.length} პოსტი</span>
      </div>

      <form className={styles.createPost} onSubmit={createPost}>
        <h2>ახალი პოსტი</h2>
        <label htmlFor="new-post-title">სათაური</label>
        <input
          id="new-post-title"
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          placeholder="პოსტის სათაური"
          maxLength={120}
          required
        />
        <label htmlFor="new-post-body">ტექსტი</label>
        <textarea
          id="new-post-body"
          value={newBody}
          onChange={(event) => setNewBody(event.target.value)}
          placeholder="რას გაგვიზიარებ?"
          rows={3}
          maxLength={1000}
          required
        />
        <button type="submit" disabled={!newTitle.trim() || !newBody.trim()}>გამოქვეყნება</button>
        {formMessage && <p className={styles.formMessage} role="status">{formMessage}</p>}
      </form>

      <div className={styles.posts}>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={{ ...post, onUpdate: updatePost, onDelete: deletePost }}
            liked={likedPosts.has(post.id)}
            saved={savedPosts.has(post.id)}
            comments={commentsByPost[post.id] || []}
            onLike={(postId) => togglePost(setLikedPosts, postId)}
            onSave={(postId) => togglePost(setSavedPosts, postId)}
            onAddComment={addComment}
          />
        ))}
      </div>

      <div ref={sentinel} className={styles.loadArea} aria-live="polite">
        {isLoading && <p className={styles.loadingMessage}>შემდეგი პოსტი იტვირთება...</p>}
        {hasError && (
          <div className={styles.loadError}>
            <p>პოსტების ჩატვირთვა ვერ მოხერხდა.</p>
            <button type="button" onClick={requestMorePosts}>კიდევ სცადე</button>
          </div>
        )}
        {!hasMore && <p className={styles.loadingMessage}>ყველა პოსტი ნანახია.</p>}
      </div>
    </section>
  );
}
