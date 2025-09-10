import {IComment} from "@/models/comment-model/CommentModel";

export const commentService = {
    getComments: async (): Promise<IComment[]> => {
        return  await fetch('https://jsonplaceholder.typicode.com/comments')
            .then(value => value.json());
    }
}
