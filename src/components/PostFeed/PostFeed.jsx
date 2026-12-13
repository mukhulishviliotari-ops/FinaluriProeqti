"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./PostFeed.module.css";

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

function PostCard({ post, liked, saved, onLike, onSave }) {
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [imageAttempt, setImageAttempt] = useState(0);
  const commentInput = useRef(null);
  const imageId = POST_IMAGES[(post.id - 1 + imageAttempt) % POST_IMAGES.length];
  const username = `reader_${String(post.userId).padStart(2, "0")}`;

  function addComment(event) {
    event.preventDefault();
    const comment = commentText.trim();
    if (!comment) return;

    setComments((currentComments) => [...currentComments, comment]);
    setCommentText("");
  }

  return (
    <article className={styles.post}>
      <header className={styles.postHeader}>
        <div className={styles.author}>
          <span className={styles.avatar} aria-hidden="true">
            {String(post.userId).padStart(2, "0")}
          </span>
          <div>
            <p className={styles.username}>{username}</p>
            <p className={styles.location}>პოსტი</p>
          </div>
        </div>
        <span className={styles.moreButton} aria-hidden="true">···</span>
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
            <span aria-hidden="true">{saved ? "▣" : "▢"}</span>
          </button>
        </div>

        <p className={styles.reactionLine}>
          {liked ? "ეს პოსტი მოგეწონა" : "მოიწონე ეს პოსტი, თუ მოგეწონა"}
        </p>
        <p className={styles.caption}>
          <strong>{username}</strong> {post.title}
        </p>
        <p className={styles.postText}>{post.body}</p>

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
            placeholder="დატოვე კეთილი კომენტარი..."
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
  const [likedPosts, setLikedPosts] = useState(() => new Set());
  const [savedPosts, setSavedPosts] = useState(() => new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinel = useRef(null);
  const nextStart = useRef(initialPosts.length);
  const requestInFlight = useRef(false);

  const requestMorePosts = () =>
    loadPostBatch({ requestInFlight, nextStart, setPosts, setIsLoading, setHasError, setHasMore });

  useEffect(() => {
    const target = sentinel.current;
    if (!target || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) requestMorePosts();
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, [hasMore, posts.length]);

  function togglePost(setter, postId) {
    setter((currentItems) => {
      const nextItems = new Set(currentItems);
      if (nextItems.has(postId)) nextItems.delete(postId);
      else nextItems.add(postId);
      return nextItems;
    });
  }

  return (
    <section className={styles.feed} id="feed" aria-label="საერთო პოსტების ნაკადი">
      <div className={styles.feedHeading}>
        <div>
          <p className={styles.eyebrow}>ლიზარდობა</p>
          <h1>ისქროლავე</h1>
        </div>
        <span className={styles.feedCount}>{posts.length} პოსტი</span>
      </div>

      <div className={styles.posts}>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            liked={likedPosts.has(post.id)}
            saved={savedPosts.has(post.id)}
            onLike={(postId) => togglePost(setLikedPosts, postId)}
            onSave={(postId) => togglePost(setSavedPosts, postId)}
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
