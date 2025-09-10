import React, {FC} from 'react';
import {IComment} from "@/models/comment-model/CommentModel";

type CommentProps = {
    comment: IComment | null;
}

const CommentContent: FC<CommentProps> = ({comment}) => {
    return (
        <div>
            {
                comment && <>
                    <h2><span>{comment.id}.</span> {comment.name}</h2>
                    <p>email: {comment.email}</p>
                    <p>{comment.body}</p>
                </>
            }
        </div>
    );
};

export default CommentContent;
