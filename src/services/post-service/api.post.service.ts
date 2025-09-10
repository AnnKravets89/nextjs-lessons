import {IPost} from "@/models/post-model/PostModel";

export const postService = {
    getPosts: async (): Promise<IPost[]> => {
        return await fetch('https://jsonplaceholder.typicode.com/posts')
            .then(value => value.json());
    }
}
