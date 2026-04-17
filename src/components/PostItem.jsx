import React from "react";

const PostItem=({post,remove})=>{
    return(
        <div style={{ border:"1px solid black", margin:"10px", padding:"10px"}}>
           
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={()=>remove(post)}>
                Удалить
            </button>            
        </div>
    );
};

export default PostItem;