import {SearchParams} from "next/dist/server/request/search-params";
import {IPost} from "@/models/post-model/PostModel";

export const getPostFromSearchParams = async (
    searchParams: Promise<SearchParams>): Promise<IPost | null> => {
    try {
        const {data} = await searchParams;

        if (typeof data === 'string') {
            const post = JSON.parse(data) as IPost;
            console.log(post);
            return post;
        }
        return null;
    } catch (error) {
        console.log('Error parsing post data:', error);
        return null;
    }
};
