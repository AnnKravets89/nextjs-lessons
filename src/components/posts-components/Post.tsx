import React, {FC} from 'react';
import {IPost} from "@/models/post-model/PostModel";
import Link from "next/link";

type PostProps = {
    post: IPost;
}

const Post: FC<PostProps> = ({post}) => {
    return (
        <div>
            <ul>
                <li key={post.id}>
                    <Link href={{pathname:`/posts/${post.id}`, query:{data: JSON.stringify(post)}}}>{post.id}. {post.title}</Link>
                </li>
            </ul>
        </div>
    );
};

export default Post;
