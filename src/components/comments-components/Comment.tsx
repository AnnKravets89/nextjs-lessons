import React, {FC} from 'react';
import {IComment} from "@/models/comment-model/CommentModel";
import Link from "next/link";

type CommentProps = {
    comment: IComment;
}

const Comment: FC<CommentProps> = ({comment}) => {
    return (
        <div>
            {
                <ul>
                    <li>
                        <Link href={
                            {pathname:`/comments/${comment.id}`, query:{data: JSON.stringify(comment)}}}>{comment.id}. {comment.name}
                        </Link>
                    </li>
                </ul>
            }
        </div>
    );
};

export default Comment;
