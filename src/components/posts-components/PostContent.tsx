import React, {FC} from 'react';
import {IPost} from "@/models/post-model/PostModel";

type PostContentProps = {
    post: IPost | null;
}

const PostContent: FC<PostContentProps> = ({post}) => {
    return (
        <div>
            {
                post && <>
                    <h2><span>{post.id}.</span> {post.title}</h2>
                    <p>{post.body}</p>
                </>
            }
        </div>
    );
};

export default PostContent;
