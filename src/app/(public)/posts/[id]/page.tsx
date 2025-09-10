import type { Metadata } from 'next';
import React, {FC} from 'react';
import {SearchParams} from "next/dist/server/request/search-params";
import {getPostFromSearchParams} from "@/helpers/post.helper";
import PostContent from "@/components/posts-components/PostContent";

type Props = {
    params: Promise<{id: string}>;
    searchParams: Promise<SearchParams>;
}

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
    const {id} = await params;

    return {
        title: 'Post page title ' + id,
    }
}

const PostPage: FC<Props> = async ({searchParams}) => {
    const post = await getPostFromSearchParams(searchParams);
    return (
        <div>
            {
                <PostContent post={post}/>
            }
        </div>
    );
};

export default PostPage;
