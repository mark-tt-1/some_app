import { useState } from "react";
import PostList from "./components/PostList";

function App() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Post 1", body: "Description 1" },
    { id: 2, title: "Post 2", body: "Description 2" },
    { id: 3, title: "Post 3", body: "Description 3" },
    { id: 4, title: "Post 4", body: "Description 4" },
  ]);

  function removePost(post) {
    setPosts(posts.filter(p => p.id !== post.id));
  }

  return (
    <div>
      <h1>Мои посты</h1>
      <PostList posts={posts} remove={removePost}/>
    </div>
  );
};

export default App;