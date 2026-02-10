import Modal from "../Modal/Modal";
import PostList from "../PostList/PostList";
import SearchBox from "../SearchBox/SearchBox";
import Pagination from "../Pagination/Pagination";

import css from "./App.module.css";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../../services/postService";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";

export default function App() {
  const [page, setPage] = useState<number>(1);
  const [query, setQuery] = useState<string>("");

  const handleSubmit = useDebouncedCallback((newQuery: string) => {
    setQuery(newQuery);
    setPage(1);
  }, 300);

  const { data } = useQuery({
    queryKey: ["posts", query, page],
    queryFn: () => fetchPosts(query, page),
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.totalCount ? Math.ceil(data.totalCount / 8) : 0;
  const posts = data?.posts ?? [];

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSubmit={handleSubmit} value={query} />
        {/* <Pagination /> */}
        <button className={css.button}>Create post</button>
      </header>
      <Modal>{/* Передати через children компонент CreatePostForm або EditPostForm */}</Modal>
      {posts.length > 0 && <PostList />}
    </div>
  );
}
