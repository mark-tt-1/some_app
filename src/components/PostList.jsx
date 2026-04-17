import React from "react";
import PostItem from "./PostItem";

const PostList = ({ posts, remove }) => {
    return (
        <div>
            {posts.length === 0 ? (
                <h2>Постов нет</h2>
            ) : (
                posts.map(post => (
                    <PostItem post={post} key={post.id} remove={remove}/>
                ))
            )}
        </div>
    );
};

export default PostList;