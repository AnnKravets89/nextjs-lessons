import {SearchParams} from "next/dist/server/request/search-params";
import {IComment} from "@/models/comment-model/CommentModel";

export const getCommentFromSearchParams = async (
    searchParams: Promise<SearchParams>): Promise<IComment | null> => {
    try {
        const {data} = await searchParams;

        if (typeof data === 'string') {
            const comment = JSON.parse(data) as IComment;
            console.log(comment);
            return comment;
        }
        return null;
    } catch (error) {
        console.log('Error parsing comment data:', error);
        return null;
    }
};
