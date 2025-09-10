import type { Metadata } from 'next';
import React, {FC} from 'react';
import {SearchParams} from "next/dist/server/request/search-params";
import {getCommentFromSearchParams} from "@/helpers/comment.helper";
import CommentContent from "@/components/comments-components/CommentContent";

type Props = {
    params: Promise<{id: string}>;
    searchParams: Promise<SearchParams>;
}

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
    const {id} = await params;

    return {
        title: 'Comment page title ' + id,
    }
}

const CommentPage: FC<Props> = async ({searchParams}) => {
    const comment = await getCommentFromSearchParams(searchParams);
    return (
        <div>
            {
                <CommentContent comment={comment}/>
            }
        </div>
    );
};

export default CommentPage;
