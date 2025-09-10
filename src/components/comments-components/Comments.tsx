import React from 'react';
import {commentService} from "@/services/comment-service/api.comment.service";
import Comment from "@/components/comments-components/Comment";


const Comments = async () => {
    const comments = await commentService.getComments();
    console.log(comments);

    return (
        <div>
            {
                comments.map((comment) => (<Comment key={comment.id} comment={comment}/>))
            }
        </div>
    );
};

export default Comments;
