import React from 'react';
import {postService} from "@/services/post-service/api.post.service";
import Post from "@/components/posts-components/Post";

const Posts = async () => {
    const posts = await postService.getPosts();
    console.log(posts);

    return (
        <div>
            {
                posts.map((post) => (<Post key={post.id} post={post}/>))
            }
        </div>
    );
};

export default Posts;
